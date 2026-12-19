/* =================================================================
   Слова з перекладом до підручника — ОДИН ФАЙЛ НА КНИЖКУ:
   data/slova/<id книжки>.js (id — як у pidruchnyky-data.js).
   Окремо від glossary-data.js: глосарій сайту — лише для «Моїх класів».

   Рядок слова:
     {de: "die Mutter, -ü", uk: "мати, мама", r: "l1-a"}
     de   — словникова форма: іменник з артиклем і множиною, дієслово в
            інфінітиві (за потреби з формами: "fahren (fährt), fuhr, ist gefahren");
     uk   — переклад українською (власний, не зі словника підручника);
     r    — id розділу з pidruchnyky-data.js, до якого слово належить;
     note — (необов'язково) коротка примітка: «розм.», «тут: …».
   Слово повторюється в іншому розділі — окремий рядок з іншим r.
   Сторінка повторення (typ "povtorennya") сама збирає слова всіх
   сусідніх розділів того самого Lektion — дублювати їх не треба.

   Нові слова — у кінець масиву. Перед правкою — свіжа копія з GitHub.
   ================================================================= */

(window.SLOVA = window.SLOVA || {})["sotnykova-5-klas-1-rik"] = [
  // ---- Lektion 1 · Stunde 1: Begrüßung ----
  {de: "Hallo!", uk: "привіт!", r: "l1-s1", note: "друзям і рідним, у будь-який час дня"},
  {de: "Guten Morgen!", uk: "доброго ранку!", r: "l1-s1", note: "зранку, приблизно до 10–11 години"},
  {de: "Guten Tag!", uk: "добрий день!", r: "l1-s1"},
  {de: "Guten Abend!", uk: "добрий вечір!", r: "l1-s1", note: "приблизно з 18 години"},
  {de: "Gute Nacht!", uk: "на добраніч!", r: "l1-s1", note: "лише перед сном — це прощання, а не привітання"},
  {de: "Tschüs!", uk: "бувай! па-па!", r: "l1-s1", note: "друзям і рідним; пишуть також Tschüss"},
  {de: "Auf Wiedersehen!", uk: "до побачення!", r: "l1-s1"},
  {de: "der Herr, -en", uk: "пан", r: "l1-s1", note: "Guten Tag, Herr Bauer! — Добрий день, пане Бауер!"},
  {de: "die Frau, -en", uk: "пані; жінка", r: "l1-s1", note: "Guten Morgen, Frau Winkler! — Доброго ранку, пані Вінклер!"},
  {de: "die Mama, -s", uk: "мама", r: "l1-s1"},
  {de: "der Papa, -s", uk: "тато", r: "l1-s1"},
  {de: "der Morgen, -", uk: "ранок", r: "l1-s1", note: "am Morgen — вранці"},
  {de: "der Tag, -e", uk: "день", r: "l1-s1", note: "am Tag — вдень"},
  {de: "der Abend, -e", uk: "вечір", r: "l1-s1", note: "am Abend — ввечері"},
  {de: "die Nacht, Nächte", uk: "ніч", r: "l1-s1"},
  {de: "gut", uk: "добрий; добре", r: "l1-s1"},
  {de: "die Begrüßung, -en", uk: "привітання", r: "l1-s1"},
  {de: "der Abschied, -e", uk: "прощання", r: "l1-s1"},
  // ---- Lektion 1 · Stunde 2: Lasst uns einander kennen lernen ----
  {de: "heißen", uk: "називатися, зватися", r: "l1-s2", note: "ich heiße, du heißt, Sie heißen · Ich heiße Nele. — Мене звати Неле."},
  {de: "der Name, -n", uk: "ім'я; прізвище", r: "l1-s2", note: "Mein Name ist Winkler."},
  {de: "Wie heißt du?", uk: "Як тебе звати?", r: "l1-s2"},
  {de: "Wie heißen Sie?", uk: "Як Вас звати?", r: "l1-s2", note: "до дорослого"},
  {de: "Wie ist dein Name?", uk: "Яке твоє ім'я?", r: "l1-s2"},
  {de: "Wie ist Ihr Name?", uk: "Яке Ваше ім'я?", r: "l1-s2", note: "до дорослого"},
  {de: "ich", uk: "я", r: "l1-s2"},
  {de: "du", uk: "ти", r: "l1-s2"},
  {de: "Sie", uk: "Ви", r: "l1-s2", note: "ввічлива форма, завжди з великої літери"},
  {de: "mein", uk: "мій", r: "l1-s2"},
  {de: "dein", uk: "твій", r: "l1-s2"},
  {de: "Ihr", uk: "Ваш", r: "l1-s2", note: "ввічлива форма, з великої літери"},
  {de: "wie", uk: "як", r: "l1-s2"},
  {de: "und", uk: "і; а", r: "l1-s2", note: "Und wie heißt du? — А тебе як звати?"},
  {de: "ja", uk: "так", r: "l1-s2"},
  {de: "nein", uk: "ні", r: "l1-s2"},
  {de: "Freut mich!", uk: "Радий / рада познайомитися!", r: "l1-s2", note: "найуживаніше після знайомства"},
  {de: "Sehr angenehm!", uk: "Дуже приємно!", r: "l1-s2", note: "застаріле; сьогодні кажуть Freut mich!"},
  {de: "Gleichfalls!", uk: "Навзаєм!", r: "l1-s2"},
  {de: "Wie bitte?", uk: "Перепрошую? Як-як?", r: "l1-s2", note: "коли не розчув(ла)"},
  {de: "buchstabieren", uk: "називати по літерах", r: "l1-s2", note: "Buchstabieren Sie bitte! — Назвіть по літерах, будь ласка!"},
  {de: "bitte", uk: "будь ласка", r: "l1-s2"},
  // ---- Lektion 1 · Stunde 3: Wie alt bist du? ----
  {de: "Wie alt bist du?", uk: "Скільки тобі років?", r: "l1-s3"},
  {de: "sein", uk: "бути", r: "l1-s3", note: "ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind"},
  {de: "alt", uk: "старий; (про вік) … років", r: "l1-s3", note: "Ich bin elf Jahre alt. — Мені одинадцять років."},
  {de: "das Jahr, -e", uk: "рік", r: "l1-s3"},
  {de: "eins", uk: "один", r: "l1-s3"},
  {de: "zwei", uk: "два", r: "l1-s3"},
  {de: "drei", uk: "три", r: "l1-s3"},
  {de: "vier", uk: "чотири", r: "l1-s3"},
  {de: "fünf", uk: "п'ять", r: "l1-s3"},
  {de: "sechs", uk: "шість", r: "l1-s3"},
  {de: "sieben", uk: "сім", r: "l1-s3"},
  {de: "acht", uk: "вісім", r: "l1-s3"},
  {de: "neun", uk: "дев'ять", r: "l1-s3"},
  {de: "zehn", uk: "десять", r: "l1-s3"},
  {de: "elf", uk: "одинадцять", r: "l1-s3"},
  {de: "zwölf", uk: "дванадцять", r: "l1-s3"},
  {de: "er", uk: "він", r: "l1-s3"},
  {de: "sie", uk: "вона; вони", r: "l1-s3", note: "sie ist — вона, sie sind — вони"},
  {de: "wir", uk: "ми", r: "l1-s3"},
  {de: "ihr", uk: "ви (до кількох друзів)", r: "l1-s3", note: "Wie alt seid ihr?"},
  {de: "die Zwillinge (Pl.)", uk: "близнюки", r: "l1-s3"},
  {de: "der Freund, -e", uk: "друг", r: "l1-s3"},
  {de: "die Freundin, -nen", uk: "подруга", r: "l1-s3"},
  {de: "auch", uk: "також, теж", r: "l1-s3"},
  // ---- Lektion 1 · Stunde 4: Wie geht’s? ----
  {de: "Wie geht’s?", uk: "Як справи?", r: "l1-s4", note: "скорочено від Wie geht es?; друзям"},
  {de: "Wie geht es dir?", uk: "Як у тебе справи?", r: "l1-s4"},
  {de: "Wie geht es Ihnen?", uk: "Як у Вас справи?", r: "l1-s4", note: "до дорослого"},
  {de: "danke", uk: "дякую", r: "l1-s4"},
  {de: "Und dir?", uk: "А в тебе?", r: "l1-s4"},
  {de: "Und Ihnen?", uk: "А у Вас?", r: "l1-s4", note: "до дорослого"},
  {de: "super", uk: "супер", r: "l1-s4"},
  {de: "prima", uk: "чудово", r: "l1-s4"},
  {de: "sehr gut", uk: "дуже добре", r: "l1-s4"},
  {de: "ganz gut", uk: "цілком добре, непогано", r: "l1-s4"},
  {de: "Es geht.", uk: "Так собі.", r: "l1-s4"},
  {de: "nicht sehr gut", uk: "не дуже добре", r: "l1-s4"},
  {de: "sehr", uk: "дуже", r: "l1-s4"},
  {de: "nicht", uk: "не", r: "l1-s4"},
  // ---- Lektion 1 · Stunde 5: Darf ich fragen? ----
  {de: "Wer ist das?", uk: "Хто це?", r: "l1-s5"},
  {de: "wer", uk: "хто", r: "l1-s5"},
  {de: "das", uk: "це", r: "l1-s5"},
  {de: "Das ist …", uk: "Це …", r: "l1-s5", note: "про одну людину: Das ist Moritz."},
  {de: "Das sind …", uk: "Це … (про кількох)", r: "l1-s5", note: "Das sind Jonas und Lina."},
  {de: "Das bin ich!", uk: "Це я!", r: "l1-s5"},
  {de: "Darf ich fragen?", uk: "Можна запитати?", r: "l1-s5"},
  {de: "fragen", uk: "питати", r: "l1-s5"},
  {de: "die Frage, -n", uk: "запитання", r: "l1-s5"},
  {de: "das Foto, -s", uk: "фото", r: "l1-s5"},
  {de: "das Klassenfoto, -s", uk: "фото класу", r: "l1-s5"},
  {de: "meine", uk: "моя", r: "l1-s5", note: "mein Freund — мій друг, meine Freundin — моя подруга"},
  // ---- Lektion 1 · Stunde 6: Was ist das? ----
  {de: "Was ist das?", uk: "Що це?", r: "l1-s6"},
  {de: "was", uk: "що", r: "l1-s6"},
  {de: "ein", uk: "(якийсь) один — неозначений артикль", r: "l1-s6", note: "чоловічий і середній рід: ein Ball, ein Buch"},
  {de: "eine", uk: "(якась) одна — неозначений артикль жіночого роду", r: "l1-s6", note: "eine Gitarre"},
  {de: "kein", uk: "не, жоден — заперечення перед іменником", r: "l1-s6", note: "Das ist kein Handy. · жіночий рід і множина: keine"},
  {de: "der Ball, Bälle", uk: "м'яч", r: "l1-s6"},
  {de: "der Apfel, Äpfel", uk: "яблуко", r: "l1-s6"},
  {de: "der Computer, -", uk: "комп'ютер", r: "l1-s6"},
  {de: "das Buch, Bücher", uk: "книжка", r: "l1-s6"},
  {de: "das Handy, -s", uk: "мобільний телефон", r: "l1-s6"},
  {de: "das Spiel, -e", uk: "гра", r: "l1-s6"},
  {de: "das Bonbon, -s", uk: "цукерка", r: "l1-s6"},
  {de: "die Gitarre, -n", uk: "гітара", r: "l1-s6"},
  {de: "die Banane, -n", uk: "банан", r: "l1-s6"},
  {de: "die Ananas, -", uk: "ананас", r: "l1-s6"},
  {de: "neu", uk: "новий", r: "l1-s6"},
  {de: "modern", uk: "сучасний", r: "l1-s6"},
  {de: "interessant", uk: "цікавий", r: "l1-s6"},
  {de: "lecker", uk: "смачний", r: "l1-s6"},
  {de: "cool", uk: "класний, крутий", r: "l1-s6"},

  // ==== Lektion 2 · Familie und Freunde ====
  // ---- Lektion 2 · Stunde 9: Familienmitglieder ----
  {de: "die Familie, -n", uk: "родина, сім'я", r: "l2-s9", note: "Meine Familie ist groß."},
  {de: "die Mutter, Mütter", uk: "мати, мама", r: "l2-s9"},
  {de: "der Vater, Väter", uk: "батько, тато", r: "l2-s9"},
  {de: "die Eltern (Pl.)", uk: "батьки", r: "l2-s9", note: "лише множина: Das sind meine Eltern."},
  {de: "der Bruder, Brüder", uk: "брат", r: "l2-s9"},
  {de: "die Schwester, -n", uk: "сестра", r: "l2-s9"},
  {de: "die Geschwister (Pl.)", uk: "брати й сестри", r: "l2-s9", note: "лише множина"},
  {de: "die Oma, -s", uk: "бабуся", r: "l2-s9"},
  {de: "der Opa, -s", uk: "дідусь", r: "l2-s9"},
  {de: "die Großeltern (Pl.)", uk: "бабуся й дідусь", r: "l2-s9", note: "лише множина"},
  {de: "der Hund, -e", uk: "собака, пес", r: "l2-s9"},
  {de: "das Kaninchen, -", uk: "кролик", r: "l2-s9"},
  {de: "das Haustier, -e", uk: "домашня тварина", r: "l2-s9"},
  {de: "groß", uk: "великий", r: "l2-s9"},
  {de: "klein", uk: "малий, маленький", r: "l2-s9"},
  {de: "deine", uk: "твоя; твої", r: "l2-s9", note: "dein Bruder — твій брат, deine Schwester — твоя сестра"}
];
