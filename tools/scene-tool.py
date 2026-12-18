#!/usr/bin/env python3
"""
scene-tool.py — сюжетні картинки (сцени) для buildScene (DeutschHeft).

Сцена = assets/scenes/<назва>.webp + assets/scenes/<назва>.js. Процес
(будь-який проєкт: уроки, граматика, підручники, матеріали) — README,
«Сцени для buildScene». Цей скрипт робить два механічні кроки:

  1) картинка, яку приніс автор → webp у сайт:
       python3 tools/scene-tool.py webp <картинка.png|jpg> <назва>
     (ширина до 1536 px, якість 80; друкує розмір — орієнтир 50–150 КБ)

  2) перевірка розмітки — після того, як написано <назва>.js:
       python3 tools/scene-tool.py check <назва> [--out /tmp/<назва>-check.png]
     малює рамки й назви всіх предметів на картинці (ПОДИВИСЬ на неї:
     рамка має щільно обводити предмет) і перевіряє дані: артикль у de,
     рамки в межах картинки, у предметів з wo є verb і 2 хибні opts,
     хибні варіанти не збігаються з правильними, однакові назви.

Потрібні: Python 3 + Pillow, node (щоб прочитати .js). Ключ сцени —
латиницею без умлаутів (kinderzimmer, kueche, strasse).
Скрипт — інструмент, НЕ частина сайту.
"""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCENES = ROOT / 'assets' / 'scenes'
MAX_W = 1536


def die(msg):
    print('ПОМИЛКА:', msg)
    sys.exit(1)


def cmd_webp(src, name):
    from PIL import Image
    if not re.fullmatch(r'[a-z][a-z0-9-]*', name):
        die('назва сцени — латиницею, малими, без умлаутів (kinderzimmer, kueche, strasse)')
    im = Image.open(src).convert('RGB')
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    SCENES.mkdir(parents=True, exist_ok=True)
    out = SCENES / (name + '.webp')
    im.save(out, 'WEBP', quality=80, method=6)
    kb = out.stat().st_size / 1024
    print(f'{out.relative_to(ROOT)}: {im.width} × {im.height}, {kb:.0f} КБ')
    print(f'→ у {name}.js: img: "{name}.webp", w: {im.width}, h: {im.height}')
    if kb > 200:
        print('  увага: більше 200 КБ — картинка надто деталізована для телефона?')


def load_scene(name):
    js = SCENES / (name + '.js')
    if not js.exists():
        die(f'немає {js.relative_to(ROOT)}')
    # як у браузері: window — це глобальний об'єкт (DMU_SCENES === window.DMU_SCENES)
    code = ("const vm=require('vm');const fs=require('fs');const ctx={};ctx.window=ctx;"
            "vm.createContext(ctx);vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),ctx);"
            "process.stdout.write(JSON.stringify((ctx.DMU_SCENES||{})[process.argv[2]]||null));")
    r = subprocess.run(['node', '-e', code, str(js), name], capture_output=True, text=True)
    if r.returncode:
        die('не читається .js:\n' + r.stderr)
    data = json.loads(r.stdout or 'null')
    if not data:
        die(f'у {js.name} немає DMU_SCENES["{name}"]')
    return data


def cmd_check(name, out=None):
    from PIL import Image, ImageDraw
    S = load_scene(name)
    problems = []
    img_path = SCENES / S.get('img', '')
    if not img_path.exists():
        die(f'немає картинки {img_path.relative_to(ROOT)}')
    im = Image.open(img_path).convert('RGB')
    if (im.width, im.height) != (S.get('w'), S.get('h')):
        problems.append(f'w/h у .js ({S.get("w")}×{S.get("h")}) ≠ картинка ({im.width}×{im.height})')
    objs = S.get('objects', {})
    seen = {}
    for k, o in objs.items():
        de = o.get('de', '')
        if not re.match(r'^(der|die|das) \S', de):
            problems.append(f'{k}: de «{de}» — потрібен артикль (der/die/das …)')
        if de in seen:
            problems.append(f'{k}: та сама назва, що й у {seen[de]} — учень не розрізнить')
        seen[de] = k
        boxes = o.get('box') or []
        if not boxes:
            problems.append(f'{k}: немає box')
        for b in boxes:
            if len(b) != 4 or not (0 <= b[0] < b[2] <= S['w'] and 0 <= b[1] < b[3] <= S['h']):
                problems.append(f'{k}: рамка {b} поза картинкою або x1≥x2 / y1≥y2')
        if 'wo' in o:
            if not o.get('verb'):
                problems.append(f'{k}: є wo, але немає verb (liegt / steht / hängt / sitzt …)')
            opts = o.get('opts') or []
            if len(opts) < 2:
                problems.append(f'{k}: для вибору потрібні 2 хибні opts')
            good = {x.lower() for x in [o['wo']] + (o.get('also') or [])}
            for x in opts:
                if x.lower() in good:
                    problems.append(f'{k}: хибний варіант «{x}» = правильна відповідь')
    # картинка з рамками
    d = ImageDraw.Draw(im)
    lw = max(2, im.width // 500)
    for k, o in objs.items():
        col = (210, 30, 30) if 'wo' in o else (30, 90, 200)
        for i, b in enumerate(o.get('box') or []):
            if len(b) != 4:
                continue
            d.rectangle(b, outline=col, width=lw)
            label = k + ('' if i == 0 else f' ({i + 1})')
            tw = d.textlength(label)
            d.rectangle([b[0], b[1], b[0] + tw + 6, b[1] + 13], fill=col)
            d.text((b[0] + 3, b[1]), label, fill=(255, 255, 255))
    out = Path(out or f'/tmp/{name}-check.png')
    im.save(out)
    n_wo = sum(1 for o in objs.values() if 'wo' in o)
    preps = sorted({re.match(r'\S+', o['wo']).group(0) for o in objs.values() if o.get('wo')})
    print(f'{name}: {len(objs)} предметів, з них {n_wo} з «Wo?»; прийменники: {", ".join(preps) or "—"}')
    print(f'рамки: {out}  (червоні — предмети з wo, сині — орієнтири; подивись на картинку!)')
    if problems:
        print('\nПРОБЛЕМИ:')
        for p in problems:
            print('  -', p)
        sys.exit(2)
    print('дані: ок')


def main(argv):
    if len(argv) >= 3 and argv[0] == 'webp':
        cmd_webp(argv[1], argv[2])
    elif len(argv) >= 2 and argv[0] == 'check':
        out = argv[argv.index('--out') + 1] if '--out' in argv else None
        cmd_check(argv[1], out)
    else:
        print(__doc__)
        sys.exit(1)


if __name__ == '__main__':
    main(sys.argv[1:])
