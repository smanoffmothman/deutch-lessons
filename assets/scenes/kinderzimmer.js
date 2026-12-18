/* Сцена для buildScene: Kinderzimmer (дитяча кімната) — прийменники з Dativ (Wo?).
   Картинка kinderzimmer.webp (1536 × 1024) — власна, згенерована людиною за сценарієм
   Claude (ChatGPT), 2026-12-18; підпис автора не потрібен.
   Координати — у пікселях оригіналу 1536 × 1024. box — прямокутники [x1, y1, x2, y2]
   (кілька — якщо предмет нерівний); при накладанні перемагає менший прямокутник.
   Предмет з wo — «рухомий»: про нього можна питати «Wo …?»; без wo — орієнтир
   (по ньому теж можна клікати: «Wo ist der Schrank?»).
     de    — назва з артиклем;  verb — дієслово в питанні («Wo liegt …?»)
     wo    — відповідь; also — інші правильні відповіді (письмо)
     opts  — 2 хибні варіанти для вибору (той самий орієнтир, інший прийменник) */
window.DMU_SCENES = window.DMU_SCENES || {};
DMU_SCENES["kinderzimmer"] = {
  img: "kinderzimmer.webp", w: 1536, h: 1024,
  alt: "Ein Kinderzimmer mit Bett, Schrank, Fenster, Schreibtisch und Sessel",
  objects: {
    katze:       {de: "die Katze", verb: "liegt", wo: "unter dem Bett", also: ["unterm Bett"], opts: ["auf dem Bett", "neben dem Bett"], box: [[185, 625, 372, 700]]},
    teddy:       {de: "der Teddy", verb: "sitzt", wo: "auf dem Bett", opts: ["unter dem Bett", "neben dem Bett"], box: [[298, 376, 416, 518]]},
    bild:        {de: "das Bild", verb: "hängt", wo: "über dem Bett", also: ["an der Wand", "an der Wand über dem Bett", "überm Bett"], opts: ["unter dem Bett", "neben dem Bett"], box: [[176, 136, 418, 353]]},
    ball:        {de: "der Ball", verb: "liegt", wo: "vor dem Schrank", opts: ["hinter dem Schrank", "auf dem Schrank"], box: [[608, 576, 690, 654]]},
    gitarre:     {de: "die Gitarre", verb: "steht", wo: "zwischen dem Schrank und dem Fenster", also: ["neben dem Schrank", "zwischen dem Fenster und dem Schrank"], opts: ["auf dem Schrank", "hinter dem Fenster"], box: [[783, 392, 883, 622]]},
    pflanze:     {de: "die Pflanze", verb: "steht", wo: "am Fenster", also: ["an dem Fenster", "im Fenster", "auf der Fensterbank"], opts: ["unter dem Fenster", "neben dem Fenster"], box: [[938, 313, 1048, 432]]},
    lampe:       {de: "die Lampe", verb: "hängt", wo: "über dem Schreibtisch", also: ["überm Schreibtisch"], opts: ["unter dem Schreibtisch", "auf dem Schreibtisch"], box: [[1176, 40, 1318, 300]]},
    stuhl:       {de: "der Stuhl", verb: "steht", wo: "vor dem Schreibtisch", also: ["am Schreibtisch", "an dem Schreibtisch"], opts: ["auf dem Schreibtisch", "hinter dem Schreibtisch"], box: [[1128, 446, 1262, 655]]},
    rucksack:    {de: "der Rucksack", verb: "steht", wo: "neben dem Schreibtisch", opts: ["auf dem Schreibtisch", "unter dem Schreibtisch"], box: [[1378, 472, 1494, 635]]},
    spielsachen: {de: "die Spielsachen", verb: "liegen", wo: "in der Kiste", also: ["in der Spielkiste"], opts: ["auf der Kiste", "neben der Kiste"], box: [[30, 738, 218, 852]]},
    hund:        {de: "der Hund", verb: "sitzt", wo: "hinter dem Sessel", opts: ["auf dem Sessel", "vor dem Sessel"], box: [[1162, 705, 1262, 778], [1476, 810, 1534, 890]]},
    bett:        {de: "das Bett", box: [[30, 370, 530, 705]]},
    schrank:     {de: "der Schrank", box: [[490, 154, 792, 488], [530, 488, 792, 628]]},
    fenster:     {de: "das Fenster", box: [[826, 155, 1128, 448]]},
    schreibtisch:{de: "der Schreibtisch", box: [[1075, 430, 1390, 640]]},
    sessel:      {de: "der Sessel", box: [[1128, 645, 1505, 1012]]},
    kiste:       {de: "die Kiste", box: [[0, 722, 258, 970]]}
  }
};
