// data/lessons-data.js
// -------------------------------------------------------------
// Єдиний файл, який редагуєш щоразу, коли додаєш новий урок.
// Скопіюй один об'єкт, зміни поля — і збережи.
//
// Поля:
//   klas    — "7" | "8" | "9"
//   modul   — "A".."H" (у кожному класі 8 модулів)
//   lektion — номер уроку в межах модуля (число)
//   nazva   — назва уроку для каталогу
//   opys    — короткий опис (1 речення)
//   file    — шлях до html-файлу уроку відносно lessons/
//   nove    — true/false, позначка "нове"
//   dz      — що задано додому ПІСЛЯ цього уроку. Наступний урок цього ж
//             модуля бере цей текст для своєї вкладки "Hausaufgabe"
//             (перевірка ДЗ). Для першого уроку модуля залиш "" —
//             перевіряти ще нема чого.
//   gram    — (необов'язково) id тем граматики з data/grammar-data.js.
//   hook    — (з 2026-11-03) тип хука входу у вкладці Start:
//             "prognose" | "undu" | "fehler" | "fakt". Наступний урок
//             модуля НЕ бере той самий тип (STYLE-BRIEF, «Методичний
//             кістяк уроку»). У старих уроках поля немає — це нормально.
//
// Тема МОДУЛЯ (напр. "Familienferien") сюди більше не входить —
// вона живе окремо в data/modules-data.js (MODULE_THEMES), незалежно
// від того, скільки уроків у модулі вже готово.
// -------------------------------------------------------------

const LESSONS = [
  {
    klas: "7",
    modul: "A",
    lektion: 1,
    nazva: "Вступний урок. Вікторина про Німеччину",
    opys: "Знайомство з фактами про Німеччину: розташування, гори, річки, свята — квіз і вправа на закріплення.",
    file: "klas-7/modul-a/lektion-1.html",
    nove: true,
    dz: "Написати короткий Steckbrief про себе (5 речень): ім'я, вік, місто проживання, країна/місто походження."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 2,
    nazva: "Mein Sommer, meine Ziele",
    opys: "Згадуємо літо (Perfekt) і пакуємо 'валізу літа', обираємо емоджі-символи літа зі своєю історією та ставимо цілі на навчальний рік (wollen).",
    file: "klas-7/modul-a/lektion-2.html",
    nove: true,
    dz: 'Schreib eine kurze Postkarte (5–6 Sätze) an einen Freund / eine Freundin: Erzähl im Perfekt, was du im Sommer erlebt hast (z. B. "Ich bin ... gefahren", "Ich habe ... gemacht"), und schreib am Ende einen Satz, worauf du dich in diesem Schuljahr am meisten freust (z. B. "Ich freue mich auf ...").'
  },
  {
    klas: "7",
    modul: "A",
    lektion: 3,
    nazva: "Вхідна діагностувальна робота №1",
    opys: "Перевірка знань і вмінь на початку навчального року: складні слова, Perfekt/Präteritum, читання (Falko, оголошення про кінноспортивну базу) і лист-відповідь.",
    file: "klas-7/modul-a/lektion-3.html",
    nove: true,
    dz: "Опрацювати помилки в діагностувальній роботі та написати 3 речення у Perfekt про минулі вихідні (напр. „Ich habe ... gespielt“, „Ich bin ... gegangen“)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 4,
    nazva: "Fehlerdetektive: аналіз діагностувальної роботи",
    opys: "Розбираємо типові помилки з діагностувальної роботи №1 у форматі гри-розслідування: складні слова, Perfekt/Präteritum, читання (Falko, Reiterhof) і лист-відповідь Silke.",
    file: "klas-7/modul-a/lektion-4.html",
    nove: true,
    dz: "Написати 5 речень німецькою про свій типовий шкільний день, використавши щонайменше 2 складні іменники (напр. Lieblingsfach, Sportkleidung, Möbelgeschäft) і 1 запитання однокласнику в Perfekt (напр. „Was hast du gestern gemacht?“)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 5,
    nazva: "Familienferien: wo und wohin?",
    opys: "Прийменники місця Wo?/Wohin? (Dativ/Akkusativ) на матеріалі вірша й двох інтерв'ю про літні канікули; мозковий штурм ідей для родинної відпустки.",
    file: "klas-7/modul-a/lektion-5.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze): Wo verbringt deine Familie am liebsten die Ferien? Nutze mindestens drei Präpositionen mit Dativ oder Akkusativ (z. B. „Wir fahren an die Ostsee.“, „Im Sommer sind wir im Ferienlager.“) und einen Satz mit „Ich finde das …, weil …“."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 6,
    nazva: "Канікули в колі сім'ї",
    opys: "SMS-листування і лист про сімейні канікули; закріплюємо прийменники з Dativ (ab, aus, bei, mit, nach, seit, von, zu) через читання, пропуски і клікабельні токени.",
    file: "klas-7/modul-a/lektion-6.html",
    nove: true,
    dz: "Schreib eine E-Mail (8–10 Sätze) an eine Freundin / einen Freund: Erzähl, wie deine Familie die Ferien meistens verbringt und bei wem ihr manchmal zu Besuch seid. Nutze mindestens vier Präpositionen mit Dativ (ab, aus, bei, mit, nach, seit, von, zu) und beschreib eine schöne Erinnerung aus den Ferien."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 7,
    nazva: "Familienferien: Jans Reise nach Brasilien",
    opys: "Читаємо про подорож Яна до Бразилії, повторюємо прийменники з Dativ і пишемо йому лист-відповідь; додатково — усна гра «Unsere Ferien» в групах.",
    file: "klas-7/modul-a/lektion-7.html",
    nove: true,
    dz: "Schreib eine Antwort-E-Mail an Jan (8–10 Sätze): Bedank dich für seinen Brief, erzähl, wie deine Familie die letzten Ferien verbracht hat, und nutze dabei mindestens vier verschiedene Präpositionen mit Dativ (ab, aus, bei, mit, nach, seit, von, zu). Beschreib auch, was dir am besten gefallen hat (gefallen + Dativ)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 8,
    nazva: "Ich mache im Haushalt mit",
    opys: "Домашні обов'язки: слухаємо і повторюємо вирази про хатні справи (аудіо), тренуємо рими та вивчаємо trennbare Verben (aufräumen, einkaufen, wegbringen).",
    file: "klas-7/modul-a/lektion-8.html",
    nove: true,
    dz: "Schreib 5–6 Sätze über die Hausarbeit in deiner Familie: Wer macht was zu Hause mit? Benutze mindestens zwei trennbare Verben (z. B. aufräumen, einkaufen, wegbringen) im Präsens."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 1,
    nazva: "Вступний урок. Вікторина про Німеччину",
    opys: "Складніша вікторина про факти Німеччини (сусідні країни, гори, річки, Берлінська стіна) та граматична тема Superlativ (найвищий ступінь порівняння прикметників).",
    file: "klas-8/modul-a/lektion-1.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über Deutschland. Benutze dabei mindestens drei Superlativformen (z. B. der größte, der längste, der bekannteste ...). Du kannst Fakten aus dem Unterricht oder aus dem Internet nutzen."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 2,
    nazva: "Вхідна діагностувальна робота №1",
    opys: "Виконуємо вхідну діагностувальну роботу №1 в інтерактивному форматі: граматика/лексика (Futur, Imperativ, заперечення, Perfekt), діалог, читання про Bodensee і лист-відповідь Marcus.",
    file: "klas-8/modul-a/lektion-2.html",
    nove: true,
    dz: "Schau dir noch einmal deine Antworten aus der Diagnose an und überlege, wo du dir unsicher warst. Schreib außerdem 3 Sätze im Perfekt über dein letztes Wochenende."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 3,
    nazva: "Wie erholst du dich?",
    opys: "Стиль життя і відпочинок: слухання (вірш Th. Fontane «Guter Rat» і діалог про літні канікули), асоціограма й сортування видів відпочинку, граматика «man kann ... machen».",
    file: "klas-8/modul-a/lektion-3.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über deinen Alltag: Wie erholst du dich meistens? Benutze mindestens drei Sätze mit der Konstruktion „man kann ... + Infinitiv“ (z. B. „Man kann im Park spazieren gehen.“) und erwähne auch ein Hobby, das du besonders gern hast."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 4,
    nazva: "Nach den Sommerferien",
    opys: "СМС-листування Яна і Петрика про літні пригоди (Perfekt, читання з правильно/неправильно), нова граматика — прийменники з Genitiv (außerhalb, innerhalb, während, wegen, trotz, unweit, infolge).",
    file: "klas-8/modul-a/lektion-4.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) darüber, wie du die ersten Schulwochen nach den Sommerferien erlebst. Benutze dabei mindestens drei Genitiv-Präpositionen (außerhalb, innerhalb, während, wegen, trotz, unweit oder infolge) und erzähl auch, worauf du dich in diesem Schuljahr am meisten freust."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 5,
    nazva: "Wie war dein Sommerurlaub?",
    opys: "Читаємо оголошення про подорожі й повідомлення про літні канікули трьох персонажів, зіставляємо, хто куди їздив, і тренуємо Perfekt (haben/sein + Partizip II).",
    file: "klas-8/modul-a/lektion-5.html",
    nove: true,
    dz: "Schreib ein kurzes SMS-Gespräch (6–8 Nachrichten) zwischen dir und einem Freund / einer Freundin über eure Sommerferien. Nutzt zusammen mindestens vier Verben im Perfekt (z. B. sein, fahren, machen, fotografieren, genießen) und erwähnt am Ende, welche drei Sachen ihr für den Urlaub gepackt habt."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 6,
    nazva: "Aktive Erholung: Sportarten",
    opys: "Лексика активного дозвілля: будуємо складні іменники-назви видів спорту, розподіляємо їх за групами (Leichtathletik, Wassersport, Mannschaftssport, Skisport, Fitness) і тренуємо аудіювання за діалогом про улюблені заняття спортом.",
    file: "klas-8/modul-a/lektion-6.html",
    nove: true,
    dz: "Schreib ein kurzes Interview (5–6 Fragen und Antworten) mit dir selbst oder einem Familienmitglied über aktive Erholung: Welche Sportarten treibst du? Wie oft? Erwähne mindestens einen Mannschaftssport und benutze das Verb „Sport treiben“ mindestens einmal."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 9,
    nazva: "Ich mache im Haushalt mit (Teil 2)",
    opys: "Продовжуємо тему хатніх обов'язків: сортуємо справи за часом доби, тренуємо нові відокремлювані дієслова (abholen, mitmachen, zubereiten, fernsehen) і перевіряємо себе аудіозаписом.",
    file: "klas-7/modul-a/lektion-9.html",
    nove: true,
    dz: "Schreib einen kurzen Dialog (6–8 Repliken) zwischen zwei Familienmitgliedern über die Hausarbeit für morgen: Wer macht was, wann und wie oft? Benutze mindestens drei trennbare Verben (z. B. aufräumen, abholen, mitmachen, zubereiten, wegräumen) im Präsens und mindestens zwei Häufigkeitsangaben (z. B. regelmäßig, nicht sehr oft, zweimal am Tage)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 1,
    nazva: "Вступний урок. Вікторина про Німеччину",
    opys: "Ускладнена вікторина про факти Німеччини (сусідні держави, річки, гори, Bundesländer-міста, історичні дати) з поглибленим граматичним фокусом на атрибутивний Superlativ.",
    file: "klas-9/modul-a/lektion-1.html",
    nove: false,
    dz: "Recherchiere und schreib 4–5 neue Fakten über Deutschland, die wir im Unterricht NICHT besprochen haben. Benutze dabei mindestens zwei Superlativformen (z. B. „die bekannteste Universität ist ...“, „der berühmteste deutsche Autor ist ...“). Bring deine Fakten zur nächsten Stunde mit – wir vergleichen sie im Quiz-Stil!"
  },
  {
    klas: "9",
    modul: "A",
    lektion: 2,
    nazva: "Mein Sommer",
    opys: "Повторення Perfekt на матеріалі літніх спогадів, квіз 'Stimmt das?' про факти Німеччини та вивчення прикметників характеру через ігри-знайомства.",
    file: "klas-9/modul-a/lektion-2.html",
    nove: true,
    dz: "Schreib einen kurzen Steckbrief über deine Persönlichkeit (5–6 Sätze). Benutze mindestens drei Adjektive aus dieser Stunde (z. B. neugierig, klug, kreativ, gelassen, aufmerksam) und einen Satz im Perfekt über ein besonderes Erlebnis in diesem Sommer."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 3,
    nazva: "Вхідна діагностувальна робота №1",
    opys: "Виконуємо вхідну діагностувальну роботу №1: граматика/лексика (Konjunktionen, Komparativ, Artikel, Präteritum, Modalverben, Futur I, Imperativ), діалог на встановлення відповідності, читання про мовний курс у Мюнхені та лист-відповідь Феліксу.",
    file: "klas-9/modul-a/lektion-3.html",
    nove: true,
    dz: "Schau dir noch einmal deine Antworten aus der Diagnose an und markiere, wo du dir unsicher warst. Schreib außerdem 4–5 Sätze: Was möchtest du in Zukunft beruflich machen, und was kannst du persönlich für den Umweltschutz tun? Benutze dabei mindestens ein Modalverb (z. B. möchten, wollen, müssen, können)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 4,
    nazva: "Fehlerdetektive: Grammatik unter der Lupe",
    opys: "Аналіз типових помилок вхідної діагностувальної роботи у форматі гри-розслідування: знаходимо помилки у вигаданому листі (Nebensätze, Komparativ, Artikel, Präteritum, Modalverben, Futur I, Imperativ) і закріплюємо теми у квізі й вправі на пропуски.",
    file: "klas-9/modul-a/lektion-4.html",
    nove: true,
    dz: "Schreib 5–6 Sätze über deine Zukunftspläne: Was möchtest du nach der Schule machen? Benutze dabei mindestens ein Modalverb (z. B. möchten, wollen, können), eine Futur-I-Form (werde ... + Infinitiv), einen Komparativ (z. B. interessanter, besser) und einen Satz mit „weil“ (mit dem Verb am Satzende)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 5,
    nazva: "Meine Familie, meine Freunde",
    opys: "Читаємо вірш про дітей і мир у родині, будуємо асоціограму зі словом „Familie“ та вчимося описувати стосунки в родині (einander verstehen, engen Kontakt haben, sich streiten тощо).",
    file: "klas-9/modul-a/lektion-5.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über die Beziehungen in deiner Familie oder in der Familie eines Freundes / einer Freundin. Benutze dabei mindestens vier Ausdrücke aus dem Wortmaterial von Üb. 3 (z. B. einander gut verstehen, engen Kontakt haben, Respekt haben, sich streiten) und einen Satz mit „weil“."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 6,
    nazva: "Коли всі разом…",
    opys: "Стосунки в родині: дієслова зі сталими прийменниками (sorgen für, Angst haben vor, böse sein auf...), особові займенники у Dativ/Akkusativ і речення з wenn (порядок слів).",
    file: "klas-9/modul-a/lektion-6.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über deine Familie: Wann fühlst du dich glücklich, gestresst oder stolz in deiner Familie? Benutze mindestens drei wenn-Sätze (z. B. „Ich bin glücklich, wenn …“) und mindestens zwei Personalpronomen im Dativ oder Akkusativ (z. B. ihm, ihr, ihnen)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 7,
    nazva: "Сімейні стосунки: Wortfolge im wenn-Satz",
    opys: "Розбираємо два порядки слів у wenn-реченнях (Hauptsatz+Nebensatz і навпаки), тренуємось на комбінуванні речень, читаємо три форумні дописи підлітків про сімейні проблеми і шукаємо в одному з них усі wenn-речення.",
    file: "klas-9/modul-a/lektion-7.html",
    nove: true,
    dz: "Schreib eine Antwort auf einen der Forumsbeiträge (6–8 Sätze): Gib der Person einen Rat, wie sie ihr Familienproblem lösen kann. Benutze mindestens drei wenn-Sätze (probiere beide Wortfolgen: Hauptsatz + wenn ... und Wenn ..., + Hauptsatz) und mindestens einen Satz mit einem Dativ-Verb (z. B. helfen, zuhören, raten)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 10,
    nazva: "Ich helfe zu Hause",
    opys: "Слухаємо розповідь Лукаса про те, що він любить і не любить робити вдома, читаємо допис-опитування в соцмережі про хатні справи та пишемо власний коментар до нього.",
    file: "klas-7/modul-a/lektion-10.html",
    nove: true,
    dz: "Mach eine kleine Umfrage in deiner Familie: Frage mindestens drei Personen, welche Hausarbeit sie gern und welche sie nicht gern machen. Schreib die Ergebnisse auf (6–8 Sätze) und benutze dabei mindestens zwei Ausdrücke mit „gern“/„nicht gern“ und eine Häufigkeitsangabe (z. B. regelmäßig, zweimal am Tage)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 11,
    nazva: "Familientraditionen",
    opys: "Вірш про вечірку в дідуся Мартіна (аудіювання), лексика сімейних традицій та нова граматична тема Futur I (werden + Infinitiv) на матеріалі діалогу Felix und Luisa.",
    file: "klas-7/modul-a/lektion-11.html",
    nove: true,
    dz: "Schreib 6–8 Sätze im Futur I darüber, was deine Familie am nächsten Wochenende gemeinsam unternehmen wird. Benutze mindestens vier Verben mit „werden + Infinitiv“ und nenne mindestens zwei Familientraditionen (z. B. gemeinsames Essen, ein Ausflug, ein Spaziergang, Verwandte besuchen)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 12,
    nazva: "Familienfeste: wie feiert deine Familie?",
    opys: "Тренуємо Futur I (перевірка ДЗ), зіставляємо картинки зі святами, читаємо три тексти про традиції родини König (Ostern, Weihnachten, Geburtstag) з прикметниковими закінченнями і перевіряємо розуміння в Richtig/Falsch.",
    file: "klas-7/modul-a/lektion-12.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über ein Familienfest, das du besonders gut in Erinnerung hast (z. B. Geburtstag, Weihnachten, ein anderes Fest). Erzähl im Perfekt, was passiert ist, und benutze mindestens zwei Adjektive mit richtiger Endung (z. B. ein schönes Fest, eine lustige Party) sowie eine Häufigkeitsangabe (z. B. jedes Jahr, einmal im Jahr)."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 7,
    nazva: "Extreme Sportarten und aktive Erholung",
    opys: "Форумні дописи підлітків про спорт (Fitness-Studio, Handball, Eishockey, Tanzen), повторення прийменників з Genitiv на автентичному тексті та два аудіювання.",
    file: "klas-8/modul-a/lektion-7.html",
    nove: true,
    dz: "Schreib einen kurzen Forumsbeitrag (6–8 Sätze) über deine eigene aktive Erholung, ähnlich wie Sabine, Paul, Lukas oder Maria. Benutze dabei mindestens drei Präpositionen mit Genitiv (innerhalb, außerhalb, während, wegen, unweit, infolge, trotz) und erzähl auch, was dich an deiner Sportart am meisten fasziniert."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 8,
    nazva: "Wir treiben Sport",
    opys: "Інтерв'ю про спортивні звички, назви екстремальних видів спорту (Freiklettern, Fallschirmspringen, Mountainbiking, Bungeejumping, Rafting, Parkour, Canyoning) з аудіюванням та граматика 'man + Modalverb'.",
    file: "klas-8/modul-a/lektion-8.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über eine Extremsportart, die dich am meisten interessiert. Benutze dabei mindestens drei Sätze mit „man“ und einem Modalverb (man muss, man kann, man darf, man braucht) und erkläre, warum genau diese Sportart für dich einen echten Nervenkitzel bedeutet."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 8,
    nazva: "Zwischenmenschliche Beziehungen in der Familie",
    opys: "Читаємо про родинні ситуації трьох підлітків (Eddy, Marianna, Miriam), вчимось давати поради за допомогою модальних дієслів з 'man' і мовних кліше для дискусії, пишемо власні поради для доброго клімату в родині.",
    file: "klas-9/modul-a/lektion-8.html",
    nove: true,
    dz: "Wähle eine der drei Personen aus Üb. 1 (Eddy, Marianna oder Miriam) und schreib ihr/ihm eine kurze Antwort (6–8 Sätze): Gib konkrete Ratschläge zu genau ihrer/seiner Familiensituation. Benutze dabei mindestens zwei Sätze mit „man“ + Modalverb (man muss, man soll, man kann) und mindestens ein Redemittel zum Diskutieren (z. B. „Ich denke, dass ...“, „Meiner Meinung nach ...“)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 9,
    nazva: "Meine Freunde sind mir wichtig",
    opys: "Німецькі прислів'я про дружбу з аудіоконтролем, закінчення прикметників після 'ein' (Nominativ/Akkusativ) та опис зовнішності й характеру друзів.",
    file: "klas-9/modul-a/lektion-9.html",
    nove: true,
    dz: "Schreib eine kurze Beschreibung (6–8 Sätze) von deinem besten Freund / deiner besten Freundin: Aussehen und Charakter. Benutze dabei mindestens vier Adjektive mit richtiger Endung (z. B. „ein lustiger Junge“, „lange Haare“, „eine nette Freundin“) und mindestens ein Sprichwort über Freundschaft aus dem heutigen Unterricht."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 9,
    nazva: "Aktive Erholung: Extremsport oder lieber sicher?",
    opys: "Читаємо про молодь і екстремальний спорт (Naturerlebnis, Nervenkitzel, Stolz- und Glücksgefühl), повторюємо 'man + Modalverb' і тренуємо лексику через опитування й діалог про улюблені та екстремальні види спорту.",
    file: "klas-8/modul-a/lektion-9.html",
    nove: true,
    dz: "Schreib einen Forumsbeitrag (8–10 Sätze) über deine sportlichen Gewohnheiten: Welche Sportart(en) treibst du? Wann und wie oft trainierst du? Warum genau dieser Sport (z. B. Teamgeist, Fitness, Nervenkitzel)? Hast du Pläne, eine neue Sportart oder sogar eine Extremsportart auszuprobieren? Benutze mindestens drei Ausdrücke aus dem heutigen Unterricht (z. B. Teamgeist, die Höhenangst überwinden, sich glücklich fühlen, gefährlich/riskant finden) und mindestens einen Satz mit „man + Modalverb“."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 13,
    nazva: "Familienfeste und -traditionen",
    opys: "Анкета про сімейні традиції та прийоми їжі, гра-інтерв'ю „Familienfeste“, нова лексика (Fragebogen, Ritual, Mahlzeit) і повторення Perfekt/прикметникових закінчень.",
    file: "klas-7/modul-a/lektion-13.html",
    nove: true,
    dz: "Führe zu Hause ein kurzes Interview mit einem Familienmitglied über eure Familientraditionen (mindestens 6 Fragen aus unserem Fragebogen im Unterricht, z. B. über Mahlzeiten, Feste, Rituale, Urlaub, Hobbys). Schreib die Antworten auf (6–8 Sätze) und benutze dabei mindestens vier Wörter aus dem heutigen Wortschatz (z. B. Mahlzeit, Ritual, Fragebogen, Urlaubsort)."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 14,
    nazva: "У колі сім'ї: повторення (Hausarbeit & Familienfeste)",
    opys: "Повторювальний урок модуля: зіставляємо стійкі вирази про хатні справи, слухаємо аудіо й нумеруємо картинки, шукаємо навмисні помилки в грі «Das ist aber falsch!».",
    file: "klas-7/modul-a/lektion-14.html",
    nove: true,
    dz: "Schreib einen kurzen SMS-Dialog (6–8 Nachrichten) zwischen dir und deinem Bruder / deiner Schwester (oder einem Freund / einer Freundin): Wer macht heute welche Hausarbeit zu Hause? Benutze dabei mindestens vier Ausdrücke aus dem heutigen Wortschatz (z. B. das Geschirr spülen, die Wäsche bügeln, den Müll wegbringen, Staub saugen, das Haus aufräumen) und erwähne am Ende ein Familienfest, auf das ihr euch freut."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 15,
    nazva: "Haushalt: gut, okay oder nicht besonders gut?",
    opys: "Висловлюємо думку про хатні активності (gut/okay/nicht besonders gut) за зразком діалогу, повторюємо Futur I через сімейний блог і настільну гру про родину.",
    file: "klas-7/modul-a/lektion-15.html",
    nove: true,
    dz: "Schreib einen kurzen Beitrag für deinen eigenen „Familienblog“ (6–8 Sätze): Was werdet ihr am nächsten Wochenende zu Hause machen? Benutze mindestens vier Sätze im Futur I mit verschiedenen Subjekten (ich, du/er/sie, wir) und nenne dabei mindestens zwei Hausarbeiten (z. B. Staub saugen, die Kleidung waschen, das Haus aufräumen). Schreib am Ende einen Satz mit deiner Meinung, z. B. „Das finde ich nicht besonders gut, weil …“ oder „Das finde ich ganz gut, weil …“."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 16,
    nazva: "Mein Tagesablauf",
    opys: "Uhrzeiten у побутовій формі (Viertel vor/nach, halb) на матеріалі аудіозапису про розпорядок дня Luisa; повторення й розширення теми домашніх обов'язків через слухання з пропусками, квіз на розуміння і вправу 'хатні справи чи дозвілля?'.",
    file: "klas-7/modul-a/lektion-16.html",
    nove: true,
    dz: "Schreib einen kurzen Text (6–8 Sätze) über deinen typischen Schultag. Nutze mindestens vier Uhrzeiten in der Alltagsform (z. B. Viertel vor acht, halb neun, zwanzig nach fünf) und erwähne mindestens drei Hausarbeiten, die du an diesem Tag machst (z. B. das Bett machen, die Blumen gießen, das Geschirr spülen). Benutze dabei mindestens zwei trennbare Verben im Präsens."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 10,
    nazva: "Charaktereigenschaften: Wie sind wahre Freunde?",
    opys: "Нові прикметники характеру (ehrlich, hilfsbereit, taktvoll, tolerant, zuverlässig), закінчення прикметників (attributiv/prädikativ) та читання форумних дописів підлітків про справжню дружбу.",
    file: "klas-9/modul-a/lektion-10.html",
    nove: true,
    dz: "Interviewt euch gegenseitig (zu zweit oder mit einem Familienmitglied) über den besten Freund / die beste Freundin: Name, Alter, Aussehen, Lieblingskleidung, Charakter. Schreibt die Antworten eurer Partnerin / eures Partners auf (6–8 Sätze). Benutzt dabei mindestens vier Adjektive aus dem heutigen Wortschatz (z. B. ehrlich, hilfsbereit, taktvoll, zuverlässig) — davon mindestens zwei mit richtiger Endung vor einem Nomen (z. B. „ein hilfsbereiter Junge“) und mindestens eins nach „sein“ ohne Endung (z. B. „Sie ist sehr ehrlich.“)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 11,
    nazva: "Gemeinsame Interessen",
    opys: "Аудіювання про хобі трьох підлітків (Lars, Anna, Ines: гурт, малювання, волейбол), граматика 'sich interessieren für / sich beschäftigen mit' та мовні кліше для вираження згоди/незгоди.",
    file: "klas-9/modul-a/lektion-11.html",
    nove: true,
    dz: "Schreib einen kurzen Forumsbeitrag (6–8 Sätze) über dein eigenes Hobby — ähnlich wie Lars, Anna oder Ines aus dem heutigen Hörtext. Benutze dabei mindestens zwei Ausdrücke aus dem heutigen Unterricht (z. B. „sich interessieren für“, „sich beschäftigen mit“) und erzähl, wie oft und mit wem du das machst."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 12,
    nazva: "Freunde und Freizeit",
    opys: "Продовжуємо тему дружби: що підлітки роблять разом у вільний час, як розпізнати справжнього друга (читання форум-посту) і граматика речень з «wenn ..., dann ...».",
    file: "klas-9/modul-a/lektion-12.html",
    nove: true,
    dz: "Schreib einen Forumsbeitrag (6–10 Sätze) zum Thema „Wahre Freundschaft“. Gehe dabei auf folgende Punkte ein: Gibt es wahre Freunde? Wer kann als echte(r) Freund(in) gelten? Woran erkennt man echte Freunde? Was kann man zusammen mit Freunden unternehmen? Benutze dabei mindestens zwei Sätze mit „wenn ..., dann ...“ (z. B. „Wenn ich jemanden Freund nenne, dann vertraue ich ihm/ihr voll und ganz.“)."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 10,
    nazva: "Gesunde Lebensweise: Sprichwörter und gute Ratschläge",
    opys: "Німецькі прислів'я про здоров'я з аудіюванням, сортуємо корисні й шкідливі звички за принципом gesund/schädlich та вчимося радити конструкцією „man sollte + Infinitiv“.",
    file: "klas-8/modul-a/lektion-10.html",
    nove: true,
    dz: "Lies den Text über Jonas' Tag und finde 5 Fehler — Aussagen, die einem gesunden Leben widersprechen. Schreib den Text richtig ab (korrigiere die 5 Stellen): „Jonas steht jeden Tag erst um elf Uhr vormittags auf und isst dann sofort viele Süßigkeiten zum Frühstück, weil das seiner Meinung nach sehr gesund ist. Nach der Schule liegt er drei Stunden lang in der Sonne und trinkt dabei kein Wasser. Am Abend isst er sehr spät, um Mitternacht, und geht dann sofort schlafen. Jonas findet, man muss sich nicht bewegen, um fit zu bleiben.“ Schreib danach noch 2 eigene Sätze mit „man sollte“, was Jonas stattdessen tun sollte."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 11,
    nazva: "Sport das ganze Jahr",
    opys: "Форумні дописи чотирьох підлітків (Jan, Maria, Michael, Petra) про спортивні звички і спосіб життя в різні пори року; граматика gern – lieber – am liebsten.",
    file: "klas-8/modul-a/lektion-11.html",
    nove: true,
    dz: "Zeichne (oder gestalte digital) deinen persönlichen „Sportkalender“ für ein Jahr: vier Felder für vier Jahreszeiten (Frühling, Sommer, Herbst, Winter). Schreib zu jeder Jahreszeit mindestens eine Sportart, die du in dieser Zeit gern treibst, und einen kurzen Satz dazu (z. B. „Im Winter laufe ich gern Ski.“ oder „Am liebsten fahre ich im Sommer Rad.“). Benutze insgesamt mindestens zweimal gern/lieber/am liebsten."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 17,
    nazva: "Тематична контрольна робота за Модуль A",
    opys: "Контрольна робота за темою «Я, моя родина, мої друзі»: лексика (хатні справи, свята, прийоми їжі), прийменники Wo?/Wohin? і з Dativ, Perfekt, Futur I, відокремлювані дієслова, читання листа Емми, пошук помилок і лист-відповідь.",
    file: "klas-7/modul-a/lektion-17.html",
    nove: true,
    dz: "Schau dir deine Ergebnisse in der Kontrollarbeit an und schreib drei Fehler, die du gemacht hast, richtig in dein Heft – mit einer kurzen Regel auf Ukrainisch. Erstelle danach ein Mini-Quiz für deine Mitschüler: 5 Fragen zum Modul A (z. B. Hausarbeit, Familienfeste, Präpositionen, Perfekt oder Futur I) mit je drei Antwortmöglichkeiten – nur eine ist richtig. In der nächsten Stunde spielen wir eure Quizfragen."
  },
  {
    klas: "7",
    modul: "A",
    lektion: 18,
    nazva: "Projekt: Schöne Familientraditionen",
    opys: "Проєктний урок: плануємо фотоколаж і презентацію про сімейні традиції — етапи проєкту, Imperativ для «ihr», теми (ритуали, свята, подорожі, незвичайні традиції), тексти до колажу та фрази для презентації й коментарів.",
    file: "klas-7/modul-a/lektion-18.html",
    nove: true,
    dz: "Gestalte (allein oder mit deiner Gruppe) eine Foto-Collage zum Thema „Schöne Familientraditionen“: Wähle 3–4 Traditionen deiner Familie (z. B. ein Familienritual, einen Familienfeiertag, eine Familienreise oder eine ungewöhnliche Tradition), klebe oder zeichne passende Bilder dazu und schreib zu jedem Bild 2–3 Sätze mit einer Zeitangabe (z. B. jeden Sonntag, einmal im Jahr, im Sommer). Bereite außerdem eine kurze Präsentation (ca. 1 Minute) vor und benutze dabei mindestens drei Redemittel aus dem heutigen Unterricht (z. B. „Unser Projekt heißt …“, „Auf diesem Foto seht ihr …“, „Uns gefällt diese Tradition, weil …“). Wer möchte, dreht dazu auch ein kurzes Video (bis 1 Minute)."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 1,
    nazva: "Einkaufen und kochen",
    opys: "Скоромовки про їжу (аудіо), міри й упаковки (Flasche, Dose, Glas, Tüte, Kilo, Gramm, Liter, Pfund) з аудіоконтролем, Nullartikel після Mengenangaben, що потрібно для страви, і власний Einkaufszettel.",
    file: "klas-7/modul-b/lektion-1.html",
    nove: true,
    dz: "Mach zu Hause einen „Küchen-Check“: Schau in den Kühlschrank und in den Küchenschrank und schreib einen Einkaufszettel mit 8 Produkten, die deine Familie diese Woche braucht. Benutze mindestens sechs verschiedene Mengenangaben (z. B. eine Flasche, eine Dose, ein Glas, eine Tüte, eine Packung, ein Kilo, 200 Gramm, ein Pfund) – ohne Artikel vor dem Produkt (Nullartikel!) – und mindestens zwei Mengenangaben im Plural (z. B. drei Flaschen, zwei Tüten). Schreib am Ende einen Satz: „Für … braucht man …“."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 2,
    nazva: "Im Lebensmittelgeschäft",
    opys: "Діалог у крамниці з аудіо (зіпсована ковбаса), займенники etwas / was / nichts, скарги на неякісні продукти (unreif, verdorben, zerrissen…) і що роблять на кухні з безособовим man.",
    file: "klas-7/modul-b/lektion-2.html",
    nove: true,
    dz: "1) Bring den Dialog in die richtige Reihenfolge und schreib ihn ins Heft: a) Nein, danke. Nichts mehr. b) Guten Tag! Brauchen Sie etwas? c) Aber die Brötchen sind trocken! So was kann ich nicht nehmen. d) Ja, ich brauche vier Brötchen, bitte. e) Oh, Entschuldigung! Hier sind frische Brötchen. Brauchen Sie noch etwas? f) Bitte schön. 2) Schreib dein Lieblingsrezept (5–6 Sätze) mit „man“: Was braucht man und was macht man in der Küche? Benutze mindestens vier Verben aus der Stunde (z. B. schälen, waschen, schneiden, vermischen, umrühren, braten, dazugeben) und einmal „etwas“ oder „nichts“."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 12,
    nazva: "Mein Tagesablauf",
    opys: "Неофіційний час (Viertel nach, halb, fünf vor halb…) з аудіоконтролем, аудіювання про шкільний день Луїзи, зворотні дієслова з sich в Akkusativ і Dativ (ich kämme mich / ich kämme mir die Haare) та інтерв'ю в парах із порадами.",
    file: "klas-8/modul-a/lektion-12.html",
    nove: true,
    dz: "Mach ein Interview mit einem Familienmitglied (Mutter, Vater, Bruder, Schwester, Oma …) über seinen / ihren Tagesablauf an einem Werktag. Stell mindestens 6 Fragen (z. B. „Um wie viel Uhr stehst du auf?“, „Wann putzt du dir die Zähne?“, „Wann isst du zu Abend?“) und notiere die Antworten in der 3. Person mit inoffiziellen Uhrzeiten (z. B. „Meine Mutter steht um Viertel nach sechs auf.“). Benutze mindestens drei reflexive Verben – mindestens eins mit sich im Akkusativ (sich waschen, sich anziehen …) und eins mit sich im Dativ (sich die Zähne putzen, sich einen Film ansehen …). Schreib am Ende einen Tipp für diese Person mit „Es ist besser / gesünder, um … aufzustehen / ins Bett zu gehen.“"
  },
  {
    klas: "8",
    modul: "A",
    lektion: 13,
    nazva: "Elemente einer gesunden Lebensweise",
    opys: "Читаємо про опитування «Fünfmal am Tag» (хто в Європі їсть досить овочів і фруктів), шукаємо корисні звички у форумному дописі, від «man muss + Infinitiv» переходимо до порад в Imperativ (du / ihr / Sie) і пишемо власні поради.",
    file: "klas-8/modul-a/lektion-13.html",
    nove: true,
    dz: "Mach den „Fünfmal-am-Tag“-Test: Notiere drei Tage lang (z. B. Freitag, Samstag, Sonntag), wie viele Portionen Obst und Gemüse du isst und wie viele Gläser Wasser du trinkst. Schreib danach einen kurzen Post für die Schülerzeitung (5–6 Sätze): Wie gut schneidest du beim Test ab? (z. B. „Am Samstag habe ich nur zwei Portionen gegessen – da schneide ich schlecht ab.“) Gib am Ende drei Tipps für eine gesunde Lebensweise im Imperativ – einen für einen Freund (du), einen für die Klasse (ihr) und einen für einen Erwachsenen (Sie), z. B. „Trink mehr Wasser!“, „Esst weniger Fastfood!“, „Gehen Sie jeden Tag spazieren!“."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 14,
    nazva: "Meine Freizeit",
    opys: "Повторення лексики модуля (спорт, екстремальний спорт, розпорядок дня, літній відпочинок), аудіювання про канікули в «індіанському таборі», аргументи за і проти екстремального спорту, опитування з während + Genitiv і гра-загадка «Ich sehe was, was du nicht siehst» (wenn-Satz, damit/darin/darauf).",
    file: "klas-8/modul-a/lektion-14.html",
    nove: true,
    dz: "Schreib 5 Rätsel-Karten für das Spiel „Ich sehe was, was du nicht siehst“ zum Thema Freizeit und Erholung (z. B. Dinge für Camping, Sport oder Urlaub). Auf die Vorderseite schreibst du 2–3 Sätze, ohne das Wort selbst zu nennen: Wie ist es? (Das ist klein / rund / aus Holz …) Und wozu braucht man es? Benutze in jedem Rätsel einen Satz mit „wenn“ (z. B. „Man braucht es, wenn man Feuer machen will.“) und in mindestens zwei Rätseln „damit“ oder „darin“ (z. B. „Damit kann man …“). Auf die Rückseite schreibst du die Lösung mit Artikel (z. B. „die Streichhölzer“). Nächstes Mal spielen wir mit euren Karten!"
  },
  {
    klas: "9",
    modul: "A",
    lektion: 13,
    nazva: "Persönliche Daten",
    opys: "Персональні дані в анкеті-Steckbrief (зіставлення, гра «Wer ist das?»), утворення іменників від дієслів з аудіо (besuchen → der Besuch, forschen → die Forschung, leben → das Leben), роки на слух і як їх читати та біографія бабусі Міріам із пропусками.",
    file: "klas-9/modul-a/lektion-13.html",
    nove: true,
    dz: "Zeichne einen Lebensstrahl (Zeitstrahl) für ein Familienmitglied (z. B. Oma, Opa, Mutter, Vater) oder für eine bekannte Person aus der Ukraine. Trag mindestens 6 wichtige Daten ein und schreib zu jedem Datum ein Nomen aus dem heutigen Unterricht mit Artikel (z. B. die Geburt, der Abschluss, das Studium, die Heirat, der Umzug, die Arbeit, die Auszeichnung). Schreib bei drei Jahreszahlen auch in Worten, wie man sie liest (z. B. 1978 – neunzehnhundertachtundsiebzig). Mach außerdem einen kurzen Steckbrief zu dieser Person (Vorname, Nachname, Alter, Wohnort, Beruf, Hobbys)."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 14,
    nazva: "Mein Lebenslauf",
    opys: "Біографія Міхаеля Бауера: Präteritum слабких, сильних і змішаних дієслів (таблиця форм з аудіоконтролем), життєпис із пропусками на слух, відокремлювані дієслова в підрядному реченні (umzog, leichtfielen) і als / wenn / wann.",
    file: "klas-9/modul-a/lektion-14.html",
    nove: true,
    dz: "Das sind Stichpunkte aus dem Leben von Lena Bauer, Michaels Schwester: am 3. März 1985 in Siegburg geboren · 1991 Umzug der Familie nach Bonn, Grundschule in Bonn · 1995 Wechsel aufs Gymnasium · Biologie und Chemie – leichtfallen · 2004 Abitur als die Beste der Klasse · Medizinstudium in Köln, 12 Semester · 2010 Praktikum in einem Krankenhaus in München · 2011 sich um eine Stelle in Bonn bewerben · seit 2011 Ärztin in einer Kinderklinik in Bonn. Schreib Lenas Lebenslauf in der Ich-Form (8–10 Sätze) im Präteritum (z. B. „Ich bin am 3. März 1985 in Siegburg geboren. Als meine Familie 1991 nach Bonn umzog, …“). Benutze mindestens zwei als-Sätze und mindestens zwei trennbare Verben (z. B. umziehen, leichtfallen). Unterstreiche alle Präteritumformen."
    },
  {
    klas: "9",
    modul: "A",
    lektion: 15,
    nazva: "Wendepunkte im Leben",
    opys: "Ключові моменти життя: порядок слів у підрядних реченнях часу з als (Hauptsatz + Nebensatz і навпаки), als / wenn / wann, пошук als-речень у блозі, Steckbrief Лени Бауер за життєписом та інтерв'ю з паном Бауером у ввічливій формі Sie.",
    file: "klas-9/modul-a/lektion-15.html",
    nove: true,
    dz: "Gestalte eine Seite „Mein Lebensalbum“: Wähle 5 wichtige Momente (Wendepunkte) aus deinem Leben (z. B. die Geburt deiner Schwester, der erste Schultag, ein Umzug, ein besonderes Ereignis in den Ferien). Klebe zu jedem Moment ein Foto ein oder zeichne ein Bild und schreib darunter eine Bildunterschrift mit einem als-Satz im Präteritum. Mindestens zwei Sätze beginnen mit „Als …“ (z. B. „Als ich sechs war, kam ich in die Schule.“), und in mindestens einem Satz steht ein trennbares Verb (z. B. „…, als wir nach Lwiw umzogen.“). Schreib außerdem drei Interviewfragen in der Sie-Form an eine bekannte Person, deren Lebenslauf dich interessiert (z. B. „Wann haben Sie Ihre erste Stelle bekommen?“)."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 3,
    nazva: "Wir kochen nach Rezept",
    opys: "Кухонне приладдя (Pfanne, Löffel, Kochtopf, Backofen, Messer, Schüssel) і man kann + Infinitiv з mit/in + Dativ, СМС Яна й рецепт «Würstchen mit Sauerkraut», порядок кроків приготування, розповідь із zuerst / dann / danach / zum Schluss (man brät, man stellt … beiseite) і власна картка-рецепт.",
    file: "klas-7/modul-b/lektion-3.html",
    nove: true,
    gram: ["indefinitpronomen", "modalverben", "praep-dativ", "trennbare-verben"],
    dz: "1) Schreib einen SMS-Chat (8–10 Nachrichten) mit einem Freund oder einer Freundin aus Deutschland – wie Petryk und Jan: Er/Sie fragt, was ihr gestern gegessen habt. Du erzählst von einem typisch ukrainischen Gericht (z. B. Borschtsch, Wareniki, Syrnyky) und schickst das Rezept. Erzähl die Zubereitung in mindestens vier Schritten mit „man“ und mit zuerst, dann, danach, zum Schluss (z. B. „Zuerst schält man die Kartoffeln.“). Benutze mindestens ein trennbares Verb (z. B. umrühren, dazugeben, beiseitestellen). 2) Zeichne vier Küchengeräte und schreib zu jedem einen Satz: „Mit einem Messer kann man Brot schneiden.“ / „In einer Pfanne kann man …“."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 4,
    nazva: "In der Küche: Küchengeräte",
    opys: "Вісім кухонних приладів (der Herd, der Kühlschrank, die Mikrowelle, der Mixer…) з двома аудіо, складні іменники (Kaffee + Maschine = die Kaffeemaschine, артикль від останнього слова), текст «Helfer in der Küche» і підрядне речення з wenn: Man benutzt …, wenn man … will / Wenn …, benutzt man …",
    file: "klas-7/modul-b/lektion-4.html",
    nove: true,
    gram: ["nebensaetze", "konditionalsaetze", "temporalsaetze"],
    dz: "1) Fehlersuche: Im Text sind 6 Fehler (Artikel oder Wortfolge). Finde sie und schreib den Text richtig ins Heft: „In unserer Küche gibt es viele Geräte. Das Kühlschrank ist groß und weiß. Meine Mutter benutzt den Herd, wenn sie kocht eine Suppe. Die Kaffeemaschine braucht mein Vater, wenn er ist am Morgen müde. Der Mikrowelle benutzen wir, wenn wir das Essen schnell aufwärmen wollen. Wenn ich Saft trinken will, ich benutze die Saftpresse. Die Küchenmaschine ist sehr praktisch, wenn man will einen Kuchen backen. Den Fleischwolf brauchen wir selten.“ 2) Mach ein Mini-Interview mit einem Familienmitglied: Welche Küchengeräte benutzt ihr zu Hause und wann? Schreib 4 Sätze mit „wenn“ (z. B. „Meine Oma benutzt den Mixer, wenn sie einen Kuchen backen will.“). Mindestens ein Satz beginnt mit „Wenn …“."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 5,
    nazva: "Aus dem Kochbuch",
    opys: "Кухонні прилади в діалогах (einen / eine / ein, keinen / keine / kein), дієслова приготування з прийменниками (in einer Pfanne braten, durch den Fleischwolf drehen, mithilfe einer Raspel reiben), аудіорецепт дерунів із пропусками, мова рецептів (Infinitiv-Stil) і um … zu + Infinitiv та загадки про українські страви.",
    file: "klas-7/modul-b/lektion-5.html",
    nove: true,
    gram: ["infinitiv-um-zu", "wechselpraepositionen"],
    dz: "1) Schreib zwei Rätsel über ukrainische Spezialitäten (wie in Üb. 5, je 3–4 Sätze) – aber nenne den Namen des Gerichts nicht! Was für ein Gericht ist das (eine Suppe, ein Gemüsegericht, ein Fleischgericht, eine Süßspeise …)? Was braucht man dafür? Wie macht man es? Benutze in jedem Rätsel mindestens zwei Verben aus der Stunde (z. B. schälen, reiben, schneiden, würzen, braten, kochen) und schreib die Lösung mit Artikel auf die Rückseite. Nächstes Mal raten die anderen! 2) Schreib eine Rezeptkarte für unser „Klassen-Kochbuch“: Name des Gerichts, Zutaten für eine Portion mit Mengenangaben (z. B. zwei Esslöffel Mehl, eine Zwiebel) und 5 Schritte im Rezeptstil – mit dem Infinitiv am Ende (z. B. „Zuerst Kartoffeln schälen und reiben.“). Mindestens ein Schritt enthält „um … zu“ (z. B. „Eine Küchenmaschine benutzen, um die Zwiebeln zu zerkleinern.“)."
    },
  {
    klas: "7",
    modul: "B",
    lektion: 6,
    nazva: "Kochen lernen: Kochkurse",
    opys: "Як можна навчитися готувати: 8 способів (einen Kochkurs besuchen, Rezepte sammeln, sich eine Kochshow ansehen…), мета з um … zu і умова з wenn (Um besser kochen zu lernen, kann man … / Wenn man … will, kann man …), оголошення про кулінарні курси, книжки й шоу (зіставлення з ситуаціями, Richtig/Falsch) і обговорення: Welche Anzeige findest du interessant?",
    file: "klas-7/modul-b/lektion-6.html",
    nove: true,
    gram: ["infinitiv-um-zu", "konditionalsaetze"],
    dz: "Gestalte eine Anzeige (wie A–F in der Stunde) für einen Kochkurs, wo man ukrainische Spezialitäten kochen lernt. Deine Anzeige hat: einen Titel, den Namen des Kochs oder der Köchin, das Programm des Kurses (mindestens 4 ukrainische Gerichte, z. B. Borschtsch, Wareniki, Syrnyky, Kartoffelpuffer), wo und wie lange der Kurs ist und was er kostet. Schreib in deine Anzeige einen Satz mit „um … zu“ (z. B. „Um ukrainisch kochen zu lernen, besuchen Sie unseren Kurs!“) und einen Satz, der mit „Wenn …“ beginnt (z. B. „Wenn Sie Wareniki lieben, kommen Sie zu uns!“). Mal ein Bild dazu oder klebe ein Foto ein. Nächstes Mal hängen wir alle Anzeigen auf und jeder wählt einen Kurs."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 15,
    nazva: "Ein interessantes Abenteuer: Ferien im Indianerlager",
    opys: "Цікава пригода: аудіювання про канікули «гобі-індіанців» у Нижній Саксонії (картинки, факти, Richtig/Falsch з виправленням, Satzteile), Perfekt з haben / sein і відокремлювані дієслова (aufgewacht, mitgemacht, eingetreten), щоденник Яна, W-Fragen з ihr для рольового інтерв'ю та власна думка: Wie findest du diese Erholungsart? (weil / denn).",
    file: "klas-8/modul-a/lektion-15.html",
    nove: true,
    gram: ["perfekt-plusquamperfekt", "fragen"],
    dz: "Stell dir vor: Du warst eine Woche im Indianerlager in Niedersachsen. Schreib einen Post für deine Freunde in einem sozialen Netzwerk (6–8 Sätze) im Perfekt: Was hast du dort erlebt? Benutze mindestens drei Verben mit „sein“ (z. B. reiten, Kanu fahren, aufwachen) und zwei trennbare Verben (z. B. aufwachen, mitmachen, sich zudecken). Der letzte Satz ist deine Meinung mit „weil“: Wie findest du diese Erholungsart? Zeichne ein „Foto“ zu deinem Post (oder klebe eins ein) und schreib eine kurze Bildunterschrift. Unter den Post schreibst du zwei Kommentare von Freunden – zwei W-Fragen an dich (z. B. „Wo hast du geschlafen?“). Nächstes Mal beantworten wir die Fragen in Paaren."
  },
  {
    klas: "8",
    modul: "A",
    lektion: 16,
    nazva: "Тематична контрольна робота: Lebensstil",
    opys: "Контрольна робота за Модуль A «Стиль життя»: лексика (відпочинок, спорт, здоров'я, розпорядок дня), Perfekt, прийменники з Genitiv, Superlativ і gern – lieber – am liebsten, зворотні дієслова, man + Modalverb, Imperativ, порядок слів (weil, wenn, während), читання форумного допису й лист-відповідь.",
    file: "klas-8/modul-a/lektion-16.html",
    nove: true,
    gram: ["perfekt-plusquamperfekt", "praep-genitiv", "komparation", "reflexive-verben", "modalverben", "imperativ", "kausalsaetze", "konditionalsaetze"],
    dz: "Mach deine persönliche „Fehlerkarte“ zur Kontrollarbeit: Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst. Schreib zu jeder Aufgabe: 1) deine Antwort, 2) die richtige Antwort, 3) die Regel in einem kurzen Satz mit Beispiel (z. B. „wegen + Genitiv: wegen des Regens“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. Schreib außerdem eine eigene Quizfrage zum Wortschatz des Moduls „Lebensstil“ auf eine Karte: die Frage und drei Antworten (nur eine ist richtig). Nächstes Mal machen wir aus euren Karten ein Klassen-Quiz!"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 1,
    nazva: "Meine Freunde und ich: Sprichwörter über Freundschaft",
    opys: "Вступ до модуля «Я і мої друзі»: німецькі прислів'я про дружбу (з'єднати частини й перевірити за аудіо, українські відповідники), що таке дружба (сортування ідей), присвійні артиклі mein / dein / sein / ihr, sich interessieren für, seit wann … befreundet, питання з карток, діалог Лени і Йонаса та інтерв'ю в парах про друзів.",
    file: "klas-8/modul-b/lektion-1.html",
    nove: true,
    gram: ["possessivartikel", "fragen", "verben-praepositionalobjekt"],
    dz: "1) Mach ein Interview mit einem Freund, einer Freundin oder einem Familienmitglied über seinen / ihren besten Freund oder seine / ihre beste Freundin. Stell mindestens fünf Fragen aus Üb. 5 (z. B. „Wie heißt dein Freund?“, „Seit wann seid ihr befreundet?“, „Wofür interessiert er sich?“) und schreib die Antworten in der 3. Person auf – mit „sein“ oder „ihr“ (z. B. „Ihr Freund heißt Taras. Sie sind seit drei Jahren befreundet. Er interessiert sich für Fußball.“). 2) Wähle ein Sprichwort über Freundschaft aus der Stunde, schreib es schön auf eine Karte, mal ein Bild dazu und schreib darunter das ukrainische Äquivalent. Nächstes Mal stellen wir die Interviews vor und machen aus euren Karten eine „Freundschaftswand“."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 16,
    nazva: "Meine Biografie: Albert Einstein",
    opys: "Біографія Альберта Ейнштейна: аудіювання з доповненням таблиці-життєпису й питаннями на деталі, Präteritum слабких і сильних дієслів з тексту (zog … um / als … umzog), дати в біографії (am / im / ab / von … bis / mit … Jahren, «im Jahr 1905», а не «in 1905»), роки словами та розповідь про життя вченого за таблицею.",
    file: "klas-9/modul-a/lektion-16.html",
    nove: true,
    gram: ["tempusformen", "starke-verben", "temporalsaetze", "zahlwoerter"],
    dz: "Stell dir vor: Es ist das Jahr 2080, und eine Zeitung schreibt über dein Leben. 1) Mach eine Tabelle wie Einsteins Lebenslauf in Üb. 1 (mindestens 8 Zeilen): links die Zeit (am …, ab …, von … bis …, mit … Jahren), rechts ein Nomen (z. B. Geburt in …, Abitur, Studium in …, Praktikum, Heirat, Umzug nach …, Auszeichnung mit dem …preis). 2) Schreib dazu einen kurzen Zeitungsartikel (8–10 Sätze) in der 3. Person im Präteritum (z. B. „Olena Petrenko ist am 5. Mai 2011 in Kyjiw geboren. Als sie 17 war, …“). Benutze mindestens zwei als-Sätze, ein trennbares Verb (z. B. umziehen, anfangen) und drei starke Verben (z. B. verließ, fand, wurde). Kein „in 2035“ – nur „2035“ oder „im Jahr 2035“! 3) Gib deinem Artikel eine Überschrift. Nächstes Mal lesen wir die Artikel ohne Namen vor und raten: Wessen Zukunft ist das?"
  },
  {
    klas: "9",
    modul: "A",
    lektion: 17,
    nazva: "Familienatmosphäre: Wiederholung",
    opys: "Родинна атмосфера — урок-повторення: добрі стосунки й виклики в родині (сортування), ein gutes Verhältnis zu + Dativ з denn / weil, допис Б'янки на форумі й поради (wenn-речення, Komparativ, «Du kannst versuchen, … zu …»), аудіювання з запитаннями для анкети-Steckbrief, презентація людини в 3-й особі (er / sein, sie / ihr) і гра з кубиком «Mein Umfeld».",
    file: "klas-9/modul-a/lektion-17.html",
    nove: true,
    gram: ["konjunktionen-position-null", "kausalsaetze", "konditionalsaetze", "komparation", "verben-dass-infinitiv", "possessivartikel"],
    dz: "Familien-Interview: Wähle eine Person aus deiner Familie oder einen Verwandten (z. B. Oma, Opa, Tante, Onkel, Cousin) und stell ihr die zehn Fragen aus Üb. 5 (z. B. „Wann und wo bist du geboren?“, „Wann bist du zur Schule gegangen?“). 1) Füll für diese Person einen Steckbrief aus – alle neun Zeilen wie in Üb. 5. 2) Schreib dazu eine kurze Präsentation in der 3. Person (6–8 Sätze) wie in Üb. 6 – mit „er / sein“ oder „sie / ihr“ (z. B. „Meine Oma heißt Halyna. Sie ist am 2. Juni 1958 in Tschernihiw geboren. Ihre Eltern waren …“). 3) Der letzte Satz ist über eure Beziehung: „Ich habe ein … Verhältnis zu ihm / zu ihr, denn …“. Kleb ein Foto ein oder zeichne die Person. Nächstes Mal stellen wir die Personen in Gruppen vor – die anderen stellen dir zwei Zusatzfragen."
  },
  {
    klas: "9",
    modul: "A",
    lektion: 18,
    nazva: "Тематична контрольна робота: Ich, meine Familie, meine Freunde",
    opys: "Тематична контрольна робота за модуль A (режим контрольної, бали рахуються автоматично): лексика модуля, дієслова з прийменниками й займенники в Dativ / Akkusativ, закінчення прикметників після ein і ступені порівняння, Präteritum у життєписі, порядок слів (wenn / als / weil / denn, man + Modalverb, Sie-Form), als / wenn / wann, читання допису про патчворк-родину, лист-відповідь і бонус «Familienrätsel».",
    file: "klas-9/modul-a/lektion-18.html",
    nove: true,
    gram: ["verben-praepositionalobjekt", "personalpronomen", "adjektivdeklination", "komparation", "tempusformen", "starke-verben", "temporalsaetze", "konditionalsaetze", "kausalsaetze", "konjunktionen-position-null"],
    dz: "Mein Fehler-Detektiv-Heft: 1) Schreib nach der Kontrollarbeit aus dem Gedächtnis drei Aufgaben auf, bei denen du unsicher warst (z. B. Adjektivendungen nach „ein“, als / wenn / wann, Präteritum, Verben mit Präpositionen). Schlag zu jeder Aufgabe die Regel nach (Heft, Lehrbuch oder Grammatik-Seite) und schreib sie in einem Satz auf. 2) Schreib zu jeder Regel zwei eigene, richtige Beispielsätze über deine Familie oder deine Freunde. 3) Mach ein Wortnetz „Modul A: Ich, meine Familie, meine Freunde“ mit mindestens 15 Wörtern aus fünf Bereichen: Familie, Beziehungen, Charakter, Freizeit, Lebenslauf – Nomen immer mit Artikel. Nächstes Mal besprechen wir die typischen Fehler der Kontrollarbeit."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 7,
    nazva: "Wir decken den Tisch",
    opys: "Посуд і столові прибори (der Teller, die Gabel, die Untertasse, der Salzstreuer…): складаємо складні іменники й перевіряємо за аудіо, розгадуємо слова-шифровки, визначаємо артикль композита за останнім словом і накриваємо стіл (Die Gabel liegt links vom Teller).",
    file: "klas-7/modul-b/lektion-7.html",
    nove: true,
    gram: ["deklination-nomen", "wechselpraepositionen"],
    dz: "1) Zeichne einen gedeckten Tisch für dich und eine Person aus deiner Familie (z. B. für das Frühstück oder das Abendbrot) und beschrifte mindestens 10 Dinge mit Artikel (z. B. der Teller, die Gabel, die Untertasse, der Brotkorb). Mindestens vier Wörter sind Komposita – markiere bei ihnen das Grundwort farbig und schreib seinen Artikel dazu (z. B. Tee|kanne → die Kanne → die Teekanne). 2) Schreib unter das Bild 4 Sätze: Wo liegt oder steht was? (z. B. „Die Gabel liegt links vom Teller.“, „Das Glas steht über dem Messer.“) 3) Verschlüssle drei Wörter vom Tisch ohne Vokale wie in Üb. 3 (z. B. Slzstrr = der Salzstreuer) – nächstes Mal lösen die anderen deine Rätsel."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 8,
    nazva: "Die Kunst, den Tisch zu decken",
    opys: "Посуд і прибори в множині (das Glas → die Gläser, die Tasse → die Tassen) з аудіоконтролем, аудіювання «Was steht auf dem Tisch?» з картинками, діалоги «Wo finde ich …?» з einen / eine / ein в Akkusativ і liegen / stehen.",
    file: "klas-7/modul-b/lektion-8.html",
    nove: true,
    gram: ["deklination-nomen", "legen-liegen", "wechselpraepositionen"],
    dz: "1) Küchen-Rallye: Frag ein Familienmitglied nach fünf Dingen in eurer Küche – wie in Üb. 3 (z. B. „Wo finde ich einen Teller?“ – „Einen Teller findest du im Küchenschrank.“). Schreib die fünf Mini-Dialoge auf. Benutze einen / eine / ein richtig und in den Antworten mindestens zweimal „liegt / liegen“ und zweimal „steht / stehen“. 2) Zähl zu Hause: Wie viele Tassen, Teller, Gläser, Gabeln, Löffel und Messer hat deine Familie? Schreib 6 Sätze mit Pluralformen (z. B. „Wir haben zwölf Gläser.“). Nächstes Mal spielen wir „Wer hat die meisten Tassen?“."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 9,
    nazva: "Am Tisch: legen oder stellen?",
    opys: "Wohin? legen / stellen + auf / in / neben + Akkusativ (сортування, речення з артиклями), текст «Was macht Maja falsch?» — шукаємо й виправляємо помилки в сервіруванні (Sie sollte … stellen / legen), діалоги «Wie deckt ihr den Tisch?» і меню та сервірування для власної вечірки до дня народження.",
    file: "klas-7/modul-b/lektion-9.html",
    nove: true,
    gram: ["wechselpraepositionen", "legen-liegen"],
    dz: "Mach einen Comic „So deckt man den Tisch“ für deinen kleinen Bruder, deine kleine Schwester oder einen Freund aus Deutschland: Zeichne 6 Bilder (oder mach 6 Fotos) – Schritt für Schritt, von der Tischdecke bis zum Kuchen. Schreib zu jedem Bild eine Anweisung im Imperativ mit „legen“ oder „stellen“ und auf, in oder neben + Akkusativ (z. B. „Leg zuerst die Tischdecke auf den Tisch!“, „Stell die Gläser neben die Teller!“, „Stell den Kuchen in die Mitte!“). Benutze mindestens einmal „zuerst“, „dann“ und „zum Schluss“. Nächstes Mal tauschen wir die Comics und decken nach euren Anweisungen den Tisch."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 10,
    nazva: "Lebensmittel: Was kauft die Familie?",
    opys: "Групи продуктів (Getränke, Obst, Gemüse, Milchprodukte, Salate, Speisen, Süßes, Fleischwaren) — сортування, аудіо «Was hat die Familie im Supermarkt gekauft?» з мірами й упаковками, Akkusativ після hat … gekauft (einen Kopf Kohl, einen Liter Milch) і що можна приготувати з цих продуктів.",
    file: "klas-7/modul-b/lektion-10.html",
    nove: true,
    gram: ["artikel-gebrauch", "deklination-nomen", "modalverben"],
    dz: "1) Zeichne in dein Heft eine Tabelle mit den 8 Lebensmittelgruppen aus Üb. 1 (Getränke, Obst, Gemüse, Milchprodukte, Salate, Speisen, Süßes, Fleischwaren) und schreib in jede Gruppe mindestens drei Lebensmittel – Nomen immer mit Artikel (z. B. der Kohl, die Gurke, das Mineralwasser). Markiere mit ✓, was du gern isst oder trinkst, und mit ✗, was du nicht magst. 2) Frag zu Hause, was deine Familie letzte Woche eingekauft hat, und schreib 5–6 Sätze im Perfekt mit Mengenangaben im Akkusativ (z. B. „Meine Mutter hat einen Liter Milch und ein Kilo Äpfel gekauft.“). Der letzte Satz ist über ein Gericht: „Für … braucht man gerade …“. Nächstes Mal spielen wir: Wer findet die meisten Lebensmittel in jeder Gruppe?"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 2,
    nazva: "Meine Interessen: Wofür interessierst du dich?",
    opys: "Мої захоплення: інтерв'ю Бастіана й Анни (читання, хто є хто), займенникові прислівники wofür – dafür, worüber – darüber і Für wen? – Für ihn, аудіювання про Мартіна й Лею, діалоги за зразком та власне інтерв'ю в класі.",
    file: "klas-8/modul-b/lektion-2.html",
    nove: true,
    gram: ["verben-praepositionalobjekt", "fragen", "reflexive-verben"],
    dz: "1) Fehlersuche: In Leas Blogbeitrag sind 6 Fehler mit Pronominaladverbien oder Präposition + Pronomen. Finde sie und schreib den Text richtig ins Heft: „Ich heiße Lea und interessiere mich vor allem für Tiere und die Umwelt. Mein Hund heißt Rex, und ich sorge jeden Tag dafür. Mit wem beschäftige ich mich in der Freizeit? Mit dem Naturschutz! Ich ärgere mich darauf, dass viele Menschen Müll in den Wald werfen. Meine Freundin Mia ist auch in der Naturschutz-AG. Wir sprechen oft über Tiere und träumen darüber, ein Tierheim zu gründen. Meine Oma wohnt in Lwiw, ich denke oft daran. Und ich denke oft davon, dass wir alle zusammen unsere Natur retten können.“ 2) Wähle eine bekannte Person (Sportler/in, Musiker/in, Schauspieler/in) und schreib fünf Interviewfragen an sie mit wo(r)- + Präposition (z. B. „Wofür interessieren Sie sich?“, „Wovon träumen Sie?“). Schreib dazu die Antworten, die diese Person vielleicht gibt – mit da(r)- + Präposition (z. B. „Ich träume davon, …“). Nächstes Mal spielen wir eure Interviews vor, und die Klasse rät, wer die Person ist!"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 3,
    nazva: "Die Interessen meiner Freunde",
    opys: "Захоплення моїх друзів: тексти Луїзи, Нікласа, Петера й Анналени (кіно, спорт, комп'ютерні ігри, фотографія) із зіставленням малюнків, аудіювання «Хто говорить?», widmen + Dativ і sich interessieren für + Akkusativ, речення з da та гра «Unsere Interessen».",
    file: "klas-8/modul-b/lektion-3.html",
    nove: true,
    gram: ["rektion-verben", "verben-praepositionalobjekt", "kausalsaetze", "indirekte-fragesaetze"],
    dz: "1) Mach ein kurzes Interview mit einem Freund oder einer Freundin über seine / ihre Interessen (mindestens 4 Fragen, z. B. „Wofür interessierst du dich?“, „Womit beschäftigst du dich in der Freizeit?“, „Wie oft machst du das?“, „Mit wem?“). 2) Schreib danach über ihn / sie 6 Aussagen in der 3. Person – 4 stimmen, 2 sind erfunden (z. B. „Mein Freund Taras interessiert sich für Fotografie.“, „Seine Freizeit widmet er dem Basketball.“). Benutze mindestens einmal „sich interessieren für“, einmal „widmen + Dativ“ und einen Satz mit „da“ (z. B. „Da er Tiere liebt, hilft er im Tierheim.“). Nächstes Mal spielen wir „Stimmt das?“: Die Klasse rät, welche zwei Aussagen nicht stimmen."
  },
  {
    klas: "8",
    modul: "B",
    lektion: 4,
    nazva: "Briefwechsel: Brief oder E-Mail?",
    opys: "Листування: лексика паперової й електронної пошти (der Briefumschlag, die Briefmarke, der Internetanschluss…) з аудіо, ein / eine до картинок, артиклі й множина іменників (der Brief – die Briefe) з аудіоконтролем, речення з цими словами та відповідь Сюзанні: Brief oder E-Mail?",
    file: "klas-8/modul-b/lektion-4.html",
    nove: true,
    gram: ["deklination-nomen", "artikel-gebrauch"],
    dz: "Schreib Susanna eine Postkarte (auf Papier oder am Computer gestaltet). Vorne: ein Bild oder Foto von deiner Stadt. Hinten: 5–6 Sätze – stell dich kurz vor, beantworte Susannas Frage „Schreibst du lieber Briefe oder E-Mails?“ mit einem weil-Satz und stell ihr zwei Fragen (z. B. „Hast du viele Brieffreunde?“). Benutze mindestens vier Wörter aus Üb. 3, davon mindestens zwei im Plural (z. B. Briefe, E-Mails, Briefmarken). Schreib rechts eine erfundene Adresse in Verona richtig auf (Name, Straße und Hausnummer, Postleitzahl und Stadt, Land) und zeichne eine Briefmarke dazu. Nächstes Mal hängen wir alle Postkarten auf und raten: Welche Stadt ist das?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 1,
    nazva: "Jugend und Mode",
    opys: "Вступ до модуля «Одяг. Молодіжна культура»: що таке мода (вислови, власна думка з nicht nur …, sondern), сортуємо одяг, аксесуари й взуття, закінчення прикметників у Nominativ / Dativ / Akkusativ і допис про образ для косплей-фестивалю.",
    file: "klas-9/modul-b/lektion-1.html",
    nove: true,
    gram: ["adjektivdeklination", "konjunktionen-position-null"],
    dz: "1) Mach eine Mini-Umfrage: Frag zwei Personen (Familie oder Freunde) „Was verstehst du unter Mode?“ und notiere ihre Antworten mit den Sätzen aus Üb. 1 (z. B. „Meine Mutter meint, Mode ist ein Teil der Kultur.“). 2) Gestalte eine Seite „Mein Lieblingsoutfit“: Zeichne dein Lieblingsoutfit oder klebe ein Foto ein und beschrifte mindestens 6 Sachen – je zwei Kleidungsstücke, Accessoires und Schuhe – mit Artikel und Adjektiv (z. B. der blaue Kapuzenpulli, die silberne Kette, die weißen Turnschuhe). Schreib darunter 4 Sätze mit richtigen Adjektivendungen: einen Satz im Nominativ („Mein … ist …“), zwei Sätze mit „Ich trage …“ (Akkusativ) und einen Satz mit „mit“ (Dativ, z. B. „Mit meinem roten Schal …“). Nächstes Mal machen wir eine kleine Modenschau in der Klasse."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 2,
    nazva: "Was trägt die Jugend von heute?",
    opys: "Молодіжна мода: описуємо образи п'ятьох підлітків (закінчення прикметників), вирази in sein / out sein / ein No-Go sein / der Mode folgen / aus der Mode kommen з аудіоконтролем, діалоги «Ist / Sind … heute in?» і текст-опитування про те, що носить німецька молодь (Richtig/Falsch, in чи No-Go).",
    file: "klas-9/modul-b/lektion-2.html",
    nove: true,
    gram: ["adjektivdeklination", "fragen", "perfekt-plusquamperfekt"],
    dz: "Gestalte dein persönliches „Mode-Barometer“ (auf Papier oder digital): Zeichne ein großes Thermometer. Oben – 4 Sachen, die für dich total in sind, unten – 4 Sachen, die für dich out oder ein No-Go sind. Schreib jede Sache mit Adjektiv (z. B. lockere Jeans, weiße Turnschuhe, ein karierter Sakko). Schreib daneben 5 Sätze mit verschiedenen Ausdrücken aus der Stunde: große Mode sein, in sein, out sein, ein No-Go sein, der Mode folgen. Ein Satz steht im Perfekt mit „aus der Mode kommen“ (z. B. „Pelzmäntel sind aus der Mode gekommen.“). Schreib am Ende eine Frage an die Klasse: „Was meint ihr: Ist / Sind … heute in?“ Nächstes Mal vergleichen wir eure Barometer und stellen eure Fragen."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 3,
    nazva: "Modetrends: Was trägst du wann?",
    opys: "Модні тенденції: що вдягаємо в різних ситуаціях (wenn-речення, закінчення прикметників), форумні дописи підлітків про одяг і стиль, ступені порівняння (gut – besser – am besten, gern – lieber – am liebsten, als / wie) і гра «Wessen Karte?».",
    file: "klas-9/modul-b/lektion-3.html",
    nove: true,
    gram: ["komparation", "adjektivdeklination", "temporalsaetze"],
    dz: "1) Fehlersuche: In Lenas Forumsbeitrag sind 7 Fehler mit Komparativ, Superlativ oder als / wie. Finde sie und schreib den Text richtig ins Heft: „Hallo! Ich heiße Lena und bin 15. Mode finde ich wichtig, aber Bequemlichkeit ist mir noch wichtiger. Am gernsten trage ich weite Jeans und Kapuzenpullis. Hoodies finde ich viel gemütlicher wie Hemden. Meine Schwester ist zwei Jahre junger als ich, aber sie ist viel mehr modisch. Sie sagt immer: ‚Schwarz steht dir am gutesten!‘ Ich finde helle Farben aber schöner. Turnschuhe gefallen mir mehr gut als elegante Schuhe, und am praktischtesten finde ich meinen Rucksack.“ 2) Was trägst du wann? Schreib 5 Sätze mit „wenn“ über deine Kleidung in verschiedenen Situationen (z. B. „Wenn ich ins Konzert gehe, trage ich mein schwarzes T-Shirt.“). In jedem Satz steht ein Adjektiv mit richtiger Endung, und in mindestens zwei Sätzen vergleichst du (z. B. „…, denn sie sind bequemer als Hemden.“ oder „Am liebsten trage ich …“). Nächstes Mal machen wir eine Klassenumfrage: Wer trägt was am liebsten?"
  },
  {
    klas: "7",
    modul: "B",
    lektion: 11,
    nazva: "Das Rezept eines beliebten Gerichts",
    opys: "Повторення теми «Кухня»: словосполучення (Kartoffeln in Würfel schneiden, mit Pfeffer würzen, einkaufen gehen), гра «Stimmt das?» з посудом (ein / eine), Wozu brauchst du …? — ihn / sie / es + um … zu, інгредієнти чотирьох страв і власний рецепт (Zutaten / Zubereitung).",
    file: "klas-7/modul-b/lektion-11.html",
    nove: true,
    gram: ["infinitiv-um-zu", "personalpronomen"],
    dz: "Mini-Kochshow: Schreib ein kurzes Drehbuch (8–10 Repliken) für deine eigene Kochshow. Personen: der Moderator / die Moderatorin und du als Koch / Köchin. Wähle ein Gericht aus der Stunde (Borschtsch, Gemüsesalat, Obstkuchen oder Pasta mit Fleisch). 1) Der Moderator fragt mindestens zweimal „Wozu brauchst du einen / eine / ein …?“ – du antwortest mit ihn / sie / es und um … zu (z. B. „Ich brauche sie, um das Gemüse zu vermischen.“). 2) Erklär die Zubereitung in mindestens vier Schritten mit zuerst, dann, danach, zum Schluss und benutze mindestens vier Wortverbindungen aus Üb. 1 (z. B. Kartoffeln in Würfel schneiden, mit Pfeffer würzen, in einer Pfanne braten). 3) Die letzte Replik ist: „Na klar! Das ist ganz einfach!“ Wer möchte, filmt die Show mit einem Familienmitglied (bis 1 Minute). Nächstes Mal spielen wir eure Kochshows in Paaren vor."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 12,
    nazva: "Wie benimmt man sich am Tisch?",
    opys: "Як поводитися за столом: аудіо «Die Geschichte vom Zappel-Philipp» з книжки «Der Struwwelpeter» (порядок картинок, Richtig/Falsch), дієслова руху у вірші (schaukeln, zappeln), правила з man muss / man darf nicht і власні поради Філіппу.",
    file: "klas-7/modul-b/lektion-12.html",
    nove: true,
    gram: ["modalverben", "indefinitpronomen"],
    dz: "1) Gestalte ein Plakat „Tischregeln für Philipp“: Schreib 6 Regeln – drei mit „Man muss …“ und drei mit „Man darf nicht …“ (z. B. „Man muss beim Essen still sitzen.“, „Man darf nicht mit vollem Mund sprechen.“). Zeichne zu jeder Regel ein kleines Bild oder ein Symbol (✓ oder ✗). 2) Erzähl die Geschichte vom Zappel-Philipp in 4–5 Sätzen im Perfekt nach – als Philipps Mutter (z. B. „Mein Sohn Philipp hat auf dem Stuhl geschaukelt. Dann ist der Stuhl nach hinten gefallen …“). Nächstes Mal hängen wir die Plakate auf und wählen die drei wichtigsten Tischregeln der Klasse."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 13,
    nazva: "Тематична контрольна робота за Модуль B",
    opys: "Тематична контрольна робота за Модуль B «Харчування» (режим контрольної, бали рахуються автоматично): лексика (міри й упаковки, кухонні прилади, посуд, продукти), складні іменники, etwas / nichts, einen / eine / ein, legen / stellen + Akkusativ, wenn і um … zu, відокремлювані дієслова, Perfekt, читання листа Лени й лист-відповідь із рецептом.",
    file: "klas-7/modul-b/lektion-13.html",
    nove: true,
    gram: ["deklination-nomen", "artikel-gebrauch", "indefinitpronomen", "wechselpraepositionen", "legen-liegen", "konditionalsaetze", "infinitiv-um-zu", "trennbare-verben", "perfekt-plusquamperfekt", "modalverben"],
    dz: "1) Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig in dein Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „stellen + Akkusativ: Stell die Gläser auf den Tisch!“). 2) Wortsalat für die Klasse: Schreib fünf eigene Sätze zum Thema „Essen und Kochen“ auf Papierstreifen und schneide jeden Satz in Wörter. Jeder Satz zeigt eine andere Regel: ein Satz mit „wenn“, ein Satz mit „um … zu“, ein Satz mit „legen“ oder „stellen“, ein Satz mit einem trennbaren Verb (z. B. umrühren, dazugeben, einkaufen) und ein Satz im Perfekt. Steck jeden Satz in einen eigenen Umschlag. Nächstes Mal tauschen wir die Umschläge, und die anderen bauen eure Sätze wieder zusammen."
  },
  {
    klas: "7",
    modul: "B",
    lektion: 14,
    nazva: "Projekt: Unsere Kochshow",
    opys: "Проєктний урок модуля «Харчування»: розподіляємо ролі для власного кулінарного шоу (ведучі, шеф-кухарі, глядачі, оператори), даємо інструкції в Imperativ для ihr, пишемо сценарій розмови ведучої з кухарем і після перегляду відео обговорюємо, чи вдалося шоу.",
    file: "klas-7/modul-b/lektion-14.html",
    nove: true,
    gram: ["imperativ", "trennbare-verben", "infinitiv-um-zu", "personalpronomen"],
    dz: "Kochshow-Kritik für die Schülerzeitung: 1) Mach eine Bewertungskarte für drei Speisen aus unserer Kochshow: Name der Speise, Koch oder Köchin, Sterne (1–5 ★) und ein Satz mit „Ich finde …, weil …“ (z. B. „Ich finde den Borschtsch prima, weil er sehr lecker war.“). 2) Schreib einen kurzen Bericht (6–8 Sätze) im Perfekt: Wer hat die Show moderiert? Wer hat was gekocht? Wer hat gefilmt? Welche Speise hat gewonnen? (z. B. „Anna und Maks haben die Show moderiert.“, „Die Zuschauer haben für die Wareniki gestimmt.“). Benutze mindestens zwei trennbare Verben (z. B. vorstellen, zubereiten, mitbringen). 3) Der letzte Satz ist: „Wir haben … kennengelernt.“ Nächstes Mal sehen wir das Video noch einmal und vergleichen eure Berichte."
  },
  {
    klas: "8",
    modul: "B",
    lektion: 5,
    nazva: "Per Post oder per Mail?",
    opys: "Способи листування: сортуємо дії per Post / per Mail, розповідаємо крок за кроком з man muss / kann + Infinitiv (aufkleben, einwerfen, einschalten, abschicken), складаємо репліки для дискусії з weil (Ich ziehe die E-Mail der Papierpost vor, weil …) і з'ясовуємо, де знайти нових друзів (im Park, in einem Verein, beim Sport).",
    file: "klas-8/modul-b/lektion-5.html",
    nove: true,
    gram: ["modalverben", "trennbare-verben", "konditionalsaetze", "kausalsaetze", "wechselpraepositionen"],
    dz: "1) Schreib einen kurzen Dialog (6–8 Repliken) zu dritt wie in Üb. 3: A schickt Briefe lieber per Post, B zieht die E-Mail der Papierpost vor, C teilt die Meinung von A oder B nicht. Jede Person nennt mindestens ein Argument mit „weil“ – das Verb steht am Ende! (z. B. „…, weil man nicht das Haus verlassen muss.“). Benutze mindestens zwei trennbare Verben aus der Stunde (z. B. aufkleben, einwerfen, einschalten, abschicken). 2) Mach ein Wortnetz „Neue Freunde“ wie in Üb. 4: Schreib mindestens sechs Orte, wo man neue Freunde finden kann – mit der richtigen Präposition und dem Artikel im Dativ (z. B. im Park, in einem Verein, auf einer Party). Markiere den Ort, wo du deinen besten Freund oder deine beste Freundin kennengelernt hast. Nächstes Mal spielen wir eure Dialoge zu dritt vor."
  },
  {
    klas: "8",
    modul: "B",
    lektion: 6,
    nazva: "Brieffreunde gesucht!",
    opys: "Листування з друзями: читаємо оголошення Софі, Лукаса, Крістіана й Леоні, які шукають друзів по листуванню, вставляємо закінчення прикметників (kurze Haare, eine große Stadt, mit meinen besten Freunden), складаємо Steckbrief і презентуємо підлітків з sein / ihr, а потім обираємо, з ким листуватися, і обґрунтовуємо вибір з weil.",
    file: "klas-8/modul-b/lektion-6.html",
    nove: true,
    gram: ["adjektivdeklination",  "possessivartikel",  "kausalsaetze",  "verben-praepositionalobjekt"],
    dz: "Brieffreunde gesucht! 1) Wähle eine Person aus Üb. 1 (Sophie, Lukas, Christian oder Leonie) und schreib ihr / ihm eine Antwort-E-Mail (8–10 Sätze). Präsentiere dich selbst nach dem Plan: Name → Alter → Land / Wohnort → Schule → Aussehen → Interessen und Hobbys. Benutze mindestens vier Adjektive mit der richtigen Endung (z. B. „Ich habe lange blonde Haare.“, „Kyjiw ist eine große Stadt.“, „Mit meinen besten Freunden …“) und unterstreiche die Endungen. Schreib auch einen Satz mit „weil“: Warum möchtest du gerade mit dieser Person im Briefwechsel stehen? Stell ihr / ihm am Ende zwei Fragen. 2) Achtung, Rätsel: Schreib den Namen der Person NICHT in die Anrede – beginne einfach mit „Hallo!“. Nächstes Mal lesen wir die E-Mails vor, und die Klasse rät: An wen ist dieser Brief?"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 7,
    nazva: "Freundschaft auf Distanz",
    opys: "Дружба на відстані: читаємо й коментуємо статистику «Wie viele Freunde hast du?» (онлайн-опитування 3.000 підлітків: Schulfreunde, virtuelle Freunde, Freunde im Verein, in der Nachbarschaft), відсотки й частки (die Hälfte, ein Viertel, mehr … als), речення з dass, опитування в класі та коментар до його результатів.",
    file: "klas-8/modul-b/lektion-7.html",
    nove: true,
    gram: ["zahlwoerter", "komparation", "verben-dass-infinitiv"],
    dz: "Freundschaft auf Distanz – ein Poster: Hast du einen Brieffreund oder eine Brieffreundin? Wenn nicht, stell dir vor, du hast welche! 1) Mach einen Steckbrief deines Brieffreundes / deiner Brieffreundin (Name, Alter, Land und Wohnort, Aussehen, Hobbys) und klebe ein Foto ein oder zeichne ein Bild. 2) Schreib darunter einen kurzen Text (6–8 Sätze): Wie und wo habt ihr euch kennengelernt? Seit wann steht ihr im Briefwechsel? Wie oft schreibt ihr einander – per Post, per Mail oder im Messenger? Welche gemeinsamen Interessen habt ihr? Was ist schön und was ist schwierig an einer Freundschaft auf Distanz? Benutze mindestens einen Satz mit „dass“ (z. B. „Ich finde gut, dass …“) und einen Vergleich mit „als“ (z. B. „Ich schreibe lieber Mails als Briefe.“). 3) Schreib zum Schluss das Sprichwort „Gleich und Gleich gesellt sich gern“ und einen Satz dazu: Passt es zu euch oder nicht? Nächstes Mal stellen wir eure Poster in Gruppen vor und machen eine Klassenstatistik: In welchen Ländern wohnen unsere Brieffreunde?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 4,
    nazva: "Was halte ich von Mode?",
    opys: "Моє ставлення до моди: ступені порівняння прикметників і прислівників (bald – eher, gern – lieber – am liebsten, hoch – höher) з аудіоконтролем, виправляємо хибні твердження про думки Марти, Томаса, Сандри й Давида з форуму та пишемо власний допис про моду.",
    file: "klas-9/modul-b/lektion-4.html",
    nove: true,
    gram: ["komparation", "adjektivdeklination"],
    dz: "Shopping-Chat: Schreib einen SMS-Chat (8–10 Nachrichten) zwischen zwei Freunden oder Freundinnen, die zusammen in einem Geschäft Kleidung kaufen – wie in Üb. 2, Satz 8 und 10. Person A folgt immer der neuesten Mode, Person B findet Bequemlichkeit und den Preis wichtiger. 1) Benutze mindestens sechs Steigerungsformen, davon mindestens zwei Superlative (z. B. preiswerter, eine Nummer größer, öfter, am liebsten, das günstigste Angebot, nach der neuesten Mode). 2) Schreib mindestens zwei Vergleiche mit „als“ oder „so … wie“ (z. B. „Diese Jeans ist weiter als die blaue.“, „Das Hemd ist so teuer wie die Jacke.“). 3) Eine Nachricht ist eine Meinung über Make-up oder Accessoires (z. B. „Ich finde es gut, wenn …“). Zum Schluss entscheiden die beiden: Was kaufen sie? Nächstes Mal spielen wir eure Chats in Paaren vor."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 5,
    nazva: "Jugendszenen: Wofür interessierst du dich?",
    opys: "Молодіжні субкультури та інтереси: сортуємо захоплення, розпитуємо одне одного (sich interessieren für + Akkusativ, angehören + Dativ), слухаємо назви субкультур і їхню множину (der Goth – die Goths, der Traceur – die Traceure) та визначаємо, хто до якої субкультури належить.",
    file: "klas-9/modul-b/lektion-5.html",
    nove: true,
    gram: ["verben-praepositionalobjekt", "rektion-verben", "trennbare-verben", "deklination-nomen"],
    dz: "Jugendszenen-Umfrage: 1) Stell drei Personen (Freunde, Geschwister, Eltern …) die fünf Fragen aus Üb. 2 (z. B. „Wofür interessierst du dich?“, „Gehörst du einer Jugendgruppe oder einer Subkultur an?“) und notiere die Antworten in einer Tabelle. 2) Schreib zu jeder Person zwei Sätze in der 3. Person – einen mit „sich interessieren für“ + Akkusativ und einen mit „angehören“ + Dativ (z. B. „Mein Cousin Ivan interessiert sich für Rap. Er gehört keiner Subkultur an.“). 3) Rätsel: Beschreib eine Jugendszene aus Üb. 3 in 3–4 Sätzen (Kleidung, Musik, Hobbys), ohne ihren Namen zu nennen, und schreib die Lösung mit Artikel und Pluralform auf die Rückseite (z. B. der Traceur – die Traceure). Nächstes Mal raten die anderen: Welche Szene ist das?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 6,
    nazva: "Subkulturen: Was für ein Stil ist das?",
    opys: "Молодіжні субкультури зблизька: зіставляємо пояснення з назвами (готи, панки, трейсери, косплеєри, хіп-хопери…), описуємо типові риси (ein typisches Merkmal von …, typisch für …), питальні займенники was für ein / welch- у всіх відмінках та інтерв'ю гота Алекса й панкерки Міріам.",
    file: "klas-9/modul-b/lektion-6.html",
    nove: true,
    gram: ["fragen", "adjektivdeklination"],
    dz: "Geheimes Interview: Wähle eine Jugendszene aus Üb. 1 – aber nicht Goths oder Punks (z. B. Skater, Traceure, Cosplayer, Hippies, Hip-Hopper). 1) Schreib ein kurzes Interview wie in Üb. 4 mit einem erfundenen Jugendlichen aus dieser Szene: Name, Alter und mindestens vier Fragen mit Antworten (z. B. typische Merkmale, Kleidung und Frisur, Musik, Hobbys, Entstehung der Szene). 2) Mindestens zwei Fragen beginnen mit „Was für (ein) …?“ und mindestens zwei mit „Welch- …?“ – in verschiedenen Kasus (z. B. „Was für Kleidung tragt ihr?“, „Welchen Musikstil hört ihr am liebsten?“, „Mit welchen Freunden trefft ihr euch?“). Unterstreiche die Endungen. 3) Nenne den Namen der Szene im Interview nicht! Nächstes Mal lesen wir die Interviews vor, und die Klasse rät: Welche Jugendszene ist das?"
  },
  {
    klas: "7",
    modul: "C",
    lektion: 1,
    nazva: "In der Schule ist immer etwas los",
    opys: "Вступ до модуля «Шкільне життя»: шкільні заходи (das Schulfest, der Wettbewerb, die Klassenfahrt, der Wandertag…) з аудіо, їхня множина, пропущені літери на слух, опис події за зразком «Ich glaube, auf Bild … ist …» і сортування: навчання чи шкільний захід?",
    file: "klas-7/modul-c/lektion-1.html",
    nove: true,
    gram: ["deklination-nomen", "trennbare-verben"],
    dz: "Mein Schuljahr-Kalender: Gestalte (auf Papier oder digital) einen Veranstaltungskalender für deine Klasse. 1) Wähle fünf Monate und schreib zu jedem Monat eine Schulveranstaltung mit Artikel (z. B. „Oktober – das Schulfest“, „Dezember – das Kostümfest“). Zeichne zu jeder Veranstaltung ein kleines Bild oder Symbol. 2) Schreib zu zwei Veranstaltungen je zwei Sätze nach dem Muster: „Im Oktober findet ein Schachturnier statt. Im Rahmen dieser Veranstaltung können wir auch …“ 3) Markiere deine Lieblingsveranstaltung mit ★ und schreib einen Satz dazu: „Ich mag … am meisten, weil …“. Nächstes Mal vergleichen wir eure Kalender und machen einen gemeinsamen Klassenkalender."
  },
  {
    klas: "7",
    modul: "C",
    lektion: 2,
    nazva: "Was unternehmen wir am Wochenende?",
    opys: "Позакласні заходи: розповідаємо, у чому беремо участь (stattfinden, teilnehmen an, mitmachen bei), читаємо, як клас Б'янки планує вихідні, і вчимося вживати інфінітив із zu та без zu (Ich hoffe, … zu gewinnen / Wir wollen zelten), зокрема teilzunehmen, mitzumachen.",
    file: "klas-7/modul-c/lektion-2.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "modalverben", "trennbare-verben"],
    dz: "Klassenchat „Unser Wochenende“: Schreib einen Chat (8–10 Nachrichten) in eurer Klassengruppe: Drei oder vier Mitschüler planen ein gemeinsames Wochenende – wie Biancas Klasse. 1) Jede Person macht einen Vorschlag mit „vorschlagen“, „vorhaben“ oder „Ich finde es toll / super / interessant, … zu …“. 2) Benutze mindestens vier Infinitive mit zu – davon mindestens einen mit einem trennbaren Verb (z. B. teilzunehmen, mitzumachen, einzuladen) – und mindestens zwei Sätze mit einem Modalverb ohne zu (z. B. „Wir können im Wald zelten.“). 3) Die letzte Nachricht sagt, was ihr beschlossen habt: „Wir haben beschlossen, … zu …“. Unterstreiche alle Infinitive mit zu. Nächstes Mal lesen wir eure Chats in Gruppen vor – welche Klasse hat den besten Plan?"
    },
  {
    klas: "7",
    modul: "C",
    lektion: 3,
    nazva: "Schulfeste: Wer macht mit?",
    opys: "Шкільні свята й заходи: аудіодіалог Ріти й Деніса про спортивні змагання, обговорення ідей для власного свята (Ich schlage vor, … zu … / Ich bin dafür), запитання Was? Wann? Wer? Wo? і коментар до календаря Луїзи з інфінітивом із zu та без zu.",
    file: "klas-7/modul-c/lektion-3.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "modalverben", "trennbare-verben", "fragen"],
    dz: "Einladungsplakat: Gestalte (auf Papier oder digital) ein Plakat für eine Schulveranstaltung, die du selbst organisieren möchtest (z. B. eine Talentshow, ein Kostümfest, ein Schachturnier). 1) Schreib auf das Plakat die Antworten auf die fünf Fragen aus Üb. 3: Was? Wann? Wer darf teilnehmen? Was braucht man? Wo findet die Veranstaltung statt? (z. B. „Wann? – Ende November, am Samstag“). 2) Schreib darunter 3–4 Sätze, warum man mitmachen soll. Benutze mindestens zwei Infinitive mit zu – davon einen mit einem trennbaren Verb (z. B. „Es ist spannend, an einer Talentshow teilzunehmen!“, „Wir haben vor, eine Jury zu wählen.“). 3) Die letzte Zeile ist eine Frage an die Klasse: „Möchtet ihr mitmachen? Wer ist dafür?“ Mal ein Bild dazu. Nächstes Mal hängen wir die Plakate auf, und jeder trägt sich bei zwei Veranstaltungen ein."
  },
  {
    klas: "7",
    modul: "C",
    lektion: 4,
    nazva: "Besuchst du eine AG?",
    opys: "Шкільні гуртки (AGs): слухаємо й повторюємо назви гуртків (die Theater-AG, die Koch-AG, die Naturschutz-AG…), зіставляємо гуртки з тим, що в них роблять, розповідаємо «In einer … lernt man … Da kann man auch …» і коментуємо, які гуртки є в нашій школі, а про які ми мріємо (Wir träumen davon, … zu …).",
    file: "klas-7/modul-c/lektion-4.html",
    nove: true,
    gram: ["satzstellung-hauptsatz", "modalverben", "verben-dass-infinitiv", "artikel-gebrauch"],
    dz: "AG-Umfrage und AG-Rätsel: 1) Frag drei Personen (Mitschüler, Geschwister, Eltern oder Großeltern): „Besuchst du eine AG? / Hast du früher eine AG besucht? Was macht man da?“ und „Welche AG möchtest du gern besuchen?“ Notiere die Antworten in einer Tabelle: Name – AG – Was macht man da? 2) Schreib zu jeder Person zwei Sätze, z. B. „Mein Opa hat eine Technik-AG besucht. In einer Technik-AG lernt man Flugmodelle konstruieren.“ oder „Meine Schwester träumt davon, eine Mode-AG zu besuchen.“ Benutze mindestens einmal „Da kann man auch …“ und einmal „träumen davon, … zu …“. 3) AG-Rätsel: Beschreib eine AG in drei Sätzen, ohne ihren Namen zu nennen: „In dieser AG lernt man … Da kann man auch … Man braucht …“ Schreib die Lösung mit Artikel auf die Rückseite (z. B. die Wetter-AG). Nächstes Mal raten die anderen: Welche AG ist das?"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 8,
    nazva: "Gemeinsame Interessen",
    opys: "Урок-повторення про хобі й друзів: сортуємо хобі, види спорту й екстремальні види спорту, ставимо запитання з wo(r)- + прийменник (Womit? Wovon? Nach wem?), слухаємо запитання інтерв'ю, розгадуємо лист Мартіни з шифром і дискутуємо, якою має бути ідеальна дружба.",
    file: "klas-8/modul-b/lektion-8.html",
    nove: true,
    gram: ["verben-praepositionalobjekt", "fragen", "reflexive-verben"],
    dz: "Was haben wir gemeinsam? 1) Mach ein Interview mit einem Freund / einer Freundin (oder einem Familienmitglied): Stell mindestens fünf Fragen aus Üb. 3 (z. B. „Wofür interessierst du dich?“, „Womit beschäftigst du dich in deiner Freizeit?“, „Was macht ihr gern zusammen?“). 2) Zeichne zwei Kreise, die sich überschneiden (ein Venn-Diagramm): links – nur deine Interessen und Hobbys, rechts – nur seine / ihre, in der Mitte – eure gemeinsamen Interessen (mindestens drei). 3) Schreib darunter 6–8 Sätze: Was habt ihr gemeinsam, und worin seid ihr verschieden? Benutze mindestens zweimal „sich interessieren für“ oder „sich beschäftigen mit“, einmal „wir … beide …“ (z. B. „Wir interessieren uns beide für Fotografie.“) und einen Satz mit „aber“ (z. B. „Ich spiele gern Volleyball, aber Oleh findet Sport langweilig.“). 4) Schreib zum Schluss eine Frage an die Klasse mit wo(r)- + Präposition (z. B. „Wovon träumt ihr?“). Nächstes Mal vergleichen wir eure Diagramme: Welche Interessen hat unsere ganze Klasse gemeinsam?"
  },
  {
    klas: "8",
    modul: "B",
    lektion: 9,
    nazva: "Тематична контрольна робота: Meine Freunde und ich",
    opys: "Тематична контрольна робота за Модуль B «Я і мої друзі» (режим контрольної, бали рахуються автоматично): лексика дружби, захоплень і листування, множина іменників і присвійні артиклі, wo(r)- / da(r)- і дієслова з прийменниками, закінчення прикметників, порядок слів (weil, da, dass, wenn), читання листа Клари з Граца й лист-відповідь.",
    file: "klas-8/modul-b/lektion-9.html",
    nove: true,
    gram: ["deklination-nomen", "possessivartikel", "verben-praepositionalobjekt", "rektion-verben", "adjektivdeklination", "kausalsaetze", "verben-dass-infinitiv", "konditionalsaetze", "modalverben", "trennbare-verben", "fragen"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „mit + Dativ: mit meinem kleinen Bruder“). 2) Mach einen Comic „Wie wir uns kennengelernt haben“ (4 Bilder) über dich und deinen besten Freund / deine beste Freundin – gezeichnet oder mit Fotos. Wo und wann habt ihr euch kennengelernt? Was macht ihr gern zusammen? Schreib in die Sprechblasen mindestens eine Frage mit wo(r)- (z. B. „Wofür interessierst du dich?“) und eine Antwort mit da(r)- (z. B. „Ich träume davon, …“), einen Satz mit „weil“ und einen Satz mit „sein“ oder „ihr“ (z. B. „Ihr Hobby ist Tanzen.“). Nächstes Mal machen wir eine Comic-Galerie in der Klasse."
  },
  {
    klas: "8",
    modul: "B",
    lektion: 10,
    nazva: "Ungewöhnliche Hobbys",
    opys: "Незвичайні захоплення: читаємо оголошення про картинг, кайтсерфінг і школу фокусів, добираємо їх для підлітків і коментуємо вибір (weil, dass), тренуємо інфінітив із zu (Hast du Lust, … auszuprobieren?), беремо інтерв'ю про хобі й пишемо власне оголошення.",
    file: "klas-8/modul-b/lektion-10.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "modalverben", "kausalsaetze", "imperativ"],
    dz: "Chat „Komm mit!“: Schreib einen Messenger-Chat (10–12 Nachrichten) zwischen dir und einem Freund / einer Freundin – auf Papier, wie auf dem Handy-Bildschirm, gern mit Emojis. 1) Du hast eine Anzeige für ein ungewöhnliches Hobby gefunden (aus Üb. 1 oder eure Anzeige aus Üb. 5) und möchtest es zusammen ausprobieren. Erzähl, was man da macht und was man braucht. 2) Dein Freund / Deine Freundin hat Zweifel und nennt zwei Probleme (z. B. „Ich habe Angst, … zu …“, „Ich habe keine Zeit, weil …“) – und du findest für jedes Problem eine Lösung. 3) Benutze mindestens zwei Infinitive mit zu (davon einen mit einem trennbaren Verb, z. B. „Hast du Lust, es auszuprobieren?“), einen Satz mit „weil“ und einen Imperativ (z. B. „Komm mit!“). 4) Am Ende verabredet ihr euch: Wann und wo trefft ihr euch? Nächstes Mal spielen wir die Chats in Paaren vor."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 7,
    nazva: "Wir sind alle verschieden",
    opys: "Всі ми різні: переказуємо, що сказали гот Алекс і панкерка Міріам (… hat gesagt, dass …), слухаємо інтерв'ю хіп-хопера Джамала й заповнюємо таблицю, розігруємо інтерв'ю зі скейтерами, гіпі й косплеєрами та допомагаємо Луїзі з проєктом про молодіжні субкультури в Україні.",
    file: "klas-9/modul-b/lektion-7.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "nebensaetze", "fragen"],
    dz: "Projekt „Jugendsubkulturen international“: Hilf Luisa! 1) Wähle eine Jugendszene, die es in der Ukraine gibt (z. B. Skater, Hip-Hopper, Cosplayer, Gamer, K-Pop-Fans, Traceure), und mach einen Steckbrief wie die Tabelle in Üb. 2: Name der Szene, Aussehen, Entstehung, Hauptideen, Musikstil – in Stichworten. 2) Frag eine Person aus deinem Umfeld (Freund/in, Geschwister, Eltern), was sie über diese Szene denkt, und schreib zwei Sätze mit „dass“ (z. B. „Mein Bruder hat gesagt, dass Skater sehr mutig sind.“). 3) Schreib Luisa eine Antwort im Chat oder per E-Mail (70–90 Wörter): Stell die Szene vor, benutze die Informationen aus deinem Steckbrief und deine zwei dass-Sätze und stell Luisa eine Frage mit „Was für …?“ oder „Welch- …?“. Nächstes Mal machen wir eine kleine Ausstellung „Jugendszenen in der Ukraine“."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 8,
    nazva: "Wie drückst du dich aus?",
    opys: "Спосіб самовираження: граємо в «детективів» — шукаємо підмінені слова в «зламаному» чаті Луїзи й Аліни та перевіряємо його зміст (richtig / falsch), проводимо в класі опитування про молодіжні субкультури (sich interessieren für, angehören, finden …, weil …), коментуємо його результати (die meisten, einige, Interesse zeigen an) і пишемо Луїзі лист про субкультури в Україні.",
    file: "klas-9/modul-b/lektion-8.html",
    nove: true,
    gram: ["verben-praepositionalobjekt", "rektion-verben", "kausalsaetze", "indefinitpronomen"],
    dz: "Mein Stil, meine Szene – ein Post: Stell dir vor, du machst einen Post für die Seite „Jugendsubkulturen international“ von Luisas Klasse. 1) Zeichne ein „Foto“ oder klebe ein Bild ein: Wie drückst du dich aus – durch Kleidung, Musik, Sport, Kunst oder ein Hobby? 2) Schreib darunter einen Text (6–8 Sätze): Wofür interessierst du dich? Gehörst du einer Jugendszene an oder nicht? Wie drückst du dich aus? Benutze mindestens einmal „sich interessieren für“, einmal „angehören + Dativ“ (z. B. „Ich gehöre keiner Szene an.“) und zwei weil-Sätze (z. B. „Ich trage gern weite Hoodies, weil sie bequem sind.“). 3) Schreib drei Hashtags (z. B. #Skater #meinStil #Kyjiw). 4) Schreib unter deinen Post zwei Kommentare von Mitschülern mit „Ich finde … spannend / cool / ungewöhnlich, weil …“. Nächstes Mal hängen wir die Posts auf und kommentieren sie in der Klasse."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 9,
    nazva: "Захоплення молоді: Jugend und Freizeit",
    opys: "Захоплення молоді: складні іменники з Jugend- (die Jugendorganisation, das Jugendorchester, der Jugendclub…) з аудіоконтролем, словосполучення про дозвілля (einen Kurs besuchen, Sport treiben, zum Naturschutz beitragen), що можна робити в молодіжних клубах і організаціях та інфінітив із zu (teilzunehmen, aufzutreten).",
    file: "klas-9/modul-b/lektion-9.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "trennbare-verben", "deklination-nomen", "modalverben"],
    dz: "Mitglieder gesucht! Gestalte (auf Papier oder digital) einen Werbeflyer für eine Jugendorganisation in deiner Stadt – eine echte oder eine erfundene (z. B. einen Jugendsportverein, ein Jugendorchester, eine Jugendtanzgruppe, einen Jugendclub oder eine Jugendorganisation für den Umweltschutz). 1) Gib der Organisation einen Namen und schreib dazu: Wo und wann trefft ihr euch? Wer kann Mitglied werden? 2) Schreib 4–5 Sätze, was man bei euch machen kann – mit mindestens vier Wortverbindungen aus der Stunde (z. B. an Turngeräten trainieren, neue Musikstücke üben, mit dem Tanzprogramm auftreten, zum Naturschutz beitragen). 3) Lade die Leser ein: Schreib mindestens drei Sätze mit Infinitiv mit zu, davon mindestens einen mit einem trennbaren Verb (z. B. „Hast du Lust, bei uns mitzumachen?“, „Es macht Spaß, an Umweltschutzaktionen teilzunehmen!“, „Vergiss nicht, deine Freunde mitzubringen!“). Unterstreiche alle Infinitive mit zu. Mal ein Bild dazu. Nächstes Mal hängen wir die Flyer auf, und jeder wählt eine Organisation, bei der er gern mitmachen möchte."
  },
  {
    klas: "7",
    modul: "C",
    lektion: 5,
    nazva: "Was macht man in den AGs?",
    opys: "Чим займаються на гуртках: читаємо тексти про кіногурток, гурток юних істориків, творчий і танцювальний гуртки та добираємо заголовки, перевіряємо зміст (richtig / falsch), обговорюємо, який гурток обрати (Ich schlage vor, … zu besuchen / Ich bin dabei! / Ich bin dagegen), слухаємо голосове повідомлення Яна про спортивну секцію й розігруємо з ним інтерв'ю.",
    file: "klas-7/modul-c/lektion-5.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "kausalsaetze", "satzstellung-hauptsatz"],
    hook: "undu",
    dz: "Antwort an Jan: Jan fragt in seiner Sprachnachricht: „Welche AGs habt ihr in der Schule? Besuchst du eine AG?“ Schreib den Text für deine Sprachnachricht an Jan (8–10 Sätze). 1) Begrüße Jan und erzähl, welche AGs es in deiner Schule gibt. 2) Erzähl von einer AG, die du besuchst oder gern besuchen möchtest: Wer leitet die AG? Wann und wie oft findet sie statt? Was macht ihr dort? Wie findest du sie? Benutze mindestens einmal „…mal in der Woche“ und einen Satz mit „weil“. 3) Stell Jan am Ende zwei Fragen über seine Sport-AG (z. B. „Wer leitet …?“, „Was ist für dich am schwierigsten?“). 4) Wer möchte, nimmt die Nachricht mit dem Handy auf (bis zu einer Minute). Nächstes Mal hören oder lesen wir die Nachrichten in Paaren, und der Partner notiert: Welche AG? Wie oft? Was macht man da?"
  },
  {
    klas: "7",
    modul: "C",
    lektion: 6,
    nazva: "Beliebte AGs",
    opys: "Відвідуємо гурток: на слух доповнюємо голосове повідомлення Яна, читаємо відповідь Аліни, працюємо з розкладом гуртків (Wann ist die …-AG? – Am Montag von 12 Uhr 40 bis 13 Uhr 40), граємо в опитування «Beliebte AGs» і коментуємо його результати (die meisten, einige, nur wenige, Viele meinen, dass …), складаємо програму гуртків для своєї школи й вигадуємо новий гурток.",
    file: "klas-7/modul-c/lektion-6.html",
    nove: true,
    gram: ["zahlwoerter", "indefinitpronomen", "verben-dass-infinitiv", "fragen"],
    hook: "fehler",
    dz: "Mein AG-Wochenplan: 1) Zeichne eine Tabelle Mo–Fr wie in Üb. 1 und trag ein, welche AGs, Kurse oder Trainings du nach den Stunden besuchst oder gern besuchen möchtest – mit Uhrzeit (z. B. Di: Kletter-AG, 15.00–16.30). Mindestens vier Einträge. 2) Schreib zu deinem Plan 5–6 Sätze: Wann findet die AG statt? Wie oft? Was macht man da? Warum möchtest du sie besuchen? (z. B. „Am Dienstag habe ich von 15 Uhr bis 16 Uhr 30 die Kletter-AG.“, „Ich finde es spannend, … zu …“). 3) Schreib zwei Fragen an deinen Partner: „Wann ist deine …?“, „Welche AG möchtest du besuchen?“ Nächstes Mal zeigt ihr eure Pläne nicht, sondern fragt und antwortet: Wer findet zuerst einen Nachmittag, an dem ihr beide frei seid?"
  },
  {
    klas: "7",
    modul: "C",
    lektion: 7,
    nazva: "Nach den Stunden",
    opys: "Повторюємо тему «Шкільне життя»: розрізняємо шкільні заходи й гуртки, на слух добираємо відповіді до запитань про гуртки й заходи, даємо інтерв'ю шкільній газеті, тренуємо «an … teilnehmen» (am Turnier, an der Talentshow, an den Wettbewerben) і «stattfinden», описуємо шкільне свято.",
    file: "klas-7/modul-c/lektion-7.html",
    nove: true,
    gram: ["trennbare-verben", "verben-praepositionalobjekt", "deklination-nomen", "fragen"],
    hook: "fakt",
    dz: "Interview für die Schülerzeitung: 1) Wähle eine Person – deinen Bruder oder deine Schwester, einen Freund oder eine Freundin aus einer anderen Klasse oder deine Mama / deinen Papa (über ihre / seine Schulzeit). 2) Stell ihr / ihm mindestens fünf Fragen aus Üb. 2 (z. B. „Welche AG besuchst du?“, „Wie oft gehst du zum Training?“, „An welchen Veranstaltungen nimmst du gern teil?“). Das Interview kann auch auf Ukrainisch sein. 3) Schreib die Antworten auf Deutsch als kurzen Artikel (6–8 Sätze) in der 3. Person: „Meine Schwester besucht die Tanz-AG. Sie geht zweimal in der Woche zum Training. Sie nimmt gern an Wettbewerben teil.“ Benutze mindestens zweimal „an … teilnehmen“. 4) Gib deinem Artikel einen Titel. Nächstes Mal lest ihr eure Artikel vor, ohne den Namen zu sagen, und die Klasse rät: Wer ist diese Person?"
  },
  {
    klas: "7",
    modul: "C",
    lektion: 8,
    nazva: "Etwas stimmt nicht!",
    opys: "Повторюємо тему «Об'єднання за інтересами»: виправляємо хибні твердження про гуртки (Nein, das stimmt nicht. In einer Koch-AG lernt man kochen.), повторюємо інфінітив із «zu» і без нього (vorhaben, beschließen, es ist wichtig, … zu …; möchten, wollen, können), граємо в «Würfelspiel „Schulleben“» і пишемо про свої плани.",
    file: "klas-7/modul-c/lektion-8.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "modalverben", "trennbare-verben"],
    hook: "prognose",
    dz: "„Etwas stimmt nicht“ – dein Quiz für die Klasse: 1) Schreib fünf falsche Sätze über AGs oder über deine Schule wie in Üb. 1 (z. B. „In einer Zirkus-AG programmiert man Roboter.“, „Unsere Schule hat vor, im Dezember eine Radwanderung zu machen.“). Mindestens zwei Sätze mit „zu“ + Infinitiv (vorhaben, beschließen, vergessen, es ist wichtig …). 2) Schreib die richtigen Sätze als Lösung auf einen extra Zettel. Nächstes Mal liest du deine Sätze vor, und die Klasse korrigiert sie: „Nein, das stimmt nicht. In einer Zirkus-AG lernt man jonglieren.“"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 1,
    nazva: "Wer liest, lebt doppelt: In der Bibliothek",
    opys: "Починаємо тему «Література»: знайомимося з бібліотекою (Bibliothekar, Lesesaal, Leseecke, Katalog), утворюємо множину іменників і перевіряємо її на слух, сортуємо слова за питаннями «Wer? Wo? Was?», тренуємо Dativ Plural (in vielen Regalen, in allen Fächern) й описуємо свою шкільну бібліотеку.",
    file: "klas-8/modul-c/lektion-1.html",
    nove: true,
    gram: ["deklination-nomen", "wechselpraepositionen"],
    hook: "prognose",
    dz: "Plan „Meine Bibliothek“: 1) Zeichne einen Plan von deiner Schulbibliothek oder von deiner Traumbibliothek. 2) Beschrifte mindestens acht Dinge und Personen auf Deutsch – immer mit Artikel und Pluralform (z. B. das Regal – die Regale, die Leseecke – die Leseecken). 3) Schreib unter den Plan fünf Sätze: Wer arbeitet dort? Wo kann man lesen oder lernen? Was kann man ausleihen? Benutze mindestens zweimal den Dativ Plural (z. B. „in vielen Regalen“, „in allen Fächern“). Nächstes Mal zeigst du deinen Plan, und die Klasse stellt Fragen: „Wo stehen die Wörterbücher?“"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 2,
    nazva: "Wir gehen in die Bibliothek",
    opys: "Ідемо до бібліотеки: читаємо інформацію шкільної бібліотеки для читачів (що там є, на який термін можна брати книжки, години роботи), вчимо субстантивовані прикметники (der Bekannte, etwas Interessantes, nichts Neues, alles Gute), перевіряємо закінчення на слух і граємо в «лавину» «Wir gehen in die Bibliothek, um … zu …».",
    file: "klas-8/modul-c/lektion-2.html",
    nove: true,
    gram: ["adjektive-als-nomen", "adjektivdeklination", "indefinitpronomen", "infinitiv-um-zu"],
    hook: "fehler",
    dz: "Buchtipp-Karte „Das Beste, was ich gelesen habe“: Gestalte eine Karte (A5, auf Papier oder digital) für unsere Buchtipp-Wand. 1) Oben: Titel und Autor deines Lieblingsbuches und ein kleines Bild. 2) Schreib 5–6 Sätze: Worum geht es? Wer ist die Hauptfigur? Warum soll man das Buch lesen? Benutze mindestens vier substantivierte Adjektive (z. B. etwas Spannendes, viel Interessantes, nichts Langweiliges, das Beste, ein Bekannter, die Jugendlichen) und unterstreiche sie. 3) Schreib zum Schluss einen Satz mit „um … zu“ (z. B. „Lies dieses Buch, um etwas Neues über Japan zu erfahren!“). Nächstes Mal hängen wir die Karten auf, und jeder wählt ein Buch, das er gern ausleihen möchte."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 3,
    nazva: "Besuchst du gern Bibliotheken?",
    opys: "Відвідування бібліотеки: вчимо звороти (Bücher ausleihen, in einer Zeitschrift blättern, um Hilfe bitten, etwas Passendes auswählen) й перевіряємо на слух, читаємо форум «Бібліотека чи інтернет?», слухаємо два інтерв'ю і переказуємо чужу думку підрядними реченнями з dass і wenn.",
    file: "klas-8/modul-c/lektion-3.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "konditionalsaetze", "trennbare-verben", "adjektive-als-nomen"],
    hook: "undu",
    dz: "Umfrage „Bibliothek oder Internet?“: 1) Frag drei Personen (Familie, Freunde, Nachbarn): Besuchst du Bibliotheken? Wie oft? Was leihst du dir dort aus? Was machst du, wenn du dringend Informationen brauchst? 2) Notiere die Antworten auf Deutsch in einer Tabelle (Stichwörter reichen). 3) Schreib 5–6 Sätze über die Ergebnisse. Benutze mindestens dreimal „dass“ und zweimal „wenn“ (z. B. „Meine Oma sagt, dass sie jede Woche in die Bibliothek geht.“, „Wenn mein Bruder dringend Informationen braucht, surft er im Internet.“). Nächstes Mal vergleichen wir: Wer gewinnt in unserer Klasse – die Bibliothek oder das Internet?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 10,
    nazva: "Im Freizeitclub: Was ist heute los?",
    opys: "Клуби за інтересами: читаємо календар заходів молодіжного клубу «Phönix» і коментуємо його (Am Montag kann man …, Es besteht die Möglichkeit, … zu …, … findet um … Uhr statt), виправляємо хибний текст про клуб, вчимося пропонувати, погоджуватися й відмовлятися (Ich schlage vor, … / Ich bin dabei! / Schade, aber …) та презентуємо програму дозвілля своєї молодіжної організації.",
    file: "klas-9/modul-b/lektion-10.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "trennbare-verben", "satzstellung-hauptsatz", "deklination-nomen"],
    hook: "undu",
    dz: "Unser Wochenprogramm: Wähle eine Jugendorganisation – zum Beispiel die Organisation von deinem Flyer, deine Organisation aus Üb. 4 oder eine neue (einen Jugendsportverein, ein Jugendorchester, eine Jugendorganisation für den Umweltschutz …). 1) Mach (auf Papier oder digital) einen Veranstaltungskalender wie im Club Phönix (Üb. 1): Montag bis Sonntag, mindestens acht Veranstaltungen mit Uhrzeit. 2) Schreib dazu eine Präsentation (7–8 Sätze) nach dem Muster aus Üb. 4: „Wir möchten das Freizeitprogramm eines / einer … präsentieren. Dazu gehören …“. Benutze mindestens einmal „… findet um … Uhr statt“, einmal „Es besteht auch die Möglichkeit, … zu …“ und einmal „Am … können Jugendliche … besuchen“. 3) Schreib zum Schluss zwei Fragen an die Zuhörer (z. B. „Findet ihr das Programm interessant? Möchtet ihr irgendetwas mitmachen?“). Nächstes Mal präsentiert ihr eure Programme, und die Klasse wählt mit „Ich schlage vor, … zu …“ und „Ich bin dabei!“ drei Veranstaltungen, die sie zusammen besuchen möchte."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 11,
    nazva: "Jugendorganisationen: Die Pfadfinder",
    opys: "Молодіжні організації: знайомимося зі скаутами (Pfadfinder) — називаємо їхні символи (лілія, скаутське привітання, табір), добираємо дієслова до занять (eine Hütte bauen, Erste Hilfe leisten, Verantwortung übernehmen), читаємо текст про історію, девізи й традиції скаутського руху та обґрунтовуємо свою думку з dass, weil і denn.",
    file: "klas-9/modul-b/lektion-11.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "kausalsaetze", "nebensaetze", "konjunktionen-position-null"],
    hook: "fakt",
    dz: "Plakat „Pfadfinder in der Ukraine“: Auch in der Ukraine gibt es eine Pfadfinderorganisation – „Plast“. Such Informationen über Plast (im Internet, in der Bibliothek, oder frag deine Eltern und Bekannten) und mach ein Plakat (A4, auf Papier oder digital). 1) Wann und wo hat man Plast gegründet? 2) Welches Symbol und welches Motto hat Plast? Zeichne oder klebe das Symbol auf. 3) Schreib 4–5 Sätze, was die Mitglieder von Plast machen – mit mindestens vier Wortverbindungen aus Üb. 2 (z. B. Knoten machen, Erste Hilfe leisten, Verantwortung übernehmen, die Umwelt schützen). 4) Vergleiche: Schreib zwei Sätze, was Plast und die Pfadfinder in Deutschland gemeinsam haben (z. B. „Ich habe gelesen, dass …“, „Beide Organisationen …“). 5) Schreib zum Schluss einen Satz mit „weil“ oder „denn“: Möchtest du bei Plast mitmachen oder nicht? Nächstes Mal hängen wir die Plakate auf und vergleichen: Was ist ähnlich, was ist anders?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 12,
    nazva: "Seien wir aktiv! Pfadfinder und Plast",
    opys: "Будьмо активними: слухаємо розповідь про історію й традиції скаутського руху та з'єднуємо частини речень, беремо інтерв'ю в скаутів, ставимо питання з Was für ein …? і Welcher …?, читаємо допис про український Пласт і радимо молодіжну організацію з weil і denn.",
    file: "klas-9/modul-b/lektion-12.html",
    nove: true,
    gram: ["fragen", "kausalsaetze", "verben-dass-infinitiv"],
    hook: "fehler",
    dz: "Interview und Beitrag: Such eine Person (aus deiner Familie, aus deiner Schule oder aus deinem Bekanntenkreis), die in einer Jugendorganisation in der Ukraine mitmacht oder mitgemacht hat – zum Beispiel bei Plast, in einem Sportverein, in einer Freiwilligengruppe oder im Schülerparlament. 1) Mach mit dieser Person ein kurzes Interview: Stell mindestens fünf Fragen wie in Üb. 2 und Üb. 3 (z. B. „Was für eine Jugendorganisation ist das?“, „Wie bist du dazu gekommen?“, „Welche Fähigkeiten hast du dort gelernt?“) und notiere die Antworten auf Deutsch. 2) Schreib dann einen Beitrag für die Schulwebsite (7–8 Sätze) wie in Üb. 4: Wie heißt die Organisation? Was machen die Mitglieder? Welche Symbole, Mottos oder Traditionen gibt es? Benutze mindestens vier Wörter aus der Stunde (z. B. die Fähigkeit, verantwortungsbewusst, das Engagement, die Tradition, weltweit, musizieren). 3) Schreib zum Schluss einen Satz mit „weil“ oder „denn“: Kannst du diese Organisation anderen Jugendlichen empfehlen? Nächstes Mal stellen wir die Organisationen vor, und die Klasse stellt Fragen mit „Was für …?“ und „Welche …?“."
  },
  {
    klas: "7",
    modul: "C",
    lektion: 9,
    nazva: "Unsere Klassenfahrt",
    opys: "Шкільна екскурсія: читаємо оголошення про поїздки класом, слухаємо розповідь Леона про поїздку до Барселони й добираємо оголошення, розкладаємо події по днях (am ersten / zweiten / dritten / vierten Tag), пишемо листівку в Perfekt (haben / sein + Partizip II: besichtigt, besucht, verbracht, geflogen) і беремо інтерв'ю в Леона (Wohin …? Wann …? Wie lange …? Mit wem …?).",
    file: "klas-7/modul-c/lektion-9.html",
    nove: true,
    gram: ["perfekt-plusquamperfekt", "fragen", "zahlwoerter"],
    hook: "undu",
    dz: "Mein Klassenfahrt-Blog: Wähle eine Anzeige aus Üb. 1 – „Klassenfahrt nach Berlin“, „Karpatenreise“ oder „Ausflug in die Nachbarstadt“ (nicht Barcelona!). Stell dir vor: Du warst mit deiner Klasse dort. 1) Schreib einen Blogbeitrag (7–9 Sätze) wie Leon: Wohin seid ihr gefahren? Wann und wie lange? Was habt ihr am ersten, am zweiten … Tag gemacht? Wie hat dir die Klassenfahrt gefallen? Benutze mindestens fünf Verben im Perfekt (z. B. besichtigen, besuchen, machen, unternehmen, fahren). 2) Mal oder klebe ein „Foto“ dazu und schreib eine Bildunterschrift (ein Satz). Nächstes Mal liest du deinen Beitrag vor, ohne das Reiseziel zu nennen – die Klasse stellt Fragen (Wohin …? Was …? Wie lange …?) und rät, welche Anzeige du gewählt hast."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 4,
    nazva: "Wie benimmt man sich in der Bibliothek?",
    opys: "Як поводитися в бібліотеці: граємо інтерв'ю про шкільну бібліотеку (Wie oft? Wozu?), відповідаємо з um … zu (um Bücher auszuleihen), читаємо дивні правила бібліотеки, сортуємо, що можна й чого не можна, відмінюємо dürfen, коментуємо правила з dass і denn та пишемо три власні правила.",
    file: "klas-8/modul-c/lektion-4.html",
    nove: true,
    gram: ["modalverben", "infinitiv-um-zu", "finalsaetze", "konjunktionen-position-null", "verben-dass-infinitiv"],
    hook: "fakt",
    dz: "Szene „Ärger in der Bibliothek“: Schreib einen Dialog (8–10 Repliken) zwischen einer Bibliothekarin / einem Bibliothekar und einem Schüler oder einer Schülerin, der/die sich in der Bibliothek schlecht benimmt (er/sie telefoniert laut, isst Chips, bringt die Bücher nicht rechtzeitig zurück …). 1) Die Bibliothekarin erklärt die Regeln – mindestens dreimal mit „dürfen“ (z. B. „Hier darf man nicht …“, „Du darfst …, aber …“). 2) Der Schüler / die Schülerin sagt seine / ihre Meinung – einmal mit „Ich finde, dass …“ und einmal mit „denn“. 3) Zum Schluss fragt die Bibliothekarin: „Wozu bist du eigentlich in die Bibliothek gekommen?“ – und der Schüler / die Schülerin antwortet mit „um … zu …“. Nächstes Mal spielt ihr die Szenen zu zweit vor, und die Klasse sagt, welche Regeln der Schüler / die Schülerin gebrochen hat."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 13,
    nazva: "Jugendorganisationen in der Ukraine",
    opys: "Дитячі й юнацькі організації в Україні та підсумок модуля: розгадуємо назви одягу й пишемо їхню множину з аудіоконтролем, діалоги «Trägst du gern …?» (gern – lieber – am liebsten), описуємо косплей-субкультуру, складні слова з Jugend-, Pfadfinder-, -szene, -bewegung, -mode та гра «Tic Tac Toe» про Пласт, Малу академію наук і молодіжні субкультури.",
    file: "klas-9/modul-b/lektion-13.html",
    nove: true,
    gram: ["deklination-nomen", "komparation", "adjektivdeklination", "personalpronomen"],
    hook: "prognose",
    dz: "Bildgeschichte „Ein Samstag mit meinem Hobby“: Wähle eine Person – einen Skater / eine Skaterin, der oder die im Skatepark trainiert, oder einen jungen Geiger / eine junge Geigerin, der oder die im Jugendorchester spielt. 1) Zeichne eine Bildgeschichte mit vier Bildern (wie ein Comic) und schreib unter jedes Bild zwei Sätze (insgesamt 8 Sätze). Erzähl im Perfekt: Was hat die Person am Samstag gemacht? 2) Beschreib das Outfit der Person: mindestens drei Kleidungsstücke mit Adjektiv (z. B. eine weite Jeans, einen grauen Kapuzenpulli, bunte Turnschuhe). 3) Benutze mindestens einmal „sich interessieren für“, einen Satz mit „weil“ und zwei zusammengesetzte Wörter aus Üb. 4 (z. B. die Skaterszene, das Jugendorchester). 4) Schreib außerdem zwei eigene Tic-Tac-Toe-Fragen zum Modul auf eine Karte. Nächstes Mal stellen wir die Bildgeschichten vor und spielen Tic Tac Toe mit euren Fragen."

  },
  {
    klas: "7",
    modul: "C",
    lektion: 10,
    nazva: "Тематична контрольна робота за Модуль C",
    opys: "Тематична контрольна робота за Модуль C «Шкільне життя» (режим контрольної, бали рахуються автоматично): лексика шкільних заходів і гуртків, множина іменників, an … teilnehmen і stattfinden, інфінітив із zu та без zu, Perfekt із haben / sein (листівка зі Львова), порядок слів і W-запитання, читання листа Паули з Лейпцига й лист-відповідь.",
    file: "klas-7/modul-c/lektion-10.html",
    nove: true,
    gram: ["deklination-nomen", "trennbare-verben", "verben-praepositionalobjekt", "verben-dass-infinitiv", "modalverben", "perfekt-plusquamperfekt", "fragen", "zahlwoerter", "indefinitpronomen"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „teilnehmen: Ich hoffe, am Turnier teilzunehmen. – zu steht in der Mitte“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. 2) Richtig oder falsch? – Unsere Schule: Schreib sechs Aussagen über Veranstaltungen und AGs in unserer Schule – vier richtige und zwei falsche (z. B. „Im Oktober findet bei uns ein Schachturnier statt.“, „Die Zirkus-AG ist am Freitag von 14 bis 15 Uhr.“). Benutze mindestens einmal „stattfinden“, einmal „an … teilnehmen“, einen Satz mit „zu“ + Infinitiv und einen Satz im Perfekt. Schreib die Lösung (R / F) auf die Rückseite. Nächstes Mal liest du deine Aussagen vor, und die Klasse sagt: Richtig oder falsch?"
  },
  {
    klas: "7",
    modul: "C",
    lektion: 11,
    nazva: "Wir gründen eine AG!",
    opys: "Організовуємо гурток: читаємо допис Ліни про те, як вона з подругами заснувала садовий гурток (richtig / falsch), кажемо, навіщо щось робимо, з «um … zu» (um alle Interessenten einzuladen), просимо дозволу в директорки на гурток коміксів (Was für eine AG? Wer darf mitmachen? Was braucht ihr?) і пишемо оголошення про власний гурток.",
    file: "klas-7/modul-c/lektion-11.html",
    nove: true,
    gram: ["infinitiv-um-zu", "verben-dass-infinitiv", "trennbare-verben"],
    hook: "fehler",
    dz: "Ein Post über das erste Treffen: Stell dir vor, deine AG aus Üb. 4 hatte gestern ihr erstes Treffen. 1) Schreib einen Post für den Schulblog oder die Schulseite in sozialen Netzwerken (6–8 Sätze): Wie viele Personen sind insgesamt gekommen? Wer leitet die AG? Was habt ihr beim ersten Treffen gemacht? Wann trefft ihr euch wieder? Benutze mindestens drei Verben im Perfekt (z. B. kommen, besprechen, malen, beschließen). 2) Schreib mindestens zwei Sätze mit „um … zu“, eins davon mit einem trennbaren Verb (z. B. „Wir haben Plakate aufgehängt, um alle Interessenten einzuladen.“). 3) Zeichne ein „Foto“ vom Treffen und schreib drei Hashtags auf Deutsch dazu (z. B. #ComicAG #ErstesTreffen #MachMit). Nächstes Mal machen wir eine AG-Messe: Wir hängen die Posts auf, jeder liest mindestens drei und schreibt unter seinen Lieblingspost „Ich bin dabei!“ – welche AG bekommt die meisten Mitglieder?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 1,
    nazva: "Welche Sportarten kennst du?",
    opys: "Вступ до модуля «Спорт»: слухаємо й повторюємо назви видів спорту, робимо з дієслова іменник (boxen → das Boxen, laufen → der Lauf), сортуємо Ballsport / Kampfsport / Natursport / Wintersport, питаємо з «welcher, welche, welches» у Nominativ, Dativ і Akkusativ, підбираємо дієслово (Rad fahren, Schlittschuh laufen, Yoga machen, Tischtennis spielen) і даємо інтерв'ю: «Am besten gefällt mir …».",
    file: "klas-7/modul-d/lektion-1.html",
    nove: true,
    gram: ["fragen", "komparation"],
    hook: "prognose",
    dz: "Sport-Interview in der Familie: 1) Schreib fünf Fragen mit „welcher / welche / welches / welchen / welchem“ (z. B. „Welche Sportart gefällt dir am besten?“, „Welchen Wintersport hast du schon gemacht?“, „Von welchen Sportarten hast du nie gehört?“). 2) Stell die Fragen zwei Personen aus deiner Familie oder deinen Freunden und notiere die Antworten in einer Tabelle. 3) Schreib zu jeder Person drei Sätze mit den richtigen Verben spielen, machen, fahren oder laufen (z. B. „Mein Opa fährt im Winter gern Ski. Am liebsten spielt er Schach. Er möchte mal Yoga ausprobieren.“). Nächstes Mal berichten wir in der Klasse: Welche Sportart ist in unseren Familien am beliebtesten?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 5,
    nazva: "Was lesen wir?",
    opys: "Що ми читаємо: слухаємо й повторюємо німецькі прислів'я про книжки («Ein Buch ist wie ein Garten, den man in der Tasche trägt»), з'ясовуємо, що вони означають і коли їх вживати, розгадуємо анаграми (Roman, Novelle, Zeitschrift, Comic), ставимо слова в Akkusativ (einen Roman, eine Novelle, ein Gedicht) і тренуємо множину жанрів з перевіркою на слух (die Abenteuerbücher, die Genres, die Krimis).",
    file: "klas-8/modul-c/lektion-5.html",
    nove: true,
    gram: ["deklination-nomen"],
    hook: "prognose",
    dz: "Post „Mein Bücherregal“: 1) Fotografiere oder zeichne dein Bücherregal (oder das Regal deiner Familie). 2) Schreib dazu einen Post für soziale Netzwerke (5–6 Sätze): Was steht in deinem Regal? Benutze mindestens fünf Wörter aus der Stunde im Plural (z. B. „In meinem Regal stehen drei Krimis, viele Comics und zwei Abenteuerbücher.“). Was liest du gern, was nicht so gern – und warum? 3) Wähle ein Sprichwort aus Üb. 1, schreib es unter deinen Post und erkläre in einem Satz, warum es zu dir passt. Nächstes Mal machen wir eine „Bücherregal-Galerie“: Wir raten, wem welches Regal gehört."
    },
  {
    klas: "8",
    modul: "C",
    lektion: 6,
    nazva: "Literarische Gattungen",
    opys: "Літературні жанри: підбираємо назви до визначень (die Fantasy, der historische Roman, der Krimi, die Horrorgeschichte, die Tiergeschichte), з'ясовуємо, хто що написав — від Агати Крісті й братів Грімм до Ґете й Шекспіра, читаємо анотації до книжок для підлітків, добираємо назви й переказуємо тексти простими реченнями.",
    file: "klas-8/modul-c/lektion-6.html",
    nove: true,
    gram: ["relativsaetze", "adjektivdeklination"],
    hook: "fehler",
    dz: "Bücher-Rätsel: 1) Wähle ein Buch, das du gelesen hast (oder einen Film nach einem Buch). 2) Schreib eine kurze Inhaltsangabe (5–6 einfache Sätze), aber OHNE Titel und ohne die Namen der Hauptfiguren! Benutze: „In dem Buch geht es um …“, „Die Hauptfigur ist …“, „Das ist ein/eine … (Gattung)“. 3) Schreib noch einen Satz über den Autor / die Autorin, z. B. „Der Autor ist ein bekannter ukrainischer Schriftsteller.“ Nächstes Mal lesen wir die Rätsel vor – die Klasse rät den Titel."
  },
  {
    klas: "9",
    modul: "B",
    lektion: 14,
    nazva: "Тематична контрольна робота: Mode und Jugendkultur",
    opys: "Тематична контрольна робота за модуль B «Одяг. Молодіжна культура» (режим контрольної, бали рахуються автоматично): лексика (одяг і мода, субкультури, молодіжні організації, скаути), закінчення прикметників, Komparativ і Superlativ, дієслова з прийменниками (sich interessieren für, angehören, beitragen zu), was für ein / welch-, порядок слів (dass, weil, denn, wenn, zu + Infinitiv), пошук помилок, читання блогу Йонаса про паркур і лист-відповідь.",
    file: "klas-9/modul-b/lektion-14.html",
    nove: true,
    gram: ["adjektivdeklination", "komparation", "verben-praepositionalobjekt", "rektion-verben", "fragen", "verben-dass-infinitiv", "nebensaetze", "kausalsaetze", "konjunktionen-position-null", "perfekt-plusquamperfekt"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „angehören + Dativ: Ich gehöre keiner Szene an.“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. 2) Eine Seite für unseren Klassen-Modekatalog „Jugendszenen“: Wähle eine Jugendszene aus dem Modul (z. B. Goths, Punks, Skater, Cosplayer, Hip-Hopper, Traceure) oder die Pfadfinder. Zeichne ein typisches Outfit oder klebe ein Bild ein und beschrifte mindestens fünf Kleidungsstücke und Accessoires mit Artikel und Adjektiv (z. B. der schwarze Mantel, die bunten Haare, das karierte Halstuch). Schreib darunter drei Sätze: einen Satz mit „tragen“ und Adjektiven im Akkusativ (z. B. „Punks tragen oft eine alte Lederjacke.“), einen Vergleich mit „als“ (z. B. „Ihre Kleidung ist auffälliger als …“) und einen Satz mit „weil“ oder „denn“ (Warum tragen sie das?). Nächstes Mal binden wir eure Seiten zu einem Katalog zusammen und raten: Welche Szene ist das?"
  },
  {
    klas: "9",
    modul: "B",
    lektion: 15,
    nazva: "Gemeinsame Interessen: Jugendherbergen",
    opys: "Спільні інтереси: дізнаємося, що таке Jugendherberge, слухаємо розповідь про молодіжні хостели в Німеччині — від ідеї вчителя Ріхарда Ширрмана до найбільшого хостелу на острові Боркум і найменшого в старій вежі — та доповнюємо речення (wegen der günstigen Preise, die größte / die kleinste), сортуємо переваги й недоліки, висловлюємо думку (Meiner Meinung nach …, weil …) та описуємо власну Jugendherberge: Lage, Ausstattung, Freizeitangebot.",
    file: "klas-9/modul-b/lektion-15.html",
    nove: true,
    gram: ["praep-genitiv", "komparation", "kausalsaetze", "verben-dass-infinitiv"],
    hook: "fakt",
    dz: "Online-Bewertung „Unsere Nacht in der Jugendherberge“: Stell dir vor, du hast mit deiner Klasse zwei Nächte in einer Jugendherberge verbracht – in der Herberge aus deinem Text in Üb. 4, im „Karpatenstern“ oder in der Jugendherberge „Am Wattenmeer“ auf Borkum. 1) Schreib eine Bewertung für eine Reise-Website (7–8 Sätze) im Perfekt: Wann und mit wem warst du dort? Wie waren die Zimmer und die Ausstattung? Was habt ihr in der Freizeit gemacht? 2) Nenne mindestens zwei Vorteile und einen Nachteil – mit „Zu den Vorteilen gehört …“ und „Meiner Meinung nach gibt es auch Nachteile wie …“. 3) Benutze einen Satz mit „weil“ und mindestens vier Wörter aus der Stunde (z. B. die Unterkunft, die Lage, die Ausstattung, das Freizeitangebot, günstig, im Durchschnitt). 4) Gib der Herberge 1 bis 5 Sterne (★) und schreib zum Schluss: Kannst du die Herberge empfehlen? Nächstes Mal lesen wir die Bewertungen vor und wählen zusammen die beste Jugendherberge für unsere Klassenfahrt."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 2,
    nazva: "Wo treibt man Sport?",
    opys: "Де займаються спортом: вчимо назви спортивних місць (das Stadion, das Schwimmbad, die Eisbahn, der Ring, der Tennisplatz, der Reitplatz), кажемо «де?» з Dativ (auf dem Sportplatz, im Schwimmbad, in der Turnhalle, draußen), питаємо «Welchen Sport kann man … treiben?», слухаємо інтерв'ю з Лаурою, Кевіном і Веронікою, розгадуємо спортивні загадки (Biathlon, Joggen, Beachvolleyball) і складаємо рейтинг за листом Луїзи.",
    file: "klas-7/modul-d/lektion-2.html",
    nove: true,
    gram: ["wechselpraepositionen", "fragen"],
    hook: "undu",
    dz: "Sport-Rätsel für die Klasse: 1) Schreib zwei Rätsel über zwei Sportarten (je 4–5 Sätze) – wie in Üb. 4. Benutze die Satzanfänge: „Das ist ein Sommersport / Wintersport / Ballsport / Kampfsport …“, „Für diese Sportart braucht man …“, „Um Erfolg zu haben, müssen die Sportler/innen gut … können.“ 2) Sag in jedem Rätsel, WO man diesen Sport treibt – mit dem richtigen Dativ (z. B. auf dem Tennisplatz, im Ring, in der Turnhalle, auf der Eisbahn) oder mit „draußen“. 3) Schreib die Lösung nicht unter das Rätsel, sondern auf die Rückseite des Blattes. Nächstes Mal lesen wir die Rätsel vor – die Klasse rät: „Es geht um …“."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 3,
    nazva: "Beliebte Sportarten",
    opys: "Популярні види спорту: слухаємо й повторюємо прислів'я «Sport ist Gesundheit», «Ein gesunder Geist in einem gesunden Körper», «Teilnehmen ist wichtiger als siegen», проводимо опитування «Welchen Sport treibst du am liebsten? Warum?» (weil + дієслово в кінці), висловлюємо думку з «Ich meine, dass …» й погоджуємося чи заперечуємо, коментуємо статистику з Німеччини (An der zweiten Stelle ist … mit … Prozent) і складаємо назви змагань: Schulmeisterschaft, Fußballturnier, Tanzwettbewerb.",
    file: "klas-7/modul-d/lektion-3.html",
    nove: true,
    gram: ["kausalsaetze", "verben-dass-infinitiv", "zahlwoerter", "komparation"],
    hook: "fakt",
    dz: "Umfrage und Diagramm „Unser Lieblingssport“: 1) Frag mindestens acht Personen (Mitschüler/innen, Familie, Freunde): „Welchen Sport treibst du am liebsten? Warum?“ Notiere die Antworten in einer Tabelle wie in Üb. 2 (Platz – Lieblingssport – Zahl der Personen – Warum?). 2) Zeichne dazu ein Balkendiagramm wie in Üb. 4. 3) Schreib einen Kommentar (5–6 Sätze): „Die beliebteste Sportart ist … An der zweiten / dritten Stelle ist … mit … Personen.“ Benutze mindestens zwei Sätze mit „weil“ (z. B. „Drei Personen haben Schwimmen genannt, weil sie es gesund finden.“) und einen Satz mit „Ich habe gedacht, dass …“. 4) Schreib unter das Diagramm ein Sprichwort aus Üb. 1, das zu deinen Ergebnissen passt. Nächstes Mal hängen wir die Diagramme auf und vergleichen: Ist unsere Statistik wie die Statistik in Deutschland?"
    },
  {
    klas: "7",
    modul: "D",
    lektion: 4,
    nazva: "Sportwettbewerbe",
    opys: "Спортивні змагання: розпізнаємо на картинках чемпіонати й турніри (die Fußball-Weltmeisterschaft, das Schachturnier, der Schwimmwettbewerb) і їхні артиклі, вгадуємо, де звучить «Auf die Plätze, fertig, los!», з'ясовуємо, коли й як часто відбуваються змагання (alle vier Jahre, jährlich, das ganze Jahr durch), говоримо про плани з «Lust / die Idee / die Möglichkeit haben, … zu …» (teilzunehmen, mitzumachen) і слухаємо інтерв'ю для шкільної газети про спортивний гурток.",
    file: "klas-7/modul-d/lektion-4.html",
    nove: true,
    gram: ["verben-dass-infinitiv", "trennbare-verben"],
    hook: "fehler",
    dz: "SMS-Chat „Wir machen mit!“: Schreib einen Chat (8–10 Nachrichten) zwischen dir und einem Freund / einer Freundin. Ihr wollt zusammen an einem Sportwettbewerb teilnehmen (z. B. an einem Schachturnier, an einem Schwimmwettbewerb oder am Basketballturnier der Schule). 1) Sagt, welcher Wettbewerb es ist und wann er stattfindet (z. B. „Das Turnier findet im März statt.“). 2) Benutze mindestens vier verschiedene Konstruktionen „haben + Nomen + zu + Infinitiv“ mit Lust, die Idee, die Möglichkeit, den Wunsch, die Hoffnung oder die Absicht (z. B. „Hast du Lust, mitzumachen?“, „Ich habe die Idee, jeden Tag zusammen zu trainieren.“) – mindestens einmal mit einem trennbaren Verb: teilzunehmen, mitzumachen oder vorzubereiten. 3) Am Ende wünscht ihr euch Glück: „Hals- und Beinbruch!“ Nächstes Mal lest ihr eure Chats zu zweit vor, und die Klasse rät: An welchem Wettbewerb nehmt ihr teil?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 5,
    nazva: "Die Olympischen Spiele",
    opys: "Олімпійські ігри: граємо інтерв'ю про спорт у школі (Habt ihr die Möglichkeit, … zu …? Gegen wen spielt ihr?), розкладаємо види спорту на літні й зимові (Zum Programm der Olympischen Sommerspiele gehören …), впізнаємо олімпійські символи (die Flagge, die Hymne, das Feuer, der Eid), читаємо текст про історію, програму, міста-господарі й учасників Ігор, добираємо заголовки до абзаців і ставимо W-запитання до тексту.",
    file: "klas-7/modul-d/lektion-5.html",
    nove: true,
    gram: ["fragen", "zahlwoerter"],
    hook: "prognose",
    dz: "Olympia-Quiz für die Klasse: 1) Schreib sechs Fragen zu den Olympischen Spielen – mit verschiedenen Fragewörtern (z. B. Seit wann …? Wo …? Wer …? Wie oft …? Welche …? Wie viele …?). Zu jeder Frage gibt es drei Antworten (a, b, c), nur eine ist richtig. 2) Mindestens eine Frage ist über die Olympischen Symbole, eine über eine Gastgeberstadt und eine über die Ukraine bei den Olympischen Spielen (z. B. „In welcher Sportart hat die Ukraine eine Medaille gewonnen?“ – such die Information im Internet). 3) Benutze mindestens fünf Wörter aus der Stunde (z. B. die Gastgeberstadt, der Austragungsort, das Komitee, die Flagge, das Feuer, die Qualifikation, stattfinden). 4) Schreib die richtigen Antworten auf die Rückseite des Blattes. Nächstes Mal spielen wir das Olympia-Quiz in Gruppen – wer hat die meisten Punkte?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 7,
    nazva: "Bücher, die wir gern lesen",
    opys: "Книжки, які ми читаємо залюбки: доповнюємо правило й таблицю відносних займенників (der, dessen, dem, den, deren, denen), визначаємо їхній відмінок, вставляємо займенники в речення (in der, über den, an dem), граємо «Was lesen wir gern?» (Die Bücher, deren Helden spannende Abenteuer erleben, gefallen mir) і пишемо короткий зміст улюбленої книжки.",
    file: "klas-8/modul-c/lektion-7.html",
    nove: true,
    gram: ["relativsaetze"],
    hook: "undu",
    dz: "Literaturquiz: 1) Schreib sechs Quizfragen über Bücher, Autoren oder Buchfiguren, die unsere Klasse kennt – jede Frage mit einem Relativsatz. 2) Benutze verschiedene Relativpronomen: mindestens einmal der/die/das, einmal dessen oder deren, einmal dem, der oder denen und einmal Präposition + Relativpronomen (z. B. „Wie heißt der Junge, der in einer Zauberschule lernt?“, „Wie heißt die Schriftstellerin, deren Krimis in der ganzen Welt bekannt sind?“, „Wie heißt die Insel, auf der Robinson Crusoe viele Jahre lebt?“). 3) Unterstreiche die Relativpronomen und schreib die Antworten auf die Rückseite des Blattes. Nächstes Mal spielen wir das Literaturquiz in zwei Teams."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 8,
    nazva: "Was lesen wir am liebsten?",
    opys: "Читацькі смаки: доповнюємо текст до діаграми про улюблені жанри (ein Drittel der Schüler, ein Viertel der Befragten), вчимо дроби й відсотки, порівнюємо жанри (beliebter als, am wenigsten beliebt), розпитуємо «Was liest du am liebsten?», коментуємо результати опитування в класі й дізнаємося про найбільший книжковий ярмарок світу.",
    file: "klas-8/modul-c/lektion-8.html",
    nove: true,
    gram: ["zahlwoerter", "komparation", "relativsaetze"],
    hook: "fakt",
    dz: "Was lesen die Ukrainer am liebsten? 1) Recherchiere im Internet (auch auf Ukrainisch): Welche Genres lesen die Menschen in der Ukraine am liebsten, und welche Bücher kaufen sie am meisten? Du kannst auch fünf Personen aus deiner Familie und deinem Freundeskreis fragen. 2) Mach (auf Papier oder digital) ein Diagramm mit mindestens fünf Genres und schreib die Quelle darunter (z. B. „Quelle: Umfrage …, 2025“ oder „Quelle: meine Umfrage“). 3) Schreib dazu eine kurze Präsentation (6–7 Sätze). Benutze „Die meisten …“, eine Bruchzahl (ein Drittel, ein Viertel, die Hälfte …), „… Prozent der Befragten …“, einen Komparativ mit „als“ und „Am wenigsten beliebt …“. 4) Zum Schluss ein Satz: „Interessant finde ich, dass …“. Nächstes Mal präsentierst du dein Diagramm, und wir vergleichen: Lesen die Ukrainer dasselbe wie unsere Klasse?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 9,
    nazva: "Unsere Lieblingshelden",
    opys: "Улюблені літературні герої: утворюємо складні слова (das Kinderbuch, der Kriminalroman, die Fantasyreihe), впізнаємо відомих книжкових героїв і називаємо їхніх авторів (Pippi Langstrumpf ist die Hauptfigur des Kinderbuches, das Astrid Lindgren geschrieben hat), вчимо Genitiv імен з кількох частин (Astrid Lindgrens Bücher) і розповідаємо про свого улюбленого героя.",
    file: "klas-8/modul-c/lektion-9.html",
    nove: true,
    gram: ["relativsaetze", "deklination-nomen"],
    hook: "prognose",
    dz: "„Wer bin ich?“ – ein Rätsel über deine Lieblingsheldin oder deinen Lieblingshelden. 1) Wähle eine Figur aus einem Buch, das du gelesen hast. 2) Schreib eine Rätselkarte in der Ich-Form (5–6 Sätze), aber nenne den Namen nicht! 3) Benutze mindestens drei Adjektive aus der Stunde (z. B. tapfer, listig, flink, klug, selbstbewusst, hilfsbereit) und eine Wendung wie „Ich kämpfe gegen das Böse“, „Ich reise durch die ganze Welt“ oder „Ich strebe nach meinem Ziel“. 4) Der letzte Satz ist ein Tipp mit einem Relativsatz: „Ich bin die Hauptfigur des Romans / der Erzählung / des Märchens, den / die / das … geschrieben hat.“ 5) Schreib den Namen der Figur auf die Rückseite der Karte. Nächstes Mal liest du dein Rätsel vor, und die Klasse rät: Wer bist du?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 1,
    nazva: "Massenmedien: Radio und Fernsehen",
    opys: "Радіо і телебачення: слухаємо й вимовляємо назви передач і фільмів (der Spielfilm, die Talkshow, das Hörspiel) і визначаємо їхній рід за останньою частиною слова, сортуємо, що можна почути по радіо, побачити по телевізору чи знайти в обох медіа, розпитуємо одне одного (Was siehst du dir am liebsten an?) та утворюємо іменники від дієслів (senden — die Sendung, der Sender; zuschauen — der Zuschauer).",
    file: "klas-9/modul-c/lektion-1.html",
    nove: true,
    gram: ["reflexive-verben"],
    hook: "prognose",
    dz: "Unser eigener Jugendsender: 1) Denk dir einen Namen für deinen eigenen Jugendsender aus – einen Fernsehsender oder einen Radiosender (z. B. „Jugendkanal 9“ oder „Radio Klasse“). 2) Mach ein Tagesprogramm mit mindestens sechs Sendungen und ihrer Anfangszeit. Benutze zusammengesetzte Nomen aus der Stunde (z. B. 16:00 – das Musikquiz „Hit oder Niete“, 18:30 – die Jugendserie „Klasse 9b“). Schreib zu jeder Sendung einen kurzen Satz. 3) Frag zwei Personen (Familie oder Freunde): „Was hast du lieber: das Radio oder das Fernsehen? Was siehst du dir am liebsten an?“ und notiere ihre Antworten (z. B. „Meine Oma hat das Radio lieber, weil …“). 4) Schreib zwei Sätze mit Nomen aus Üb. 4 (z. B. der Beginn, die Übertragung, die Teilnahme, die Zuschauer). Nächstes Mal stellen wir unsere Sender vor und stimmen ab: Welches Programm würde die Klasse am liebsten sehen?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 2,
    nazva: "Aus der Geschichte der Massenmedien",
    opys: "З історії мас-медіа: читаємо хронологічну таблицю історії німецького радіо й телебачення (від електромагнітних хвиль 1888 року до кабельного й супутникового ТБ), утворюємо форми Präteritum слабких, сильних і відокремлюваних дієслів (gründete, übertrug, richtete … ein), складаємо речення з роком на початку й «man» (1967 eröffnete man das Farbfernsehen) і перевіряємо себе за аудіо.",
    file: "klas-9/modul-c/lektion-2.html",
    nove: true,
    gram: ["tempusformen", "starke-verben"],
    hook: "fakt",
    dz: "Zeittafel: Die Geschichte des ukrainischen Fernsehens. 1) Recherchiere im Internet Informationen über die Geschichte des ukrainischen Fernsehens. Du kannst auf folgende Punkte eingehen: Gründung, Entwicklung, Fernsehsender, private Sender, digitales Fernsehen, aktueller Stand. 2) Mach eine Zeittafel mit mindestens sechs Ereignissen: Datum – Ereignis (wie in Üb. 1, z. B. 01.02.1939 – Versuch der ersten offiziellen Direktübertragung, ein kleines Filmstudio in Kyjiw). 3) Schreib zu jedem Ereignis einen Satz im Präteritum, mindestens dreimal mit „man“ (z. B. 1939 übertrug man in Kyjiw zum ersten Mal …). 4) Schreib zum Schluss einen kurzen Kommentar (3–4 Sätze): Wie siehst du die Zukunft des Fernsehens? Siehst du selbst noch fern, oder schaust du lieber Videos im Internet? Nächstes Mal vergleichen wir unsere Zeittafeln: Wer hat das älteste Ereignis gefunden?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 3,
    nazva: "Was läuft im Fernsehen?",
    opys: "Програма телепередач: читаємо телепрограму п'яти німецьких каналів і називаємо, коли й де йде передача (Die Sendung läuft um Viertel nach neun im Ersten), сортуємо види передач, слухаємо короткі розмови про улюблені передачі, пропонуємо, погоджуємося й відмовляємося, щоб разом вирішити, що подивитися, і передаємо відсотки дробами (26 % — etwas mehr als ein Viertel).",
    file: "klas-9/modul-c/lektion-3.html",
    nove: true,
    gram: ["zahlwoerter"],
    hook: "undu",
    dz: "Was läuft heute? – Ein Chat über das Fernsehprogramm. 1) Sieh dir das Fernsehprogramm für heute an (einen ukrainischen oder einen deutschen Sender) und wähle drei Sendungen aus. 2) Schreib einen Chat (8–10 Nachrichten) mit einem Freund oder einer Freundin: Ihr wollt euch heute Abend zusammen eine Sendung anschauen. Eine Person macht einen Vorschlag, die andere lehnt ihn ab und schlägt etwas anderes vor. Benutze aus jeder Spalte von Üb. 4 mindestens zwei Ausdrücke. 3) Nenne bei jeder Sendung den Sender und die Uhrzeit wie im Alltag (z. B. „Die Serie läuft um Viertel nach acht auf …“). 4) Am Ende trefft ihr eine gemeinsame Entscheidung („Abgemacht!“). 5) Bonus: Frag fünf Personen in deiner Familie: „Welche Sendung siehst du dir am liebsten an?“ und schreib einen Satz mit einer Bruchzahl (z. B. „Zwei Fünftel meiner Familie sehen am liebsten Nachrichten.“). Nächstes Mal spielen wir eure Chats als Dialoge vor."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 6,
    nazva: "Sportler und Sportlerinnen",
    opys: "Спортсмени: слухаємо й повторюємо der Weltmeister, der Olympiasieger, die Goldmedaille, das Grand-Slam-Turnier, від виду спорту утворюємо назву спортсмена (das Biathlon → der Biathlet, das Skirennen → der Skirennläufer), робимо жіночі форми на -in (der Fechter → die Fechterin), впізнаємо всесвітньо відомих спортсменів і коментуємо таблицю олімпійських рекордсменів: Michael Phelps kommt aus den USA … Insgesamt hat er 28 Medaillen.",
    file: "klas-7/modul-d/lektion-6.html",
    nove: true,
    gram: ["praep-dativ"],
    hook: "undu",
    dz: "Ukrainische Olympiasieger/innen – eine Medaillentabelle: 1) Such im Internet Informationen über vier ukrainische Sportler/innen, die bei den Olympischen Spielen Medaillen gewonnen haben – mindestens zwei davon sind Sportlerinnen. 2) Mach eine Tabelle wie in Üb. 5: Athlet(in) / Sportart – Zeitraum – Gold – Silber – Bronze – Insgesamt. 3) Schreib zu zwei Personen einen Kommentar nach dem Muster (z. B. „Olha Charlan kommt aus der Ukraine. Sie vertritt die Ukraine im Fechten und hat von … bis … an den Olympischen Spielen teilgenommen. Die Sportlerin hat … Goldmedaillen, … bekommen. Insgesamt hat sie … Medaillen.“). Achte auf die weibliche Form: die Fechterin, die Leichtathletin, die Olympiasiegerin. 4) Bonus: Wer ist für dich die Nummer eins? Schreib einen Satz mit „weil“. Nächstes Mal vergleichen wir unsere Tabellen: Wer hat die meisten Medaillen gefunden?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 7,
    nazva: "Berühmte Sportler und Sportlerinnen",
    opys: "Видатні спортсмени: слухаємо імена німецьких зірок спорту (Michael Schumacher, Magdalena Neuner, Boris Becker, Dirk Nowitzki), кажемо, хто яким спортом займався (Er ist Rennfahrer. Er hat an vielen Rennen teilgenommen.), коментуємо статистику порядковими числівниками й десятковими дробами (An der dritten Stelle steht Boris Becker mit 15,3 Prozent – fünfzehn Komma drei), читаємо анкети Шумахера, Баллака й Штеффі Граф і розповідаємо про кар'єру: ist am … in … geboren, hat die Karriere … gestartet und … beendet.",
    file: "klas-7/modul-d/lektion-7.html",
    nove: true,
    gram: ["perfekt-plusquamperfekt", "zahlwoerter", "adjektivdeklination"],
    hook: "fakt",
    dz: "Rätsel „Wer bin ich?“: 1) Wähle einen bekannten ukrainischen Sportler oder eine Sportlerin. 2) Mach einen Steckbrief wie in Üb. 4: Name – Geburtsdatum – Geburtsort – Sportart – Erster Start / Erste Profisaison – Siege / Medaillen. 3) Schreib nach dem Steckbrief ein Rätsel in der Ich-Form (5–6 Sätze), aber ohne den Namen! Benutze: „Ich bin am … in … geboren.“, „Ich bin ein/e erfolgreiche/r ukrainische/r …“, „Ich habe meine Sportkarriere … gestartet.“, „Ich habe an vielen … teilgenommen.“, „Ich habe … gewonnen, darunter …“. 4) Schreib den Namen auf die Rückseite. Nächstes Mal lesen wir die Rätsel vor und raten: Wer ist das?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 8,
    nazva: "Sportstars aus der Ukraine",
    opys: "Зірки спорту з України: читаємо візитівки Віталія й Володимира Кличків, Ганни Безсонової, Ольги Харлан і Андрія Шевченка, пишемо текст про спортсмена (… ist ein ehemaliger ukrainischer Boxer, eine sechsmalige Weltmeisterin, hat im Jahre 2008 bei den Olympischen Spielen in Peking eine Goldmedaille gewonnen), ставимо запитання про кар'єру (Wann hat … seine Sportkarriere gestartet? Welche Titel hat er gewonnen?) і коментуємо числа з тексту про українських паралімпійців.",
    file: "klas-7/modul-d/lektion-8.html",
    nove: true,
    gram: ["adjektivdeklination", "perfekt-plusquamperfekt", "zahlwoerter", "fragen"],
    hook: "fehler",
    dz: "Präsentation „Erfolgreiche ukrainische Paralympioniken“: 1) Such im Internet Informationen über eine erfolgreiche ukrainische Paralympionikin oder einen erfolgreichen ukrainischen Paralympioniken (z. B. im Schwimmen, in der Leichtathletik, im Radsport oder im Biathlon). 2) Mach eine Visitenkarte wie in Üb. 1: Name – Sportart / seit … (von … bis …) – Titel – Medaillen bei den Paralympischen Spielen (wann? wo?). 3) Bereite eine Präsentation vor (4–5 Folien oder ein Poster mit Fotos). Schreib zu jeder Folie 1–2 Sätze, z. B. „… ist ein erfolgreicher ukrainischer Paralympionike / eine erfolgreiche ukrainische Paralympionikin.“, „Er/Sie hat im Jahre … bei den Paralympischen Spielen in … eine Goldmedaille gewonnen.“, „Er/Sie ist dreimalige/r …“. 4) Schreib auf die letzte Folie zwei Fragen an die Klasse wie in Üb. 3 (z. B. „Wann hat … ihre Sportkarriere gestartet?“). Nächstes Mal zeigen wir die Präsentationen und stellen einander Fragen."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 9,
    nazva: "Wir treiben Sport (Wiederholung)",
    opys: "Повторення теми «Спорт»: групуємо види спорту (Wintersport, Kampfsport, Wassersport …), розповідаємо, хто яким спортом займається найохочіше (Am liebsten spielt Lena Tennis auf dem Tennisplatz.), слухаємо три інтерв'ю про літні види спорту й проводимо власне інтерв'ю (Welche Sportart hast du am liebsten? Welche Sportart treibst du?).",
    file: "klas-7/modul-d/lektion-9.html",
    nove: true,
    gram: ["satzstellung-hauptsatz", "komparation", "fragen"],
    hook: "undu",
    dz: "Interview zu Hause: 1) Mach ein Interview über Sport mit zwei Personen aus deiner Familie oder mit Freunden – wie in Üb. 4. Stell die Fragen: „Magst du …?“, „Welche Sportart hast du am liebsten?“, „Welche Sportart treibst du?“. 2) Schreib die Antworten in eine Tabelle: Name – mag … – am liebsten … – treibt … . 3) Schreib dann über jede Person 2–3 Sätze wie in Üb. 2, z. B. „Am liebsten spielt mein Bruder Fußball auf dem Sportplatz.“, „Meine Mutter mag Wintersport. Am liebsten fährt sie Ski.“. Nächstes Mal erzählen wir in der Klasse über eure Interviews."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 10,
    nazva: "Berühmte ukrainische Schriftsteller",
    opys: "Видатні українські письменники: поєднуємо жанри з описами у відносних реченнях (Mir gefallen historische Romane, die viele interessante Tatsachen haben; Märchen, deren Helden Feen sind), слухаємо інтерв'ю з Маркусом про його улюблені книжки, знайомимося з Тарасом Шевченком, Іваном Франком, Лесею Українкою, Михайлом Коцюбинським, Всеволодом Нестайком і Ліною Костенко (… ist der Dichter, dessen Gedichtsammlung „Kobsar“ jeder Ukrainer kennt) і беремо інтерв'ю про улюблені книжки (Wer ist der Autor des Buches? Worum geht es in diesem Buch?).",
    file: "klas-8/modul-c/lektion-10.html",
    nove: true,
    gram: ["relativsaetze"],
    hook: "fehler",
    dz: "Buchtipp für unsere Leseecke: 1) Wähle ein Buch einer ukrainischen Schriftstellerin oder eines ukrainischen Schriftstellers, das du gelesen hast (z. B. aus dem Literaturunterricht). 2) Schreib einen Buchtipp (6–8 Sätze) als Post für die Webseite unserer Schulbibliothek. 3) Nenne den Titel, die Autorin oder den Autor und das Genre, z. B. „Iwan Frankos Märchen ‚Fuchs Mykyta‘ …“. 4) Schreib, worum es in dem Buch geht, und benutze mindestens zwei Relativsätze, z. B. „Das ist ein Abenteuerbuch, das …“ oder „Die Hauptfigur ist ein Junge, dessen …“. 5) Schreib am Ende, warum du das Buch empfiehlst („Ich empfehle das Buch allen, die …“), und mal ein kleines Cover dazu. Nächstes Mal machen wir aus euren Buchtipps eine Bücherwand in der Klasse."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 11,
    nazva: "Aus dem Schaffen von Iwan Franko",
    opys: "З творчості Івана Франка: впізнаємо Сковороду, Котляревського, Шевченка, Марка Вовчка, Лесю Українку й Франка за описами з відносними реченнями (… ist der bekannte ukrainische Dichter, dessen Gedichtsammlung „Kobsar“ heißt; … ist die Dichterin, deren echter Name Larissa Kossatsch war), розкладаємо їхні твори по авторах, кажемо «Habt ihr gewusst, dass …? Ich habe gelesen, dass …», читаємо текст-загадку про життя Франка (stammt aus Galizien, übte einen großen Einfluss aus, übersetzte Goethes „Faust“), доповнюємо його життєпис і розповідаємо про нього в Präteritum.",
    file: "klas-8/modul-c/lektion-11.html",
    nove: true,
    gram: ["relativsaetze", "tempusformen", "nebensaetze"],
    hook: "undu",
    dz: "Ein Interview mit Iwan Franko: Stell dir vor, du bist Reporterin oder Reporter unserer Schülerzeitung und kannst mit Iwan Franko sprechen. 1) Schreib ein Interview mit 6–8 Fragen und Antworten (z. B. „Herr Franko, woher stammen Sie?“ – „Ich stamme aus Galizien. Ich wurde 1856 in Nahujewytschi geboren.“). 2) Benutze Informationen aus Üb. 3 und Üb. 4: Studium, erste Werke, Übersetzungen, Doktorarbeit in Wien. 3) In seinen Antworten erzählt Franko über sein Leben – benutze mindestens vier Verben im Präteritum (z. B. studierte, erschien, übersetzte, verteidigte) und einen Relativsatz (z. B. „‚Sachar Berkut‘ ist eine Novelle, die …“). 4) Such im Internet noch eine interessante Tatsache über Franko und bau sie in das Interview ein. Nächstes Mal spielen wir eure Interviews zu zweit vor."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 12,
    nazva: "Unsere ukrainischen Lieblingsautoren",
    opys: "Улюблений автор: слухаємо, доповнюємо й читаємо вголос вірш Івана Франка «Як почуєш вночі край свойого вікна…» зі збірки «Зів'яле листя» в німецькому перекладі (Hörst du einst in der Nacht …), порівнюємо його з оригіналом, розповідаємо про улюблених українських авторів (Mir gefällt Lessja Ukrajinka. Mir gefallen Frankos Märchen. Ich finde diesen Roman spannend. Am besten hat mir sein Werk … gefallen) і відгадуємо загадки «Wer bin ich?» про Шевченка, Лесю Українку, Нестайка, Котляревського й Франка.",
    file: "klas-8/modul-c/lektion-12.html",
    nove: true,
    gram: ["rektion-verben", "personalpronomen", "demonstrativpronomen"],
    hook: "fakt",
    dz: "„Wer bin ich?“ – ein Rätsel über eine ukrainische Schriftstellerin oder einen ukrainischen Schriftsteller (wie in Üb. 5): 1) Wähle eine Autorin oder einen Autor, aber nicht aus Üb. 5 (z. B. Marko Wowtschok, Mychajlo Kozjubynskyj, Lina Kostenko, Hryhorij Skoworoda). 2) Schreib 5 Tipps in der Ich-Form – vom schwersten zum leichtesten: zuerst Geburtsjahr und Ort, dann Tatsachen aus dem Leben, am Ende ein bekanntes Werk. Den Namen nennst du nicht! 3) Benutze mindestens zwei Verben im Präteritum (z. B. „Ich wurde … geboren.“, „Ich schrieb …“) und einen Relativsatz (z. B. „Ich habe ein Buch geschrieben, das …“). 4) Lern außerdem die ersten vier Zeilen von Frankos Gedicht aus Üb. 1 auswendig. Nächstes Mal lest ihr eure Rätsel Tipp für Tipp vor, und die Klasse rät: Wer bist du?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 4,
    nazva: "Meine Lieblingssendung",
    opys: "Улюблена телепередача: читаємо лист Яна про найпопулярніші передачі в Німеччині (Nachrichten, Regionalsendungen, Sportsendungen, Krimis, Politik- und Wirtschaftsmagazine), підписуємо за ним стовпчикову діаграму й передаємо відсотки дробами, коментуємо опитування українського класу про канали й передачі (Die meisten … sehen am liebsten …, Mehr als die Hälfte sieht …, Kaum beliebt sind …) і пишемо Янові відповідь про свою улюблену передачу.",
    file: "klas-9/modul-c/lektion-4.html",
    nove: true,
    gram: ["zahlwoerter", "komparation", "verben-dass-infinitiv"],
    hook: "fehler",
    dz: "Ein Plakat für unsere Ausstellung „Unsere Lieblingssendungen“: 1) Wähle deine Lieblingssendung (eine ukrainische oder eine deutsche). 2) Mach ein Plakat (A4) mit einem Bild oder einer Zeichnung und einem Steckbrief: Name der Sendung, Sender, Wann läuft sie? (die Uhrzeit wie im Alltag, z. B. „um Viertel nach acht“), Art der Sendung, Moderator/in oder Hauptfiguren, Für wen ist sie? 3) Schreib 5–6 Sätze: Warum magst du die Sendung? Benutze „Mir gefällt …“, „Ich finde … spannend, weil …“ und einen Satz mit „dass“ (z. B. „Ich finde gut, dass man viel Neues erfährt.“). 4) Schreib unten auf das Plakat eine Frage an die Klasse (z. B. „Wer von euch sieht diese Sendung auch?“). 5) Hast du die E-Mail an Jan in Üb. 4 noch nicht fertig geschrieben? Dann schreib sie zu Ende. Nächstes Mal machen wir eine Ausstellung, stimmen ab, welche Sendung bei uns am beliebtesten ist, und kommentieren das Ergebnis mit Bruchzahlen."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 5,
    nazva: "Das Internet in unserem Leben",
    opys: "Інтернет: збираємо асоціації, слухаємо й повторюємо інтернет-слова з множиною (der Blog – die Blogs, das Forum – die Foren, die SMS – simsen, die Kommunikation – kommunizieren), розповідаємо, навіщо люди користуються інтернетом (Im Internet kann man Fahrpläne abrufen, Bilder mit KI generieren …), виводимо правило інфінітивних зворотів um … zu, statt … zu, ohne … zu (herunterzuladen) і пишемо три речення про себе й інтернет.",
    file: "klas-9/modul-c/lektion-5.html",
    nove: true,
    gram: ["infinitiv-um-zu", "trennbare-verben"],
    hook: "prognose",
    dz: "Internet-Interview: 1) Frag drei Personen aus verschiedenen Generationen (z. B. Eltern, Großeltern, Geschwister oder Freunde): „Wozu benutzt du das Internet? Was machst du im Internet am liebsten? Was machst du lieber ohne Internet?“ Notiere die Antworten in einer Tabelle: Name – Wozu? – Lieber ohne Internet. 2) Schreib zu jeder Person zwei Sätze mit Infinitivgruppen: einen mit „um … zu“ und einen mit „statt … zu“ oder „ohne … zu“, z. B. „Meine Oma benutzt das Internet, um mit uns zu chatten.“ oder „Statt E-Bücher zu lesen, kauft mein Vater lieber Bücher aus Papier.“ Achte auf trennbare Verben (herunterzuladen, abzurufen)! 3) Lern die Wörter aus Üb. 1 mit dem Plural (das Forum – die Foren …). Nächstes Mal vergleichen wir: Wozu benutzen junge und ältere Menschen das Internet?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 6,
    nazva: "Jugendliche und das Internet",
    opys: "Молодь та інтернет: доповнюємо речення словами um, statt чи ohne (… ohne sich anzumelden) і граємо в «Internetnutzer», слухаємо, навіщо Луїза, Ян та Анна користуються інтернетом (in Kontakt bleiben, Hilfe in Fachforen bekommen, Fremdsprachen lernen), читаємо текст про німецьку молодь онлайн за дослідженням JIM, підбираємо до нього заголовок і коментуємо цифри (über 90 Prozent, etwa zwei Drittel, nur noch 15 Prozent).",
    file: "klas-9/modul-c/lektion-6.html",
    nove: true,
    gram: ["infinitiv-um-zu", "zahlwoerter"],
    hook: "fakt",
    dz: "Unsere Mini-JIM-Studie: 1) Frag mindestens sechs Personen (Mitschüler, Freunde oder Familie): „Wie viele Stunden bist du täglich online?“, „Was machst du im Internet am meisten (soziale Netzwerke, Videos und Filme, Spiele, Lernen, Einkaufen)?“ und „Liest du noch gedruckte Zeitungen oder Bücher?“ 2) Mach eine kleine Infografik (A4) mit deinen Ergebnissen: Zahlen, Prozente oder Bruchzahlen und ein Diagramm oder Bilder. 3) Schreib 5–6 Sätze dazu wie in Üb. 4, z. B. „Fast die Hälfte der Befragten ist täglich mehr als drei Stunden online.“, „Etwa zwei Drittel …“, „Nur eine Person liest noch …“. 4) Schreib einen Satz mit „um … zu“ und einen mit „statt … zu“ oder „ohne … zu“ (z. B. „Die meisten benutzen das Internet, um Videos anzusehen.“). 5) Lern die Wörter aus der Stunde. Nächstes Mal vergleichen wir unsere Ergebnisse mit der JIM-Studie: Sind wir genauso viel online wie die Jugendlichen in Deutschland?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 10,
    nazva: "Wir treiben Sport",
    opys: "Ми займаємося спортом: читаємо репортаж шкільної газети про спортивне свято й розповідаємо про змагання в Perfekt (Man hat den Wettbewerb im Stadion durchgeführt. Unsere Klasse hat den ersten Platz belegt.), граємо в «Welche Sportart ist das?» (Das ist eine Kampfsportart. Das Wort beginnt mit K.), описуємо спортсменів і змагання на ігровому полі «Sport in Bildern» і даємо інтерв'ю шкільній газеті.",
    file: "klas-7/modul-d/lektion-10.html",
    nove: true,
    gram: ["perfekt-plusquamperfekt", "trennbare-verben", "wechselpraepositionen"],
    hook: "fakt",
    dz: "Ein Post für die Schulwebsite „Unser Sportwettbewerb“: 1) Denk an einen Sportwettbewerb an deiner Schule (z. B. ein Sportfest, ein Turnier oder einen Staffellauf). Hast du keinen erlebt, dann denk dir einen aus. 2) Mach ein Foto oder ein Bild dazu und schreib einen kurzen Titel. 3) Schreib einen Post (6–8 Sätze) im Perfekt wie der Bericht in Üb. 1. Beantworte die Fragen aus Üb. 4: In welcher Sportart hat eure Schule den Wettbewerb organisiert? Wann hat man den Wettbewerb durchgeführt? Wer hat am Wettbewerb teilgenommen? Welche Klassen hatten die besten Ergebnisse? Welche Resultate hatte eure Klasse? 4) Benutze mindestens vier Partizipien aus Üb. 1 (z. B. organisiert, durchgeführt, teilgenommen, angefeuert, gewonnen, belegt) und schreib am Ende zwei Hashtags (z. B. #Sportfest #WirTreibenSport). Nächstes Mal hängen wir die Posts an die Wand und stimmen ab: Welcher Wettbewerb war am spannendsten?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 11,
    nazva: "Sportliche Hobbys",
    opys: "Спортивні захоплення: читаємо оголошення про спортивні пропозиції (Skischule für Jung und Alt, Erlebnisschwimmbad mit Sprungbrett, Wanderurlaub in Bayern) і підбираємо їх до людей, слухаємо, про які пропозиції говорять, пояснюємо свій вибір з denn і weil (Ich finde es toll, … zu …, weil ich Lust habe, … zu …) і пишемо власне оголошення про спортивний гурток.",
    file: "klas-7/modul-d/lektion-11.html",
    nove: true,
    gram: ["kausalsaetze", "konjunktionen-position-null", "verben-dass-infinitiv"],
    hook: "prognose",
    dz: "Ein Flyer für unsere Kurs-Messe: 1) Mach aus deiner Anzeige aus Üb. 4 einen Flyer (A4): Titel, Bild oder Foto, eine Frage am Anfang (z. B. „Magst du Wasser?“), was man im Kurs macht, wo und wann, für wen (z. B. für Jung und Alt) und einen Kontakt. 2) Schreib außerdem einen SMS-Chat (6–8 Nachrichten) mit einer Freundin oder einem Freund: Ihr wählt zusammen ein Angebot aus Üb. 1 (Anzeige A, B, C oder D). Benutze „Ich finde es toll, … zu …“ oder „Ich habe Lust, … zu …“ und je einen Satz mit „denn“ und mit „weil“, z. B. „Ich möchte nach Saalfelden fahren, denn ich schwimme gern.“ – „Und ich möchte mit, weil ich Lust habe, vom Sprungbrett zu springen.“ 3) Lern die neuen Wörter aus der Stunde. Nächstes Mal machen wir eine Kurs-Messe: Ihr hängt eure Flyer auf, lest die Angebote der anderen und sagt, welchen Kurs ihr wählt und warum."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 12,
    nazva: "Тематична контрольна робота за Модуль D",
    opys: "Тематична контрольна робота за Модуль D «Спорт» (режим контрольної, бали рахуються автоматично): лексика (види спорту, змагання, Олімпійські ігри, спортсмени й спортсменки), місця в Dativ і welcher / welche / welches, ehemalig / dreimalig, weil / denn / dass і Lust haben, … zu …, Perfekt (звіт про спортивне свято), порядок слів, читання інтерв'ю з юною плавчинею зі шкільної газети й власний допис для «Sport-Ecke».",
    file: "klas-7/modul-d/lektion-12.html",
    nove: true,
    gram: ["deklination-nomen", "wechselpraepositionen", "fragen", "adjektivdeklination", "zahlwoerter", "kausalsaetze", "konjunktionen-position-null", "verben-dass-infinitiv", "trennbare-verben", "perfekt-plusquamperfekt", "satzstellung-hauptsatz", "komparation"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „weil: Das Verb steht am Ende – …, weil Sport gesund ist.“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. 2) Sport-Tabu: Mach vier Tabu-Karten zum Modul „Sport“. Oben steht ein Wort (z. B. das Schwimmbad, der Olympiasieger, der Staffellauf, die Goldmedaille), darunter drei verbotene Wörter (z. B. für „das Schwimmbad“: Wasser, schwimmen, Pool). Schreib zu jeder Karte eine Erklärung in 2–3 Sätzen – ohne die verbotenen Wörter! Benutze mindestens einmal „weil“, einmal einen Ort im Dativ (z. B. auf dem Sportplatz, in der Turnhalle) und einmal das Perfekt (z. B. „Bei den Olympischen Spielen hat er Gold gewonnen.“). Nächstes Mal spielen wir Tabu in Gruppen: Wer errät die meisten Wörter?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 13,
    nazva: "Mein Sportidol – ein Fanbrief",
    opys: "Фан-пошта: читаємо лист школярки до стрибунки у висоту Ярослави Магучіх (світовий рекорд 2,10 м, олімпійське золото в Парижі), описуємо риси кумира (fleißig, ehrgeizig, fair, bescheiden, nie aufgeben), будуємо речення з weil / dass / denn і Lust haben, … zu …, беремо інтерв'ю в юного тенісиста (Wann hast du … angefangen? Was war dein größter Erfolg?) і пишемо власний лист улюбленому спортсменові чи спортсменці.",
    file: "klas-7/modul-d/lektion-13.html",
    hook: "fehler",
    gram: ["kausalsaetze", "konjunktionen-position-null", "verben-dass-infinitiv", "fragen", "perfekt-plusquamperfekt"],
    dz: "Post von deinem Idol: Stell dir vor, dein Sportidol hat deinen Fanbrief aus Üb. 5 gelesen und schreibt dir zurück. Schreib die Antwort in der Ich-Form des Sportlers oder der Sportlerin (60–80 Wörter): 1) Bedanke dich für den Brief („Vielen Dank für deinen Brief!“). 2) Beantworte deine zwei Fragen und erzähl im Perfekt von zwei echten Erfolgen (such die Fakten im Internet), z. B. „Ich habe mit acht Jahren mit dem Training angefangen.“ 3) Gib dem Fan einen Tipp mit „Gib nie auf, …“ oder „Ich finde es wichtig, … zu …“. 4) Unterschreib mit einem „Autogramm“ und mal ein kleines Bild dazu. Lern auch die neuen Wörter. Nächstes Mal tauschen wir die Briefe: Wer bekommt die schönste Antwort?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 13,
    nazva: "Tipps für Leserinnen und Leser",
    opys: "Поради читачам: повторюємо модуль «Література» — дописуємо пропущені літери в назвах жанрів (der Krimi, die Komödie, das Märchen) і радимо кожному читачеві відповідний жанр (Lies einen Krimi!), розгадуємо бібліотечні загадки, описуємо книжки відносними реченнями (die Geschichten, deren Helden …; das Fantasy-Buch, dessen Hauptfigur …), граємо в «Literaturkenner» (Goethe, Wells, Defoe, Shakespeare, Verne, Dumas, Лесі Українка), читаємо короткий зміст «Тома Сойєра», коментуємо топ-5 улюблених книжок (Auf dem ersten Platz ist …, Am Ende unserer Liste landet …) і пишемо власну книжкову пораду.",
    file: "klas-8/modul-c/lektion-13.html",
    nove: true,
    gram: ["relativsaetze", "zahlwoerter"],
    hook: "fehler",
    dz: "Unsere Top 5 und ein Buchtipp-Lesezeichen: 1) Mach eine kleine Umfrage: Frag fünf Personen (Familie, Freundinnen und Freunde): „Was ist dein Lieblingsbuch? Wer hat es geschrieben? Welches Genre ist das?“ 2) Schreib die Antworten als Top-5-Liste in eine Tabelle (Platz – Titel, Autor/in – Genre) wie in Üb. 6. 3) Kommentiere die Ergebnisse in 4–5 Sätzen: „Auf dem ersten Platz ist …“, „Auf dem zweiten Platz ist … von …“, „Am Ende unserer Liste landet …“. Benutze mindestens zwei Relativsätze (z. B. „…, deren Autorin … ist“, „…, das die Brüder Grimm gesammelt haben“). 4) Wähle ein Buch aus deiner Liste und mach dazu ein Lesezeichen aus Papier: Auf die eine Seite schreibst du Titel und Autor/in und malst ein kleines Bild, auf die andere Seite eine kurze Inhaltsangabe im Präsens (3–4 Sätze) und am Ende: „Ich empfehle das Buch allen, die …“. 5) Lern die neuen Wörter. Nächstes Mal tauschen wir die Lesezeichen: Welches Buch möchtest du jetzt lesen?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 14,
    nazva: "Тематична контрольна робота за Модуль C",
    opys: "Тематична контрольна робота за Модуль C «Література» (режим контрольної, бали рахуються автоматично): лексика (бібліотека, літературні жанри, письменники й герої), множина іменників і Dativ Plural, субстантивовані прикметники й Genitiv імен, відносні речення (dessen, deren, denen), Präteritum (життєпис Лесі Українки), порядок слів (um … zu, dürfen, dass, wenn), читання блогу книголюбки з Лейпцига й лист-відповідь.",
    file: "klas-8/modul-c/lektion-14.html",
    nove: true,
    gram: ["deklination-nomen", "adjektive-als-nomen", "relativsaetze", "tempusformen", "starke-verben", "infinitiv-um-zu", "modalverben", "verben-dass-infinitiv", "konditionalsaetze", "komparation", "fragen"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „deren: die Frau, deren Bücher … – чиї? для die і множини“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. 2) Literatur-Memory: Mach acht Paare von Karten zum Modul „Literatur“. Auf eine Karte schreibst du einen Autor oder eine Autorin (z. B. Iwan Franko, Lessja Ukrajinka, Astrid Lindgren, die Brüder Grimm), auf die andere Karte einen Satz mit einem Relativsatz über sein oder ihr Werk – ohne den Namen (z. B. „Das ist der Dichter, dessen Gedichtsammlung „Kobsar“ heißt.“, „Das ist die Schriftstellerin, die „Pippi Langstrumpf“ geschrieben hat.“). Benutze mindestens einmal „dessen“ oder „deren“ und auf zwei Karten ein Verb im Präteritum (z. B. „…, der 1856 in Nahujewytschi geboren wurde.“). Nächstes Mal spielen wir Literatur-Memory in Gruppen: Wer findet die meisten Paare?"
  },
  {
    klas: "8",
    modul: "C",
    lektion: 15,
    nazva: "Heinrich Heine: „Die Loreley“",
    opys: "Генріх Гейне «Лорелея»: слухаємо пісню й розставляємо картини легенди по порядку, шукаємо Рейн, Рейнланд-Пфальц, Майнц і Дюссельдорф на карті, вставляємо пропущені слова у вірш і з'ясовуємо, що означають старовинні слова (sitzet, Melodei, Geschmeide, der Kahn), перевіряємо розуміння (richtig / falsch), переказуємо легенду в Präteritum (saß, sang, sah, verschlangen), читаємо біографію Гейне, беремо в нього «інтерв'ю» і пишемо, як нам пісня.",
    file: "klas-8/modul-c/lektion-15.html",
    nove: true,
    gram: ["starke-verben", "tempusformen", "relativsaetze"],
    hook: "prognose",
    dz: "Ein Plakat über die Loreley: 1) Lern die erste Strophe des Gedichts „Die Loreley“ auswendig. 2) Recherchiere zum Loreley-Felsen: Wo liegt er? Wie hoch ist er? Warum war diese Stelle am Rhein für Schiffer gefährlich? 3) Finde ein anderes Gedicht, ein Lied oder eine Geschichte über die Loreley (z. B. „Zu Bacharach am Rheine“ von Clemens Brentano oder „Der Handstand auf der Loreley“ von Erich Kästner). Schreib dazu: Titel, Autor/in, Jahr und 2–3 Sätze zum Inhalt im Präsens. 4) Mach ein Plakat oder 4–5 Folien für eine kurze Präsentation (1–2 Minuten): ein Bild vom Felsen, Infos zum Felsen, das Werk, das du gefunden hast, und deine Lieblingszeile aus Heines Gedicht. Benutze mindestens zwei Verben im Präteritum und einen Relativsatz (z. B. „Die Loreley ist eine Frau, die …“). 5) Lern die neuen Wörter. Nächstes Mal präsentieren wir die Plakate und sagen die erste Strophe auswendig auf: Wessen Plakat gefällt der Klasse am besten?"
  },
  {
    klas: "9",
    modul: "C",
    lektion: 7,
    nazva: "Die Rolle des Internets in unserem Leben",
    opys: "Роль інтернету в нашому житті: з'ясовуємо, навіщо відвідують різні сайти (Onlineshops besucht man, um online einzukaufen), визначаємо рід за останньою частиною слова (der Onlineshop, das Nachrichtenportal), підбираємо сайт до ситуації й розповідаємо про людей з um … zu, statt … zu, ohne … zu, опитуємо одне одного (Besuchst du Internetforen? – Ja, aber selten.) з kein / nicht і пишемо, навіщо і як часто ми самі користуємося інтернетом.",
    file: "klas-9/modul-c/lektion-7.html",
    nove: true,
    gram: ["infinitiv-um-zu", "adverbien"],
    hook: "undu",
    dz: "Mein Website-Tipp für die Klasse: 1) Wähle eine Website (oder App), die du oft besuchst und die auch für deine Mitschüler nützlich sein kann – zum Beispiel einen Onlinekurs, ein Nachrichtenportal, einen Reiseblog oder eine Informationssite. 2) Mach eine Karte (A5) mit einem Steckbrief: Name der Website, Art der Website (wie in Üb. 1), Wozu besucht man sie?, Wie oft besuchst du sie?, Was gefällt dir dort besonders? 3) Schreib dazu 5–6 Sätze. Benutze „Man besucht diese Website, um … zu …“, einen Satz mit „statt … zu“ oder „ohne … zu“ und Wörter wie „meistens, oft, manchmal, selten“. 4) Bonus: Denk an die Personen aus Üb. 2. Welche ukrainische Website oder App würdest du Frau Schuhmann, Jan oder Katja empfehlen? Schreib einen Satz. 5) Lern die Wörter aus der Stunde. Nächstes Mal machen wir eine Wandzeitung „Unsere Website-Tipps“ und wählen gemeinsam die nützlichste Website."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 8,
    nazva: "Sicher im Internet",
    opys: "Безпека в інтернеті: читаємо текст «Es ist wichtig zu wissen» про небезпеки в мережі (Datendiebstahl, Cybermobbing, Kontaktversuche von Fremden) і визначаємо, що правда, а що ні, перетворюємо поради на наказовий спосіб (Gib dein Passwort niemandem! Lade keine privaten Fotos hoch!), пояснюємо їх із damit, розрізняємо безпечну й ризиковану поведінку онлайн і пишемо, які поради вважаємо найважливішими.",
    file: "klas-9/modul-c/lektion-8.html",
    nove: true,
    gram: ["imperativ", "finalsaetze"],
    hook: "fehler",
    dz: "Ein Sicherheits-Plakat für die 5. Klasse: 1) Sammle mit deiner Familie weitere Tipps für eine sichere Internetnutzung – mindestens drei Tipps, die nicht im Text aus Üb. 2 stehen (z. B. zu Fotos, Onlinespielen oder Nachrichten von Fremden). 2) Mach ein Plakat (A4) „Sicher im Netz – 7 Tipps“: Schreib sieben Tipps im Imperativ (du-Form), zwei davon mit „damit“ (z. B. „Lade keine privaten Fotos hoch, damit …“). 3) Mal zu jedem Tipp ein kleines Symbol. 4) Markiere den Tipp, den du am wichtigsten findest, und schreib darunter einen Satz: „Ich finde diesen Tipp am wichtigsten, weil …“. 5) Lern die neuen Wörter. Nächstes Mal hängen wir die Plakate auf und wählen gemeinsam die sieben besten Tipps für unsere Klasse."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 9,
    nazva: "Traditionelle und neue Medien",
    opys: "Традиційні й новітні ЗМІ (повторення): сортуємо телепередачі й онлайн-активності, слухаємо, що найбільше дивляться Beate Vogt, Michael і Thomas Uhrmann (Krimis, Actionfilme, Nachrichten), розповідаємо з um … zu, statt … zu, ohne … zu, навіщо нам смартфон та інтернет, розгадуємо загадку про месенджер (mit dessen Hilfe …), пишемо власну й граємо в «Was ist das?».",
    file: "klas-9/modul-c/lektion-9.html",
    nove: true,
    gram: ["infinitiv-um-zu", "relativsaetze"],
    hook: "prognose",
    dz: "Medien-Interview in der Familie: 1) Frag eine ältere Person aus deiner Familie (Oma, Opa, Mutter, Vater …): Wie viel sieht sie fern? Was sieht sie am meisten? Welche Medien benutzt sie noch – Zeitung, Radio, Internet? Wozu benutzt sie das Smartphone? 2) Schreib ihre Antworten als kurzen Text wie in Üb. 2 – in der Ich-Form (6–8 Sätze), z. B.: „Hallo, ich bin …, ich bin … Jahre alt. Am liebsten sehe ich …“. Benutze mindestens einen Satz mit „um … zu“ und einen mit „ohne … zu“ oder „statt … zu“. 3) Schreib darunter 2–3 Sätze über dich: Was ist bei euch gleich, was ist anders? 4) Lern die neuen Wörter. Nächstes Mal lesen wir die Interviews vor, und die Klasse rät: Wer spricht da – Oma, Opa, Mutter oder Vater?"
  },
  {
    klas: "7",
    modul: "D",
    lektion: 14,
    nazva: "Перевірна робота. Аудіювання",
    opys: "Підсумкова перевірна робота за І семестр з аудіювання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти — по одному з кожного модуля. Слухаємо, хто що робить удома перед бабусиним днем народження, що Макс купує для дерунів у продуктовому магазині, шкільні оголошення про шаховий турнір, Theater-AG, Klassenfahrt і костюмоване свято, а також інтерв'ю молодіжного радіо з юним фехтувальником.",
    file: "klas-7/modul-d/lektion-14.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Sprechen“."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 15,
    nazva: "Перевірна робота. Говоріння",
    opys: "Підсумкова перевірна робота за І семестр з говоріння: розминка вимови з розпізнаванням мови, учень витягує одну з восьми карток (Ich helfe zu Hause, Ein Familienfest, Mein Lieblingsgericht, Wir machen ein Picknick, Meine AG, Ein Schulfest oder eine Klassenfahrt, Sport in meinem Leben, Mein Sportidol), 3 хвилини готується з ключовими словами й розповідає монолог (1,5–2 хв) + відповідає на два запитання. Оцінює вчитель за 4 критеріями × 3 бали; для відповіді вдома — запис голосу на сторінці й аудіофайл для Classroom.",
    file: "klas-7/modul-d/lektion-15.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Lesen“."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 16,
    nazva: "Перевірна робота. Читання",
    opys: "Підсумкова перевірна робота за І семестр з читання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти — по одному з кожного модуля. Лист Лени про підготовку до Різдва в родині (Richtig/Falsch), блог Бена про перші млинці з яблуками (порядок кроків), оголошення на шкільній дошці Schwarzes Brett (хто що шукає) і дописи на форумі про зимовий спорт (хто це?).",
    file: "klas-7/modul-d/lektion-16.html",
    dz: "Keine Hausaufgabe – als Nächstes schreiben wir die Kontrollarbeit „Schreiben“."
  },
  {
    klas: "7",
    modul: "D",
    lektion: 17,
    nazva: "Перевірна робота. Письмо",
    opys: "Підсумкова перевірна робота за І семестр з письма: учень витягує одну з восьми карток (по дві на модуль: свята в родині, допомога вдома, улюблена страва, покупки, моя школа, шкільна поїздка, спорт у моєму житті, спортивний кумир) і пише відповідь-e-mail німецькому другові (70–90 слів) з лічильником слів і чеклістом. Оцінює вчитель за 4 критеріями × 3 бали; текст і картка — у звіті-PDF для Classroom.",
    file: "klas-7/modul-d/lektion-17.html",
    dz: "Keine Hausaufgabe – nächstes Mal besprechen wir die Kontrollarbeiten und wiederholen, was wir im Halbjahr gelernt haben."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 16,
    nazva: "Escape-Room: Eingeschlossen in der Schulbibliothek",
    opys: "Квест замість проєкту «Шкільна бібліотека»: клас зачинило в бібліотеці — читаємо записку з правилами видачі книжок (der Leseausweis, die Leihfrist, verlängern, zurückgeben, die Gebühr), розставляємо книжки на полиці за анотаціями (Krimi, Fantasy, Sachbuch), вставляємо відносні займенники в лист бібліотечного привида (der, den, dessen, mit dem) і телефонуємо завгоспу з um … zu та відносним реченням; у Zusatz — кросворд модуля.",
    file: "klas-8/modul-c/lektion-16.html",
    nove: true,
    gram: ["relativsaetze", "infinitiv-um-zu", "modalverben"],
    hook: "undu",
    dz: "Ein Flyer für unsere Schulbibliothek: Gestalte (auf Papier oder digital) einen Flyer „Komm in unsere Schulbibliothek!“ für die Schülerinnen und Schüler der 5. Klassen. 1) Schreib die Öffnungszeiten und sag, was man dort ausleihen kann. 2) Erkläre die Ausleihe wie auf dem Zettel in Üb. 1: Leseausweis, Leihfrist, verlängern, zurückgeben (mindestens drei dieser Wörter). 3) Schreib drei Regeln mit „man darf“ / „man darf nicht“. 4) „Buch des Monats“: Stell ein Buch vor – Titel, Autor/in, Gattung und ein kurzer Klappentext (2–3 Sätze) mit mindestens einem Relativsatz (z. B. „Das ist ein Krimi über ein Mädchen, das …“). 5) Erfinde einen Slogan für die Bibliothek. 6) Lern die neuen Wörter."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 17,
    nazva: "Перевірна робота. Аудіювання",
    opys: "Підсумкова перевірна робота за І семестр з аудіювання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти з модулів A–C. Опитування на молодіжному радіо про здоровий спосіб життя (хто що каже), телефонна розмова Яни й Лукаса про плани на суботу, пояснення бібліотекарки про правила міської бібліотеки та інтерв'ю з Дарією про книжку «Momo» й читання.",
    file: "klas-8/modul-c/lektion-17.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Sprechen“."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 18,
    nazva: "Перевірна робота. Говоріння",
    opys: "Підсумкова перевірна робота за І семестр з говоріння: розминка вимови з розпізнаванням мови, учень витягує одну з восьми карток (Mein Lebensstil, Extremsport – ja oder nein?, Mein bester Freund, Meine Hobbys und Interessen, Meine Bibliothek, Mein Lieblingsbuch, Mein Lieblingsheld, Ein ukrainischer Schriftsteller), 3 хвилини готується з ключовими словами й розповідає монолог (2–3 хв, 10–12 речень) + відповідає на два запитання. Оцінює вчитель за 4 критеріями × 3 бали; для відповіді вдома — запис голосу й аудіофайл для Classroom.",
    file: "klas-8/modul-c/lektion-18.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Lesen“."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 19,
    nazva: "Перевірна робота. Читання",
    opys: "Підсумкова перевірна робота за І семестр з читання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти з модулів A–C. Блог Фелікса про тиждень без телефона (Richtig/Falsch), оголошення «Brieffreunde gesucht» (хто кому підходить, одне зайве), правила шкільної бібліотеки (ситуативні запитання) і відгук на детектив «Das Rätsel der alten Mühle» у шкільній газеті.",
    file: "klas-8/modul-c/lektion-19.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Schreiben“."
  },
  {
    klas: "8",
    modul: "C",
    lektion: 20,
    nazva: "Перевірна робота. Письмо",
    opys: "Підсумкова перевірна робота за І семестр з письма: учень витягує одну з восьми карток (поради про здоровий спосіб життя, допис на форумі про екстремальний спорт, відповідь на оголошення «Brieffreundin gesucht», як знайти друзів, моя бібліотека, книжка місяця для шкільної газети, улюблений герой, українська книжка для німецької подруги) і пише текст на 90–110 слів з лічильником слів і чеклістом. Оцінює вчитель за 4 критеріями × 3 бали; текст і картка — у звіті-PDF для Classroom.",
    file: "klas-8/modul-c/lektion-20.html",
    dz: "Keine Hausaufgabe – nächstes Mal besprechen wir die Kontrollarbeiten und wiederholen, was wir im Halbjahr gelernt haben."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 10,
    nazva: "Тематична контрольна робота за Модуль C",
    opys: "Тематична контрольна робота за модуль C «Засоби масової інформації» (режим контрольної, бали рахуються автоматично): лексика (радіо й телебачення, інтернет, безпека в мережі), рід складних іменників, іменники від дієслів і множина (das Nachrichtenportal, die Sendung, die Foren), Präteritum (хронологія радіо й телебачення), um … zu, statt … zu, ohne … zu і damit, наказовий спосіб і порядок слів, читання опитування про медіа в класі 9b зі шкільної газети й лист-відповідь Мії.",
    file: "klas-9/modul-c/lektion-10.html",
    nove: true,
    gram: ["deklination-nomen", "tempusformen", "starke-verben", "trennbare-verben", "infinitiv-um-zu", "finalsaetze", "imperativ", "relativsaetze", "zahlwoerter"],
    dz: "1) Fehleranalyse: Schau dir deinen Bericht zur Kontrollarbeit an. Wähle drei Aufgaben aus verschiedenen Übungen, bei denen du einen Fehler gemacht hast oder unsicher warst, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „damit: anderes Subjekt, Verb am Ende – …, damit niemand dein Konto öffnen kann.“). Hattest du keine Fehler? Dann wähle die drei Aufgaben, die für dich am schwierigsten waren. 2) Unser Medien-Quiz: Schreib vier Quizfragen zum Modul „Massenmedien“ auf Karten, jede mit drei Antworten (eine ist richtig): eine Frage zur Geschichte von Radio oder Fernsehen im Präteritum (z. B. „Wann eröffnete man in Deutschland das Farbfernsehen?“), eine zu Fernsehsendungen, eine zum Internet mit „um … zu“ (z. B. „Wozu besucht man ein Nachrichtenportal?“) und eine zur Sicherheit im Netz mit einem Tipp im Imperativ. Schreib die richtige Antwort klein auf die Rückseite. Nächstes Mal spielen wir das Medien-Quiz in zwei Teams."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 11,
    nazva: "Перевірна робота. Аудіювання",
    opys: "Підсумкова перевірна робота за І семестр з аудіювання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти з модулів A–C. Репортаж про родину, де під одним дахом живуть три покоління (хто що каже), розмова Мії та Йонаса про одяг із секонд-хенду для вечірки, анонс вечірньої телепрограми та радіоінтерв'ю про безпеку в інтернеті. Перевірка ДЗ — розбір помилок і розминка з Medien-Quiz (повна гра — на підсумковому уроці).",
    file: "klas-9/modul-c/lektion-11.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Sprechen“."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 12,
    nazva: "Перевірна робота. Говоріння",
    opys: "Підсумкова перевірна робота за І семестр з говоріння: розминка вимови з розпізнаванням мови, учень витягує одну з восьми карток (Beziehungen in meiner Familie, Wahre Freundschaft, Mode und ich, Jugendkulturen und Subkulturen, Jugendorganisationen und Freizeit, Meine Lieblingssendung, Das Internet in meinem Leben, Traditionelle und neue Medien), 3 хвилини готується з ключовими словами й розповідає монолог (2–3 хв, 12–15 речень, з аргументами) + відповідає на два запитання. Оцінює вчитель за 4 критеріями × 3 бали; для відповіді вдома — запис голосу й аудіофайл для Classroom.",
    file: "klas-9/modul-c/lektion-12.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Lesen“."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 13,
    nazva: "Перевірна робота. Читання",
    opys: "Підсумкова перевірна робота за І семестр з читання (режим контрольної, бали за 12-бальною шкалою рахуються автоматично): чотири тексти з модулів A–C. Лист Катерини в рубрику порад про суворих батьків і відповідь психологині (Richtig/Falsch), портрети скейтера, косплеєрки й пластуна (хто це?), телепрограма (кому яка передача, одна зайва) і стаття зі шкільної газети про те, як розпізнати фейкові новини.",
    file: "klas-9/modul-c/lektion-13.html",
    dz: "Keine Hausaufgabe – nächstes Mal schreiben wir die Kontrollarbeit „Schreiben“."
  },
  {
    klas: "9",
    modul: "C",
    lektion: 14,
    nazva: "Перевірна робота. Письмо",
    opys: "Підсумкова перевірна робота за І семестр з письма: учень витягує одну з восьми карток (порада другові про сварки з батьками, допис «Яким має бути справжній друг?», допис про шкільну форму, e-mail про власний стиль і секонд-хенд, стаття про молодіжну організацію, допис «Чи можна жити без інтернету?», e-mail про телебачення й стримінг, стаття «Sicher im Netz» для п'ятикласників) і пише текст на 100–120 слів з лічильником слів і чеклістом. Оцінює вчитель за 4 критеріями × 3 бали; текст і картка — у звіті-PDF для Classroom.",
    file: "klas-9/modul-c/lektion-14.html",
    dz: "Keine Hausaufgabe – nächstes Mal besprechen wir die Kontrollarbeiten, wiederholen, was wir im Halbjahr gelernt haben, und spielen unser Medien-Quiz in zwei Teams. Bring deine Quiz-Karten mit!"
  },
  {
    klas: "7", modul: "D", lektion: 18,
    nazva: "Підсумковий урок. Аналіз контрольних робіт",
    opys: "Підсумковий урок І семестру: розбираємо типові помилки з перевірних робіт (Lieber / Liebe, haben чи sein, Dativ після Wo?, zu + Infinitiv, Modalverb + Infinitiv, welcher), повторюємо порядок слів із weil / dass / denn і в Perfekt, сортуємо дієслова на haben і sein, обираємо артикль після Wo? / Wohin? і пишемо власний підсумок півріччя. Додатково — кросворд зі словами чотирьох модулів.",
    file: "klas-7/modul-d/lektion-18.html",
    hook: "undu",
    gram: ["satzstellung-hauptsatz", "kausalsaetze", "konjunktionen-position-null", "verben-dass-infinitiv", "perfekt-plusquamperfekt", "wechselpraepositionen"],
    dz: "1) Meine Top-3-Fehler: Wähle drei Sätze aus Üb. 1–4, die für dich schwierig waren, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „weil: Das Verb steht am Ende.“). 2) Weihnachten bei uns: Wie feiert deine Familie Weihnachten? Schreib 4–5 Sätze: Wann feiert ihr? Was esst ihr? Wer bringt die Geschenke? Was macht ihr zusammen? Benutze einmal „weil“ und einmal das Perfekt (z. B. „Letztes Jahr haben wir …“). Nächstes Mal sprechen wir über Weihnachten in Deutschland, Österreich und der Schweiz."
  },
  {
    klas: "7", modul: "D", lektion: 19,
    nazva: "Weihnachten in Deutschland",
    opys: "Різдвяна подорож країнами DACH, зупинка перша — Німеччина: слова про Advent (Adventskranz, Adventskalender, Weihnachtsmarkt, Lebkuchen, Heiligabend), текст про німецькі різдвяні звичаї (richtig / falsch), повідомлення Лени про чобітки для Миколая і прийменники часу am / im / um. Додатково — бліц на різдвяні слова.",
    file: "klas-7/modul-d/lektion-19.html",
    hook: "prognose",
    gram: ["wechselpraepositionen"],
    dz: "1) Mein Adventskalender: Mal einen kleinen Adventskalender mit sechs Türchen. Schreib hinter jedes Türchen eine Idee für den Advent – einen Satz mit Zeitangabe, z. B. „Am Samstag backe ich mit Oma Plätzchen.“ oder „Am Abend zünden wir eine Kerze an.“ 2) Lern die neuen Wörter. Nächstes Mal reisen wir nach Österreich!"
  },
  {
    klas: "7", modul: "D", lektion: 20,
    nazva: "Weihnachten in Österreich",
    opys: "Різдвяна подорож країнами DACH, зупинка друга — Австрія: текст із чотирьох абзаців (ярмарок перед віденською ратушею, Миколай і Крампус, пісня «Stille Nacht», пошта в Christkindl) із заголовками й запитаннями, сортування «Nikolaus oder Krampus?» і список бажань з Ich wünsche mir einen / eine / ein … Додатково — різдвяне Memory.",
    file: "klas-7/modul-d/lektion-20.html",
    hook: "fakt",
    gram: ["artikel-gebrauch", "deklination-nomen", "satzstellung-hauptsatz"],
    dz: "1) Mein Wunschzettel: Schreib einen kurzen Brief ans Christkind (40–50 Wörter). Beginne mit „Liebes Christkind,“. Schreib drei Wünsche mit „Ich wünsche mir einen / eine / ein …“ und einen Wunsch für eine andere Person („Für meine Oma wünsche ich mir …“). Erkläre einen Wunsch mit „weil“. Mal eine Briefmarke und einen Stempel dazu. 2) Lern die neuen Wörter. Nächstes Mal reisen wir in die Schweiz!"
  },
  {
    klas: "7", modul: "D", lektion: 21,
    nazva: "Weihnachten in der Schweiz – und bei uns",
    opys: "Різдвяна подорож країнами DACH, зупинка третя — Швейцарія: текст про Samichlaus і Schmutzli, Grittibänz, Klausjagen та чотири мови країни, сортування звичаїв «Deutschland, Österreich oder die Schweiz?», текст про Різдво в Україні (Миколай, Святвечір, дванадцять страв, колядки) і лист швейцарській подрузі. Додатково — різдвяний кросворд.",
    file: "klas-7/modul-d/lektion-21.html",
    hook: "fehler",
    gram: ["wechselpraepositionen", "perfekt-plusquamperfekt", "kausalsaetze"],
    dz: "Schöne Ferien! Es gibt keine Pflicht-Hausaufgabe. Wenn du Lust hast: Schreib eine Weihnachtskarte auf Deutsch – für deine Familie, einen Freund oder eine Freundin. Beginne mit „Liebe … / Lieber …“, schreib „Frohe Weihnachten und ein gutes neues Jahr!“ und zwei Wünsche mit „Ich wünsche dir …“ (z. B. „Ich wünsche dir viel Glück und schöne Ferien.“). Bring die Karte im Januar mit!"
  },
  {
    klas: "8", modul: "C", lektion: 21,
    nazva: "Підсумковий урок. Аналіз контрольних робіт",
    opys: "Підсумковий урок І семестру: розбираємо типові помилки з перевірних робіт (sich interessieren für, відносний займенник, um … zu з відокремлюваним префіксом, haben чи sein, als після Komparativ, закінчення прикметника), обираємо відносні займенники (der, die, das, den, dem), будуємо речення з um … zu, dass, weil і непрямим запитанням, повторюємо Präteritum сильних дієслів і пишемо власний підсумок півріччя. Додатково — кросворд зі словами трьох модулів.",
    file: "klas-8/modul-c/lektion-21.html",
    hook: "prognose",
    gram: ["relativsaetze", "infinitiv-um-zu", "indirekte-fragesaetze", "verben-dass-infinitiv", "starke-verben", "verben-praepositionalobjekt"],
    dz: "1) Meine Top-3-Fehler: Wähle drei Sätze aus Üb. 1–4, die für dich schwierig waren, und schreib sie richtig ins Heft – jeweils mit einer kurzen Regel auf Ukrainisch (z. B. „um … zu: zu steht zwischen Präfix und Verb – auszuleihen.“). 2) Wie war Weihnachten? Schreib 6–7 Sätze im Perfekt: Wo und mit wem hast du gefeiert? Was habt ihr gegessen? Was hast du geschenkt oder bekommen? Benutze mindestens einen Relativsatz (z. B. „Kutja ist ein Gericht, das …“). Nächstes Mal reisen wir durch die DACH-Region: Wie feiert man Weihnachten in Deutschland, Österreich und der Schweiz?"
  },
  {
    klas: "8", modul: "C", lektion: 22,
    nazva: "Weihnachten in der DACH-Region",
    opys: "Різдвяна подорож Німеччиною, Австрією та Швейцарією: три короткі тексти (Advent і Christkindlesmarkt, Крампус і «Stille Nacht», Samichlaus, Grittibänz і Klausjagen) з визначенням країни й запитаннями, пояснення звичаїв відносними реченнями (der, die, das, den, dem), текст про Різдво в Україні й допис у блог школи-партнера. Додатково — різдвяний кросворд.",
    file: "klas-8/modul-c/lektion-22.html",
    hook: "fakt",
    gram: ["relativsaetze", "perfekt-plusquamperfekt"],
    dz: "Schöne Ferien und einen guten Rutsch ins neue Jahr! Es gibt keine Pflicht-Hausaufgabe. Wenn du Lust hast: Schreib fünf gute Vorsätze für das neue Jahr – mit „Ich nehme mir vor, … zu …“ oder „Im neuen Jahr möchte ich …“ (z. B. „Ich nehme mir vor, jeden Monat ein Buch zu lesen.“). Bring deine Liste im Januar mit: Wir vergleichen, wer welchen Vorsatz geschafft hat!"
  },
  {
    klas: "9", modul: "C", lektion: 15,
    nazva: "Підсумковий урок",
    opys: "Підсумковий урок І семестру: розбираємо типові помилки з перевірних робіт (um … zu з відокремлюваним префіксом, sich interessieren für, відносний займенник в Akkusativ, mit + Dativ, zu + Infinitiv, genauso … wie), обираємо між um … zu, statt … zu, ohne … zu і damit, будуємо речення з wenn, dass і відносним реченням, граємо в Medien-Quiz двома командами й пишемо власний підсумок півріччя. Додатково — різдвяний кросворд.",
    file: "klas-9/modul-c/lektion-15.html",
    hook: "fakt",
    gram: ["infinitiv-um-zu", "finalsaetze", "konditionalsaetze", "verben-dass-infinitiv", "relativsaetze", "verben-praepositionalobjekt"],
    dz: "Schöne Ferien und frohe Weihnachten! Es gibt keine Pflicht-Hausaufgabe. Wenn du Lust hast: Mach das Experiment „Ein Tag ohne Internet“ und schreib 6–8 Sätze darüber. Was hast du gemacht, statt online zu sein? Was war schwer, was war schön? Benutze mindestens einen Satz mit „statt … zu“ und einen mit „ohne … zu“ (z. B. „Statt Videos anzuschauen, habe ich mit meiner Oma Karten gespielt.“). Bring deinen Text im Januar mit!"
  }
];
