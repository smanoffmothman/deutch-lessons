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

(window.SLOVA = window.SLOVA || {})["sotnykova-9-klas-9-rik"] = [
  // ---- Lektion 1 · Modul A: Beziehungen in der Familie ----
  {de: "die Beziehung, -en", uk: "стосунки, взаємини", r: "l1-a"},
  {de: "das Verhältnis, -se", uk: "стосунки, відносини", r: "l1-a", note: "Ich habe ein gutes Verhältnis zu meiner Schwester."},
  {de: "das Familienmitglied, -er", uk: "член родини", r: "l1-a"},
  {de: "der / die Verwandte, -n", uk: "родич, родичка", r: "l1-a", note: "відмінюється як прикметник: ein Verwandter, meine Verwandten"},
  {de: "die Geschwister (Pl.)", uk: "брати й сестри", r: "l1-a", note: "лише множина: Hast du Geschwister? — Ja, eine Schwester."},
  {de: "der Familienrat", uk: "сімейна рада", r: "l1-a"},
  {de: "der Streit, -e", uk: "сварка, суперечка", r: "l1-a"},
  {de: "sich streiten, stritt sich, hat sich gestritten", uk: "сваритися", r: "l1-a", note: "Ich streite mich mit meinem Bruder über das Bad."},
  {de: "der Krach", uk: "сварка (розм.); гуркіт", r: "l1-a", note: "Bei uns gibt es oft Krach. · Krach machen — шуміти"},
  {de: "schimpfen mit (+ Dat.)", uk: "сварити, лаяти (когось)", r: "l1-a"},
  {de: "sauer sein auf (+ Akk.)", uk: "сердитися на (розм.)", r: "l1-a"},
  {de: "böse sein auf (+ Akk.)", uk: "сердитися на, бути сердитим на", r: "l1-a"},
  {de: "die Laune, -n", uk: "настрій", r: "l1-a", note: "gute / schlechte Laune haben"},
  {de: "gestresst", uk: "у стресі, знервований", r: "l1-a"},
  {de: "unglücklich", uk: "нещасний, засмучений", r: "l1-a"},
  {de: "die Angst, Ängste", uk: "страх", r: "l1-a", note: "Angst haben vor (+ Dat.): Sie hat Angst vor Hunden."},
  {de: "sich Sorgen machen um (+ Akk.)", uk: "хвилюватися, турбуватися за", r: "l1-a", note: "Mama macht sich Sorgen um mich."},
  {de: "belasten", uk: "обтяжувати, гнітити", r: "l1-a"},
  {de: "reden", uk: "говорити, розмовляти", r: "l1-a"},
  {de: "versuchen", uk: "намагатися, пробувати", r: "l1-a"},
  {de: "sich anstrengen", uk: "старатися, докладати зусиль", r: "l1-a"},
  {de: "unterstützen", uk: "підтримувати", r: "l1-a"},
  {de: "vertrauen (+ Dat.)", uk: "довіряти", r: "l1-a", note: "Ich vertraue meiner Schwester. (Dativ!)"},
  {de: "sorgen für (+ Akk.)", uk: "піклуватися про", r: "l1-a"},
  {de: "der Respekt", uk: "повага", r: "l1-a", note: "Respekt haben vor (+ Dat.)"},
  {de: "stolz sein auf (+ Akk.)", uk: "пишатися (кимось, чимось)", r: "l1-a", note: "Ich bin stolz auf dich!"},
  {de: "eng", uk: "близький, тісний", r: "l1-a", note: "engen Kontakt zu (+ Dat.) haben"},
  {de: "einander", uk: "один одного", r: "l1-a", note: "Wir verstehen einander gut."},
  {de: "miteinander", uk: "один з одним, разом", r: "l1-a", note: "Wir müssen miteinander reden."},
  // ---- Lektion 1 · Modul B: Meine Freunde sind mir wichtig ----
  {de: "die Freundschaft, -en", uk: "дружба", r: "l1-b"},
  {de: "befreundet sein mit (+ Dat.)", uk: "дружити з", r: "l1-b", note: "Ich bin seit der 6. Klasse mit Timur befreundet."},
  {de: "echt", uk: "справжній", r: "l1-b", note: "ein echter Freund · розм. також «справді, дуже»: echt cool"},
  {de: "das Aussehen", uk: "зовнішність", r: "l1-b"},
  {de: "aussehen (sieht aus), sah aus, hat ausgesehen", uk: "мати вигляд, виглядати", r: "l1-b", note: "Wie sieht dein Freund aus?"},
  {de: "der Charakterzug, -ü-e", uk: "риса характеру", r: "l1-b"},
  {de: "die Frisur, -en", uk: "зачіска", r: "l1-b"},
  {de: "lockig", uk: "кучерявий", r: "l1-b"},
  {de: "glatt", uk: "прямий (про волосся); гладкий", r: "l1-b"},
  {de: "schlank", uk: "стрункий", r: "l1-b"},
  {de: "die Klamotten (Pl.)", uk: "одяг (розм.)", r: "l1-b"},
  {de: "das Lächeln", uk: "усмішка", r: "l1-b"},
  {de: "der Geschmack", uk: "смак", r: "l1-b", note: "Sie hat einen guten Geschmack."},
  {de: "ehrlich", uk: "чесний", r: "l1-b"},
  {de: "zuverlässig", uk: "надійний", r: "l1-b"},
  {de: "treu", uk: "вірний", r: "l1-b"},
  {de: "hilfsbereit", uk: "готовий допомогти", r: "l1-b"},
  {de: "taktvoll", uk: "тактовний", r: "l1-b"},
  {de: "tolerant", uk: "толерантний", r: "l1-b"},
  {de: "sympathisch", uk: "приємний, симпатичний", r: "l1-b", note: "про людину, яка подобається загалом — не лише зовні"},
  {de: "der Makel, -", uk: "недолік, вада", r: "l1-b"},
  {de: "sich verlassen auf (+ Akk.), verließ sich, hat sich verlassen", uk: "покладатися на", r: "l1-b", note: "Auf Matteo kann ich mich immer verlassen."},
  {de: "sich verhalten (verhält sich), verhielt sich, hat sich verhalten", uk: "поводитися", r: "l1-b"},
  {de: "verändern", uk: "змінювати", r: "l1-b"},
  {de: "gelten als (+ Nom.), galt, hat gegolten", uk: "вважатися (кимось, чимось)", r: "l1-b", note: "Er gilt als der beste Schlagzeuger der Schule."},
  {de: "Recht haben", uk: "мати рацію", r: "l1-b"},
  {de: "ins Gesicht sagen", uk: "сказати в очі, прямо", r: "l1-b"},
  {de: "der Sinn für Humor", uk: "почуття гумору", r: "l1-b", note: "Er hat einen tollen Sinn für Humor."},
  {de: "die Stimmung, -en", uk: "настрій, атмосфера", r: "l1-b", note: "in guter Stimmung sein · jemanden in gute Stimmung bringen"},
  {de: "gut zueinander passen", uk: "добре підходити одне одному", r: "l1-b"},
  // ---- Lektion 1 · Modul C: Lebenslauf ----
  {de: "der Lebenslauf, -äu-e", uk: "біографія; резюме (CV)", r: "l1-c"},
  {de: "die Geburt, -en", uk: "народження", r: "l1-c"},
  {de: "das Geburtsdatum, -daten", uk: "дата народження", r: "l1-c"},
  {de: "der Geburtsort, -e", uk: "місце народження", r: "l1-c"},
  {de: "geboren werden", uk: "народитися", r: "l1-c", note: "Oma wurde 1958 geboren. · Ich bin 2012 geboren."},
  {de: "der Abschluss, -ü-e", uk: "закінчення (навчання); диплом, атестат", r: "l1-c", note: "der Schulabschluss — закінчення школи, атестат"},
  {de: "abschließen, schloss ab, hat abgeschlossen", uk: "закінчувати, завершувати", r: "l1-c", note: "das Studium abschließen"},
  {de: "absolvieren", uk: "закінчувати (навчальний заклад), проходити (курс)", r: "l1-c"},
  {de: "das Studium", uk: "навчання у виші", r: "l1-c"},
  {de: "studieren", uk: "навчатися у виші, вивчати", r: "l1-c"},
  {de: "unterrichten", uk: "викладати, навчати", r: "l1-c"},
  {de: "die Stelle, -n", uk: "місце роботи, посада", r: "l1-c", note: "eine Stelle bekommen / suchen"},
  {de: "sich bewerben um (+ Akk.), bewarb sich, hat sich beworben", uk: "подавати заявку на, претендувати на", r: "l1-c", note: "sich um eine Stelle bewerben · sich bei einer Firma bewerben"},
  {de: "das Praktikum, Praktika", uk: "практика, стажування", r: "l1-c"},
  {de: "die Kenntnisse (Pl.)", uk: "знання, навички", r: "l1-c", note: "Englischkenntnisse · Grundkenntnisse"},
  {de: "umziehen, zog um, ist umgezogen", uk: "переїжджати", r: "l1-c"},
  {de: "heiraten", uk: "одружуватися, виходити заміж", r: "l1-c"},
  {de: "wechseln", uk: "змінювати, міняти", r: "l1-c", note: "die Schule wechseln"},
  {de: "dauern", uk: "тривати", r: "l1-c", note: "Das Studium dauerte fünf Jahre."},
  {de: "beschließen, beschloss, hat beschlossen", uk: "вирішувати, ухвалювати рішення", r: "l1-c"},
  {de: "leichtfallen, fiel leicht, ist leichtgefallen", uk: "легко даватися", r: "l1-c", note: "Mathe fiel ihr leicht."},
  {de: "in Rente gehen", uk: "виходити на пенсію", r: "l1-c"},
  {de: "die Auszeichnung, -en", uk: "нагорода, відзнака", r: "l1-c"},
  {de: "die Erfahrung, -en", uk: "досвід", r: "l1-c"},
  {de: "damals", uk: "тоді (у минулому)", r: "l1-c"},
  {de: "unterschreiben, unterschrieb, hat unterschrieben", uk: "підписувати", r: "l1-c"},
  // ---- Lektion 1 · Modul E: Geschichtenzeit ----
  {de: "das Versprechen, -", uk: "обіцянка", r: "l1-e", note: "ein Versprechen halten — дотримати обіцянки"},
  {de: "die Ferienwohnung, -en", uk: "квартира для відпочинку (на час відпустки)", r: "l1-e"},
  {de: "sich langweilen", uk: "нудьгувати", r: "l1-e", note: "sich zu Tode langweilen — страшенно нудьгувати"},
  {de: "auf die Nerven gehen (+ Dat.)", uk: "діяти на нерви", r: "l1-e", note: "Das geht mir auf die Nerven!"},
  {de: "das Watt", uk: "ватти (мілина, що осушується під час відпливу)", r: "l1-e", note: "die Wattwanderung — прогулянка по ваттах"},
  {de: "die Ebbe", uk: "відплив", r: "l1-e"},
  {de: "die Flut", uk: "приплив", r: "l1-e"},
  {de: "der Deich, -e", uk: "дамба, гребля (на морі)", r: "l1-e"},
  {de: "barfuß", uk: "босоніж", r: "l1-e"},
  {de: "der Schlick", uk: "мул, намул", r: "l1-e"},
  {de: "stecken bleiben, blieb stecken, ist stecken geblieben", uk: "застрягти", r: "l1-e"},
  {de: "eklig", uk: "гидкий, огидний", r: "l1-e"},
  {de: "spannend", uk: "захопливий, цікавий", r: "l1-e"},
  {de: "der Seehund, -e", uk: "тюлень", r: "l1-e"},
  {de: "flüstern", uk: "шепотіти", r: "l1-e"}
];
