/* =================================================================
   pidruchnyky-data.js — розділ «Підручники»: УСІ книжки та їхній зміст.
   Окремий від «Моїх класів» (lessons-data.js / glossary-data.js — їх
   цей розділ не чіпає). Правила — README («Підручники») і BOOK-BRIEF.md.

   ОДИН ЗАПИС = ОДИН ПІДРУЧНИК (одне видання). Поля книжки:
     id          — латиницею, стає адресою: pidruchnyky/<id>/…
                   ПІСЛЯ ПУБЛІКАЦІЇ НЕ ПЕРЕЙМЕНОВУВАТИ (зламаються посилання
                   і пошук Google).
     nazva       — назва ТОЧНО як на титулі (її шукають у Google).
     nazvaKorotko— коротко для крихт, бейджа і списку («Сотникова, 5 клас»).
     pidnazva    — (необов'язково) уточнення видання: рік навчання тощо.
     klas        — «5 клас» | null (для курсів для дорослих — рівень).
     riven       — (необов'язково) рівень за CEFR: "A1.1", "B1"…
     avtory, vydavnytstvo, rik, isbn — як на титулі.
     aliasy      — інші назви, за якими книжку шукають (для пошуку на сайті).
     rivni       — як книжка САМА називає свої рівні: ["Lektion", "Modul"].
     audio       — (необов'язково) офіційна сторінка видавця, де СПРАВДІ
                   лежать аудіозаписи до книжки: {nazva, url}. ЛИШЕ сайт
                   видавця. Інтерактивні додатки, «онлайн-підтримка» без
                   аудіо, неповні добірки — НЕ ставити (див. CHANGELOG).
     opys        — (необов'язково) опис хаба для Google; без нього робот
                   складе опис сам з полів вище.
     rozdily     — зміст книжки, дерево будь-якої глибини (нижче).

   РОЗДІЛ (вузол дерева):
     id          — унікальний у межах книжки, латиницею; стає назвою
                   файлу pidruchnyky/<id книжки>/<id розділу>.html.
                   ПІСЛЯ ПУБЛІКАЦІЇ НЕ ПЕРЕЙМЕНОВУВАТИ.
     label       — позначка з книжки: "1", "A" (може бути "").
     nazva       — назва з книжки (мовою книжки).
     storinky    — сторінки у виданні: "6–10".
     dity        — підрозділи (масив таких самих вузлів), якщо є.
     typ         — є лише в тих розділів, що отримують СТОРІНКУ на сайті:
                   "vpravy"       Wörter → Üb. → Fertig!
                   "chytannya"    Wörter → Text (власний) → Üb. → Fertig!
                   "gramatyka"    Üb. → Fertig! + посилання на тему «Граматики»
                   "povtorennya"  Wörter усіх сусідніх розділів → Üb. → Fertig!
                   "bez-storinky" сторінки немає, у змісті — сірим
     opublikovano— порядковий номер публікації (1, 2, 3…), як у граматиці.
                   Без нього розділ показується як «готується». Найбільший
                   номер у книжці = мітка «нове».
     gram        — (необов'язково) id тем з grammar-data.js.
     audio       — (необов'язково) {url, treky}: сторінка видавця з аудіо
                   саме до цього розділу і номери треків. Лише якщо там
                   справді аудіо цього розділу.
     opys        — (необов'язково) власний опис для Google.

   Новий підручник — новий запис у КІНЕЦЬ масиву. Записи книжок і розділів
   редагуються вставками (opublikovano, audio…), тому перед правкою —
   свіжа копія з GitHub (урок інциденту з Уроком 18, CHANGELOG).
   ================================================================= */

const PIDRUCHNYKY = [
  {
    id: "sotnykova-5-klas-5-rik",
    nazva: "Німецька мова (5-й рік навчання)",
    nazvaDe: "Deutsch (5. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 5 клас",
    pidnazva: "підручник для 5 класу (з аудіосупроводом), 5-й рік навчання",
    klas: "5 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2022,
    isbn: null,
    aliasy: ["Сотникова 5 клас", "Сотникова Гоголєва 5 клас", "німецька мова 5 клас Сотникова", "Deutsch 5 Sotnykova"],
    rivni: ["Lektion", "Modul"],
    audio: null, // у «Ранку» за QR-кодами — інтерактивний додаток лише до перших Lektion, без окремих аудіо
    rozdily: [
      { id: "l1", label: "1", nazva: "Leute, die ich mag", storinky: "5–26", dity: [
        { id: "l1-a", label: "A", nazva: "Meine Familie", storinky: "6–10", typ: "vpravy", gram: ["possessivartikel"], opublikovano: 1 },
        { id: "l1-b", label: "B", nazva: "Berufe", storinky: "11–15", typ: "vpravy", gram: ["wechselpraepositionen"], opublikovano: 2 },
        { id: "l1-c", label: "C", nazva: "Beste Freunde", storinky: "16–21", typ: "vpravy", gram: ["deklination-nomen", "n-deklination"], opublikovano: 3 },
        { id: "l1-d", label: "D", nazva: "Wiederholung", storinky: "22–23", typ: "povtorennya", gram: ["possessivartikel", "deklination-nomen"], opublikovano: 4 },
        { id: "l1-e", label: "E", nazva: "Geschichtenzeit", storinky: "24", typ: "chytannya", opublikovano: 5 },
        { id: "l1-f", label: "F", nazva: "Projektarbeit", storinky: "25", typ: "bez-storinky" },
        { id: "l1-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "26", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Lerne was, so kannst du was", storinky: "27–48", dity: [
        { id: "l2-a", label: "A", nazva: "Stundenplan", storinky: "28–33", typ: "vpravy", gram: ["modalverben", "zahlwoerter"], opublikovano: 6 },
        { id: "l2-b", label: "B", nazva: "In der Deutschstunde", storinky: "34–38", typ: "vpravy", gram: ["imperativ"], opublikovano: 7 },
        { id: "l2-c", label: "C", nazva: "Mein Tagesablauf", storinky: "39–43", typ: "vpravy", gram: ["reflexive-verben"], opublikovano: 8 },
        { id: "l2-d", label: "D", nazva: "Wiederholung", storinky: "44–45", typ: "povtorennya", gram: ["modalverben", "imperativ", "reflexive-verben"], opublikovano: 9 },
        { id: "l2-e", label: "E", nazva: "Geschichtenzeit", storinky: "46", typ: "chytannya", opublikovano: 10 },
        { id: "l2-f", label: "F", nazva: "Projektarbeit", storinky: "47", typ: "bez-storinky" },
        { id: "l2-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "48", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "Ach, du tolle Freizeit!", storinky: "49–66", dity: [
        { id: "l3-a", label: "A", nazva: "Interessen und Hobbys", storinky: "50–53", typ: "vpravy", gram: ["trennbare-verben", "untrennbare-verben"], opublikovano: 11 },
        { id: "l3-b", label: "B", nazva: "Am Wochenende", storinky: "54–57", typ: "vpravy", gram: ["perfekt-plusquamperfekt"], opublikovano: 12 },
        { id: "l3-c", label: "C", nazva: "In den Ferien", storinky: "58–61", typ: "vpravy", gram: ["perfekt-plusquamperfekt", "starke-verben"], opublikovano: 13 },
        { id: "l3-d", label: "D", nazva: "Wiederholung", storinky: "62–63", typ: "povtorennya", gram: ["trennbare-verben", "perfekt-plusquamperfekt", "starke-verben"], opublikovano: 14 },
        { id: "l3-e", label: "E", nazva: "Geschichtenzeit", storinky: "64", typ: "chytannya", opublikovano: 15 },
        { id: "l3-f", label: "F", nazva: "Projektarbeit", storinky: "65", typ: "bez-storinky" },
        { id: "l3-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "66", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Feiern bringt Freude", storinky: "67–82", dity: [
        { id: "l4-a", label: "A", nazva: "Lieblingsfeste", storinky: "68–72", typ: "vpravy", gram: ["zahlwoerter", "konjunktionen-position-null"], opublikovano: 16 },
        { id: "l4-b", label: "B", nazva: "Weihnachten und Silvester", storinky: "73–77", typ: "vpravy", gram: ["praep-dativ"], opublikovano: 17 },
        { id: "l4-c", label: "C", nazva: "Wiederholung", storinky: "78–79", typ: "povtorennya", gram: ["zahlwoerter", "konjunktionen-position-null", "praep-dativ"], opublikovano: 18 },
        { id: "l4-d", label: "D", nazva: "Geschichtenzeit", storinky: "80", typ: "chytannya", opublikovano: 19 },
        { id: "l4-e", label: "E", nazva: "Projektarbeit", storinky: "81", typ: "bez-storinky" },
        { id: "l4-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "82", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Kleider machen Leute", storinky: "83–96", dity: [
        { id: "l5-a", label: "A", nazva: "Kleidung und Mode", storinky: "84–87", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 20 },
        { id: "l5-b", label: "B", nazva: "Kleidung kaufen", storinky: "88–91", typ: "vpravy", gram: ["demonstrativpronomen", "fragen"], opublikovano: 21 },
        { id: "l5-c", label: "C", nazva: "Wiederholung", storinky: "92–93", typ: "povtorennya", gram: ["adjektivdeklination", "demonstrativpronomen"], opublikovano: 22 },
        { id: "l5-d", label: "D", nazva: "Geschichtenzeit", storinky: "94", typ: "chytannya", opublikovano: 23 },
        { id: "l5-e", label: "E", nazva: "Projektarbeit", storinky: "95", typ: "bez-storinky" },
        { id: "l5-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "96", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Guten Appetit!", storinky: "97–114", dity: [
        { id: "l6-a", label: "A", nazva: "Lieblingsessen", storinky: "98–101", typ: "vpravy", gram: ["artikel-gebrauch"], opublikovano: 24 },
        { id: "l6-b", label: "B", nazva: "Leckere Spezialitäten", storinky: "102–105", typ: "vpravy", gram: ["artikel-gebrauch"], opublikovano: 25 },
        { id: "l6-c", label: "C", nazva: "Cafébesuch", storinky: "106–109", typ: "vpravy", opublikovano: 26 },
        { id: "l6-d", label: "D", nazva: "Wiederholung", storinky: "110–111", typ: "povtorennya", gram: ["artikel-gebrauch"], opublikovano: 27 },
        { id: "l6-e", label: "E", nazva: "Geschichtenzeit", storinky: "112", typ: "chytannya", opublikovano: 28 },
        { id: "l6-f", label: "F", nazva: "Projektarbeit", storinky: "113", typ: "bez-storinky" },
        { id: "l6-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "114", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Entdecke die Welt!", storinky: "115–134", dity: [
        { id: "l7-a", label: "A", nazva: "Reiseziele und Verkehr", storinky: "116–120", typ: "vpravy", gram: ["praep-dativ", "komparation"], opublikovano: 29 },
        { id: "l7-b", label: "B", nazva: "Deutschlandreise", storinky: "121–125", typ: "vpravy", gram: ["nebensaetze", "indirekte-fragesaetze"], opublikovano: 30 },
        { id: "l7-c", label: "C", nazva: "Willkommen in der Ukraine", storinky: "126–129", typ: "vpravy", opublikovano: 31 },
        { id: "l7-d", label: "D", nazva: "Wiederholung", storinky: "130–131", typ: "povtorennya", gram: ["praep-dativ", "nebensaetze"], opublikovano: 32 },
        { id: "l7-e", label: "E", nazva: "Geschichtenzeit", storinky: "132", typ: "chytannya", opublikovano: 33 },
        { id: "l7-f", label: "F", nazva: "Projektarbeit", storinky: "133", typ: "bez-storinky" },
        { id: "l7-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "134", typ: "bez-storinky" }
      ] },
      { id: "l8", label: "8", nazva: "Hey Freunde, raus in die Natur!", storinky: "135–148", dity: [
        { id: "l8-a", label: "A", nazva: "Die Natur erkunden", storinky: "136–139", typ: "vpravy", gram: ["imperativ"], opublikovano: 34 },
        { id: "l8-b", label: "B", nazva: "Jahreszeiten und Wetter", storinky: "140–143", typ: "vpravy", gram: ["komparation"], opublikovano: 35 },
        { id: "l8-c", label: "C", nazva: "Wiederholung", storinky: "144–145", typ: "povtorennya", gram: ["imperativ", "komparation"], opublikovano: 36 },
        { id: "l8-d", label: "D", nazva: "Geschichtenzeit", storinky: "146", typ: "chytannya", opublikovano: 37 },
        { id: "l8-e", label: "E", nazva: "Projektarbeit", storinky: "147", typ: "bez-storinky" },
        { id: "l8-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "148", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "149–192", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "149–160", typ: "bez-storinky" },
        { id: "anhang-verben", label: "", nazva: "Unregelmäßige Verben", storinky: "161–162", typ: "gramatyka", gram: ["starke-verben", "perfekt-plusquamperfekt"], opublikovano: 38 },
        { id: "anhang-woerter", label: "", nazva: "Deutsch-Ukrainisches Wörterverzeichnis", storinky: "163–192", typ: "bez-storinky" }
      ] }
    ]
  },
  {
    id: "sotnykova-6-klas-6-rik",
    nazva: "Німецька мова (6-й рік навчання)",
    nazvaDe: "Deutsch (6. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 6 клас",
    pidnazva: "підручник для 6 класу (з аудіосупроводом), 6-й рік навчання",
    klas: "6 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2023,
    isbn: "978-617-09-8234-6",
    aliasy: ["Сотникова 6 клас", "Сотникова Гоголєва 6 клас", "німецька мова 6 клас Сотникова", "Deutsch 6 Sotnykova"],
    rivni: ["Lektion", "Modul"],
    audio: null,
    rozdily: [
      { id: "l1", label: "1", nazva: "Familie und Freunde", storinky: "5–26", dity: [
        { id: "l1-a", label: "A", nazva: "Meine Verwandten", storinky: "6–11", typ: "vpravy", gram: ["deklination-nomen", "n-deklination", "zahlwoerter"], opublikovano: 1 },
        { id: "l1-b", label: "B", nazva: "Wir sind alle ganz verschieden", storinky: "12–16", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 2 },
        { id: "l1-c", label: "C", nazva: "Meine Freunde", storinky: "17–21", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 3 },
        { id: "l1-d", label: "D", nazva: "Wiederholung", storinky: "22–23", typ: "povtorennya", gram: ["deklination-nomen", "adjektivdeklination", "zahlwoerter"], opublikovano: 4 },
        { id: "l1-e", label: "E", nazva: "Geschichtenzeit", storinky: "24", typ: "chytannya", opublikovano: 5 },
        { id: "l1-f", label: "F", nazva: "Projektarbeit", storinky: "25", typ: "bez-storinky" },
        { id: "l1-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "26", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Einkaufen macht Spaß", storinky: "27–50", dity: [
        { id: "l2-a", label: "A", nazva: "Hier macht man Einkäufe", storinky: "28–33", typ: "vpravy", gram: ["infinitiv-um-zu"], opublikovano: 6 },
        { id: "l2-b", label: "B", nazva: "Passt das gut zusammen?", storinky: "34–39", typ: "vpravy", gram: ["fragen", "demonstrativpronomen", "adjektivdeklination"], opublikovano: 7 },
        { id: "l2-c", label: "C", nazva: "Lebensmittel kaufen", storinky: "40–44", typ: "vpravy", gram: ["kausalsaetze"], opublikovano: 8 },
        { id: "l2-d", label: "D", nazva: "Wiederholung", storinky: "45–47", typ: "povtorennya", gram: ["infinitiv-um-zu", "adjektivdeklination", "kausalsaetze"], opublikovano: 9 },
        { id: "l2-e", label: "E", nazva: "Geschichtenzeit", storinky: "48", typ: "chytannya", opublikovano: 10 },
        { id: "l2-f", label: "F", nazva: "Projektarbeit", storinky: "49", typ: "bez-storinky" },
        { id: "l2-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "50", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "Essen und Trinken", storinky: "51–72", dity: [
        { id: "l3-a", label: "A", nazva: "Das schmeckt gut", storinky: "52–57", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 11 },
        { id: "l3-b", label: "B", nazva: "Internationale Küche", storinky: "58–61", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 12 },
        { id: "l3-c", label: "C", nazva: "Wir gehen essen", storinky: "62–66", typ: "vpravy", gram: ["indefinitpronomen", "kausalsaetze"], opublikovano: 13 },
        { id: "l3-d", label: "D", nazva: "Wiederholung", storinky: "67–69", typ: "povtorennya", gram: ["adjektivdeklination", "indefinitpronomen"], opublikovano: 14 },
        { id: "l3-e", label: "E", nazva: "Geschichtenzeit", storinky: "70", typ: "chytannya", opublikovano: 15 },
        { id: "l3-f", label: "F", nazva: "Projektarbeit", storinky: "71", typ: "bez-storinky" },
        { id: "l3-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "72", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Sport ist gesund", storinky: "73–88", dity: [
        { id: "l4-a", label: "A", nazva: "Wir machen Sport", storinky: "74–78", typ: "vpravy", gram: ["infinitiv-um-zu", "perfekt-plusquamperfekt"], opublikovano: 16 },
        { id: "l4-b", label: "B", nazva: "Lieblingssportarten", storinky: "79–83", typ: "vpravy", opublikovano: 17 },
        { id: "l4-c", label: "C", nazva: "Wiederholung", storinky: "84–85", typ: "povtorennya", gram: ["infinitiv-um-zu", "perfekt-plusquamperfekt"], opublikovano: 18 },
        { id: "l4-d", label: "D", nazva: "Geschichtenzeit", storinky: "86", typ: "chytannya", opublikovano: 19 },
        { id: "l4-e", label: "E", nazva: "Projektarbeit", storinky: "87", typ: "bez-storinky" },
        { id: "l4-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "88", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Unser Schulleben", storinky: "89–108", dity: [
        { id: "l5-a", label: "A", nazva: "Nach den Winterferien", storinky: "90–93", typ: "vpravy", gram: ["perfekt-plusquamperfekt"], opublikovano: 20 },
        { id: "l5-b", label: "B", nazva: "Schule und Schulfächer", storinky: "94–98", typ: "vpravy", gram: ["indefinitpronomen"], opublikovano: 21 },
        { id: "l5-c", label: "C", nazva: "In den Stunden", storinky: "99–103", typ: "vpravy", gram: ["finalsaetze", "infinitiv-um-zu"], opublikovano: 22 },
        { id: "l5-d", label: "D", nazva: "Wiederholung", storinky: "104–105", typ: "povtorennya", gram: ["perfekt-plusquamperfekt", "indefinitpronomen", "finalsaetze"], opublikovano: 23 },
        { id: "l5-e", label: "E", nazva: "Geschichtenzeit", storinky: "106", typ: "chytannya", opublikovano: 24 },
        { id: "l5-f", label: "F", nazva: "Projektarbeit", storinky: "107", typ: "bez-storinky" },
        { id: "l5-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "108", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Reiselust und Abenteuer", storinky: "109–128", dity: [
        { id: "l6-a", label: "A", nazva: "Verkehr und Reiseziele", storinky: "110–114", typ: "vpravy", gram: ["praep-dativ", "wechselpraepositionen"], opublikovano: 25 },
        { id: "l6-b", label: "B", nazva: "Reisevorbereitungen", storinky: "115–119", typ: "vpravy", gram: ["praep-akkusativ"], opublikovano: 26 },
        { id: "l6-c", label: "C", nazva: "Reiseeindrücke", storinky: "120–123", typ: "vpravy", gram: ["tempusformen", "starke-verben"], opublikovano: 27 },
        { id: "l6-d", label: "D", nazva: "Wiederholung", storinky: "124–125", typ: "povtorennya", gram: ["praep-dativ", "praep-akkusativ", "tempusformen"], opublikovano: 28 },
        { id: "l6-e", label: "E", nazva: "Geschichtenzeit", storinky: "126", typ: "chytannya", opublikovano: 29 },
        { id: "l6-f", label: "F", nazva: "Projektarbeit", storinky: "127", typ: "bez-storinky" },
        { id: "l6-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "128", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Herzlich willkommen in Deutschland", storinky: "129–144", dity: [
        { id: "l7-a", label: "A", nazva: "Deutschland — Land und Leute", storinky: "130–133", typ: "vpravy", opublikovano: 30 },
        { id: "l7-b", label: "B", nazva: "Wir reisen nach Berlin", storinky: "134–139", typ: "vpravy", gram: ["temporalsaetze"], opublikovano: 31 },
        { id: "l7-c", label: "C", nazva: "Wiederholung", storinky: "140–141", typ: "povtorennya", gram: ["temporalsaetze", "tempusformen"], opublikovano: 32 },
        { id: "l7-d", label: "D", nazva: "Geschichtenzeit", storinky: "142", typ: "chytannya", opublikovano: 33 },
        { id: "l7-e", label: "E", nazva: "Projektarbeit", storinky: "143", typ: "bez-storinky" },
        { id: "l7-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "144", typ: "bez-storinky" }
      ] },
      { id: "l8", label: "8", nazva: "Die Ukraine", storinky: "145–158", dity: [
        { id: "l8-a", label: "A", nazva: "Sehenswertes in der Ukraine", storinky: "146–149", typ: "vpravy", opublikovano: 34 },
        { id: "l8-b", label: "B", nazva: "Unsere Hauptstadt", storinky: "150–153", typ: "vpravy", gram: ["praep-akkusativ"], opublikovano: 35 },
        { id: "l8-c", label: "C", nazva: "Wiederholung", storinky: "154–155", typ: "povtorennya", gram: ["praep-akkusativ", "temporalsaetze"], opublikovano: 36 },
        { id: "l8-d", label: "D", nazva: "Geschichtenzeit", storinky: "156", typ: "chytannya", opublikovano: 37 },
        { id: "l8-e", label: "E", nazva: "Projektarbeit", storinky: "157", typ: "bez-storinky" },
        { id: "l8-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "158", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "159–191", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "159–168", typ: "bez-storinky" },
        { id: "anhang-woerter", label: "", nazva: "Deutsch-Ukrainisches Wörterverzeichnis", storinky: "169–191", typ: "bez-storinky" },
        { id: "anhang-verben", label: "", nazva: "Unregelmäßige Verben", typ: "gramatyka", gram: ["starke-verben", "tempusformen"], opublikovano: 38 }
      ] }
    ]
  },
  {
    id: "sotnykova-7-klas-7-rik",
    nazva: "Німецька мова (7-й рік навчання)",
    nazvaDe: "Deutsch (7. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 7 клас",
    pidnazva: "підручник для 7 класу (з аудіосупроводом), 7-й рік навчання",
    klas: "7 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2024,
    isbn: "978-617-09-8763-1",
    aliasy: ["Сотникова 7 клас", "Сотникова Гоголєва 7 клас", "німецька мова 7 клас Сотникова", "Deutsch 7 Sotnykova"],
    rivni: ["Lektion", "Modul"],
    audio: null,
    rozdily: [
      { id: "l1", label: "1", nazva: "Familie und Haushalt", storinky: "5–26", dity: [
        { id: "l1-a", label: "A", nazva: "Familienferien", storinky: "6–11", typ: "vpravy", gram: ["wechselpraepositionen", "praep-dativ"], opublikovano: 1 },
        { id: "l1-b", label: "B", nazva: "Ich mache im Haushalt mit", storinky: "12–16", typ: "vpravy", gram: ["trennbare-verben"], opublikovano: 2 },
        { id: "l1-c", label: "C", nazva: "Familientraditionen", storinky: "17–21", typ: "vpravy", gram: ["futur"], opublikovano: 3 },
        { id: "l1-d", label: "D", nazva: "Wiederholung", storinky: "22–23", typ: "povtorennya", gram: ["wechselpraepositionen", "praep-dativ", "futur"], opublikovano: 4 },
        { id: "l1-e", label: "E", nazva: "Geschichtenzeit", storinky: "24", typ: "chytannya", opublikovano: 5 },
        { id: "l1-f", label: "F", nazva: "Projektarbeit", storinky: "25", typ: "bez-storinky" },
        { id: "l1-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "26", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Der Appetit kommt beim Essen", storinky: "27–44", dity: [
        { id: "l2-a", label: "A", nazva: "Einkaufen und kochen", storinky: "28–31", typ: "vpravy", gram: ["artikel-gebrauch", "indefinitpronomen"], opublikovano: 6 },
        { id: "l2-b", label: "B", nazva: "Wir lernen kochen", storinky: "32–36", typ: "vpravy", gram: ["konditionalsaetze"], opublikovano: 7 },
        { id: "l2-c", label: "C", nazva: "Wir decken den Tisch", storinky: "37–39", typ: "vpravy", gram: ["legen-liegen", "wechselpraepositionen"], opublikovano: 8 },
        { id: "l2-d", label: "D", nazva: "Wiederholung", storinky: "40–41", typ: "povtorennya", gram: ["artikel-gebrauch", "konditionalsaetze", "wechselpraepositionen"], opublikovano: 9 },
        { id: "l2-e", label: "E", nazva: "Geschichtenzeit", storinky: "42", typ: "chytannya", opublikovano: 10 },
        { id: "l2-f", label: "F", nazva: "Projektarbeit", storinky: "43", typ: "bez-storinky" },
        { id: "l2-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "44", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "In der Schule ist immer etwas los", storinky: "45–60", dity: [
        { id: "l3-a", label: "A", nazva: "Schulveranstaltungen", storinky: "46–50", typ: "vpravy", gram: ["verben-dass-infinitiv", "modalverben"], opublikovano: 11 },
        { id: "l3-b", label: "B", nazva: "Besuchst du eine AG?", storinky: "51–55", typ: "vpravy", gram: ["verben-dass-infinitiv"], opublikovano: 12 },
        { id: "l3-c", label: "C", nazva: "Wiederholung", storinky: "56–57", typ: "povtorennya", gram: ["verben-dass-infinitiv"], opublikovano: 13 },
        { id: "l3-d", label: "D", nazva: "Geschichtenzeit", storinky: "58", typ: "chytannya", opublikovano: 14 },
        { id: "l3-e", label: "E", nazva: "Projektarbeit", storinky: "59", typ: "bez-storinky" },
        { id: "l3-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "60", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Mit Freude am Sport hat man Erfolg", storinky: "61–84", dity: [
        { id: "l4-a", label: "A", nazva: "Sportarten", storinky: "62–66", typ: "vpravy", gram: ["fragen", "komparation"], opublikovano: 15 },
        { id: "l4-b", label: "B", nazva: "Auf die Plätze, fertig, los!", storinky: "67–73", typ: "vpravy", gram: ["verben-dass-infinitiv"], opublikovano: 16 },
        { id: "l4-c", label: "C", nazva: "Profisport", storinky: "74–78", typ: "vpravy", gram: ["zahlwoerter", "tempusformen"], opublikovano: 17 },
        { id: "l4-d", label: "D", nazva: "Wiederholung", storinky: "79–81", typ: "povtorennya", gram: ["fragen", "verben-dass-infinitiv", "zahlwoerter"], opublikovano: 18 },
        { id: "l4-e", label: "E", nazva: "Geschichtenzeit", storinky: "82", typ: "chytannya", opublikovano: 19 },
        { id: "l4-f", label: "F", nazva: "Projektarbeit", storinky: "83", typ: "bez-storinky" },
        { id: "l4-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "84", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Theater und Kino", storinky: "85–102", dity: [
        { id: "l5-a", label: "A", nazva: "Im Theater", storinky: "86–91", typ: "vpravy", gram: ["wechselpraepositionen"], opublikovano: 20 },
        { id: "l5-b", label: "B", nazva: "Wir gehen ins Kino", storinky: "92–96", typ: "vpravy", gram: ["konjunktionen-position-null"], opublikovano: 21 },
        { id: "l5-c", label: "C", nazva: "Wiederholung", storinky: "97–99", typ: "povtorennya", gram: ["wechselpraepositionen", "konjunktionen-position-null"], opublikovano: 22 },
        { id: "l5-d", label: "D", nazva: "Geschichtenzeit", storinky: "100", typ: "chytannya", opublikovano: 23 },
        { id: "l5-e", label: "E", nazva: "Projektarbeit", storinky: "101", typ: "bez-storinky" },
        { id: "l5-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "102", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Der Gesunde weiß nicht, wie reich er ist", storinky: "103–118", dity: [
        { id: "l6-a", label: "A", nazva: "Ich brauche einen Termin", storinky: "104–108", typ: "vpravy", gram: ["kausalsaetze", "praep-dativ"], opublikovano: 24 },
        { id: "l6-b", label: "B", nazva: "Arztempfehlungen", storinky: "109–113", typ: "vpravy", gram: ["verben-dass-infinitiv"], opublikovano: 25 },
        { id: "l6-c", label: "C", nazva: "Wiederholung", storinky: "114–115", typ: "povtorennya", gram: ["kausalsaetze", "verben-dass-infinitiv"], opublikovano: 26 },
        { id: "l6-d", label: "D", nazva: "Geschichtenzeit", storinky: "116", typ: "chytannya", opublikovano: 27 },
        { id: "l6-e", label: "E", nazva: "Projektarbeit", storinky: "117", typ: "bez-storinky" },
        { id: "l6-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "118", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Reiseziel: Deutschland", storinky: "119–138", dity: [
        { id: "l7-a", label: "A", nazva: "Reisen planen und machen", storinky: "120–124", typ: "vpravy", gram: ["indefinitpronomen", "artikel-gebrauch"], opublikovano: 28 },
        { id: "l7-b", label: "B", nazva: "Schöne Städte Deutschlands", storinky: "125–128", typ: "vpravy", opublikovano: 29 },
        { id: "l7-c", label: "C", nazva: "Willkommen in Berlin", storinky: "129–133", typ: "vpravy", gram: ["indefinitpronomen"], opublikovano: 30 },
        { id: "l7-d", label: "D", nazva: "Wiederholung", storinky: "134–135", typ: "povtorennya", gram: ["indefinitpronomen", "artikel-gebrauch"], opublikovano: 31 },
        { id: "l7-e", label: "E", nazva: "Geschichtenzeit", storinky: "136", typ: "chytannya", opublikovano: 32 },
        { id: "l7-f", label: "F", nazva: "Projektarbeit", storinky: "137", typ: "bez-storinky" },
        { id: "l7-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "138", typ: "bez-storinky" }
      ] },
      { id: "l8", label: "8", nazva: "Heimat mein — was kann besser sein", storinky: "139–154", dity: [
        { id: "l8-a", label: "A", nazva: "Die Ukraine — mein Heimatland", storinky: "140–143", typ: "vpravy", gram: ["komparation", "indirekte-fragesaetze"], opublikovano: 33 },
        { id: "l8-b", label: "B", nazva: "Sehenswertes in Kyjiw", storinky: "144–149", typ: "vpravy", gram: ["konjunktionen-position-eins"], opublikovano: 34 },
        { id: "l8-c", label: "C", nazva: "Wiederholung", storinky: "150–151", typ: "povtorennya", gram: ["komparation", "konjunktionen-position-eins"], opublikovano: 35 },
        { id: "l8-d", label: "D", nazva: "Geschichtenzeit", storinky: "152", typ: "chytannya", opublikovano: 36 },
        { id: "l8-e", label: "E", nazva: "Projektarbeit", storinky: "153", typ: "bez-storinky" },
        { id: "l8-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "154", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "155–191", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "155–170", typ: "bez-storinky" },
        { id: "anhang-zu-infinitiv", label: "", nazva: "Verben mit zu + Infinitiv", typ: "gramatyka", gram: ["verben-dass-infinitiv"], opublikovano: 37 },
        { id: "anhang-verben", label: "", nazva: "Unregelmäßige Verben", storinky: "171–173", typ: "gramatyka", gram: ["starke-verben", "tempusformen"], opublikovano: 38 },
        { id: "anhang-woerter", label: "", nazva: "Deutsch-Ukrainisches Wörterverzeichnis", storinky: "174–191", typ: "bez-storinky" }
      ] }
    ]
  },
  {
    id: "sotnykova-8-klas-8-rik",
    nazva: "Німецька мова (8-й рік навчання)",
    nazvaDe: "Deutsch (8. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 8 клас",
    pidnazva: "підручник для 8 класу (з аудіосупроводом), 8-й рік навчання",
    klas: "8 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2025,
    isbn: "978-617-09-9586-5",
    aliasy: ["Сотникова 8 клас", "Сотникова Гоголєва 8 клас", "німецька мова 8 клас Сотникова", "Deutsch 8 Sotnykova"],
    rivni: ["Lektion", "Modul"],
    audio: null,
    rozdily: [
      { id: "l1", label: "1", nazva: "Die Jugend und ihre Lebensweise", storinky: "5–26", dity: [
        { id: "l1-a", label: "A", nazva: "Sommererholung", storinky: "6–11", typ: "vpravy", gram: ["praep-genitiv", "deklination-nomen"], opublikovano: 1 },
        { id: "l1-b", label: "B", nazva: "Wir sind aktiv", storinky: "12–16", typ: "vpravy", opublikovano: 2 },
        { id: "l1-c", label: "C", nazva: "Gesunde Lebensweise", storinky: "17–21", typ: "vpravy", gram: ["reflexive-verben"], opublikovano: 3 },
        { id: "l1-d", label: "D", nazva: "Wiederholung", storinky: "22–23", typ: "povtorennya", gram: ["praep-genitiv", "reflexive-verben"], opublikovano: 4 },
        { id: "l1-e", label: "E", nazva: "Geschichtenzeit", storinky: "24", typ: "chytannya", opublikovano: 5 },
        { id: "l1-f", label: "F", nazva: "Projektarbeit", storinky: "25", typ: "bez-storinky" },
        { id: "l1-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "26", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Meine Freunde und ich", storinky: "27–42", dity: [
        { id: "l2-a", label: "A", nazva: "Freunde und Freizeit", storinky: "28–32", typ: "vpravy", gram: ["verben-praepositionalobjekt"], opublikovano: 6 },
        { id: "l2-b", label: "B", nazva: "Brieffreunde", storinky: "33–37", typ: "vpravy", gram: ["adjektivdeklination", "kausalsaetze"], opublikovano: 7 },
        { id: "l2-c", label: "C", nazva: "Wiederholung", storinky: "38–39", typ: "povtorennya", gram: ["verben-praepositionalobjekt", "adjektivdeklination"], opublikovano: 8 },
        { id: "l2-d", label: "D", nazva: "Geschichtenzeit", storinky: "40", typ: "chytannya", opublikovano: 9 },
        { id: "l2-e", label: "E", nazva: "Projektarbeit", storinky: "41", typ: "bez-storinky" },
        { id: "l2-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "42", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "Wer liest, lebt doppelt!", storinky: "43–66", dity: [
        { id: "l3-a", label: "A", nazva: "In der Bibliothek", storinky: "44–49", typ: "vpravy", gram: ["adjektive-als-nomen"], opublikovano: 10 },
        { id: "l3-b", label: "B", nazva: "Was lesen wir?", storinky: "50–55", typ: "vpravy", gram: ["relativsaetze"], opublikovano: 11 },
        { id: "l3-c", label: "C", nazva: "Lieblingsbücher und -autoren", storinky: "56–61", typ: "vpravy", gram: ["deklination-nomen", "relativsaetze"], opublikovano: 12 },
        { id: "l3-d", label: "D", nazva: "Wiederholung", storinky: "62–63", typ: "povtorennya", gram: ["adjektive-als-nomen", "relativsaetze", "deklination-nomen"], opublikovano: 13 },
        { id: "l3-e", label: "E", nazva: "Geschichtenzeit", storinky: "64", typ: "chytannya", opublikovano: 14 },
        { id: "l3-f", label: "F", nazva: "Projektarbeit", storinky: "65", typ: "bez-storinky" },
        { id: "l3-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "66", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Ohne Musik wär’ alles nichts", storinky: "67–90", dity: [
        { id: "l4-a", label: "A", nazva: "Musikinstrumente und Musiker", storinky: "68–73", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 15 },
        { id: "l4-b", label: "B", nazva: "Weltbekannte Komponisten", storinky: "74–79", typ: "vpravy", gram: ["relativsaetze", "tempusformen"], opublikovano: 16 },
        { id: "l4-c", label: "C", nazva: "Wir gehen ins Konzert", storinky: "80–85", typ: "vpravy", gram: ["komparation", "adjektivdeklination"], opublikovano: 17 },
        { id: "l4-d", label: "D", nazva: "Wiederholung", storinky: "86–87", typ: "povtorennya", gram: ["relativsaetze", "tempusformen", "komparation"], opublikovano: 18 },
        { id: "l4-e", label: "E", nazva: "Geschichtenzeit", storinky: "88", typ: "chytannya", opublikovano: 19 },
        { id: "l4-f", label: "F", nazva: "Projektarbeit", storinky: "89", typ: "bez-storinky" },
        { id: "l4-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "90", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Wissen ist Macht", storinky: "91–116", dity: [
        { id: "l5-a", label: "A", nazva: "Wozu braucht man Schulen?", storinky: "92–98", typ: "vpravy", gram: ["finalsaetze", "infinitiv-um-zu"], opublikovano: 20 },
        { id: "l5-b", label: "B", nazva: "Schulen in Deutschland", storinky: "99–105", typ: "vpravy", opublikovano: 21 },
        { id: "l5-c", label: "C", nazva: "Unsere Schulen", storinky: "106–111", typ: "vpravy", gram: ["wechselpraepositionen"], opublikovano: 22 },
        { id: "l5-d", label: "D", nazva: "Wiederholung", storinky: "112–113", typ: "povtorennya", gram: ["finalsaetze", "infinitiv-um-zu", "wechselpraepositionen"], opublikovano: 23 },
        { id: "l5-e", label: "E", nazva: "Geschichtenzeit", storinky: "114", typ: "chytannya", opublikovano: 24 },
        { id: "l5-f", label: "F", nazva: "Projektarbeit", storinky: "115", typ: "bez-storinky" },
        { id: "l5-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "116", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Moderne Massenmedien", storinky: "117–134", dity: [
        { id: "l6-a", label: "A", nazva: "Zeitungen und Zeitschriften", storinky: "118–123", typ: "vpravy", gram: ["relativsaetze"], opublikovano: 25 },
        { id: "l6-b", label: "B", nazva: "Beliebte Kommunikationsmittel", storinky: "124–129", typ: "vpravy", gram: ["finalsaetze", "infinitiv-um-zu"], opublikovano: 26 },
        { id: "l6-c", label: "C", nazva: "Wiederholung", storinky: "130–131", typ: "povtorennya", gram: ["relativsaetze", "finalsaetze"], opublikovano: 27 },
        { id: "l6-d", label: "D", nazva: "Geschichtenzeit", storinky: "132", typ: "chytannya", opublikovano: 28 },
        { id: "l6-e", label: "E", nazva: "Projektarbeit", storinky: "133", typ: "bez-storinky" },
        { id: "l6-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "134", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Deutschsprachige Länder", storinky: "135–160", dity: [
        { id: "l7-a", label: "A", nazva: "Prima Klima", storinky: "136–141", typ: "vpravy", gram: ["relativsaetze"], opublikovano: 29 },
        { id: "l7-b", label: "B", nazva: "Menschen, die hier leben", storinky: "142–147", typ: "vpravy", gram: ["zahlwoerter"], opublikovano: 30 },
        { id: "l7-c", label: "C", nazva: "Wohin fahren wir diesmal?", storinky: "148–155", typ: "vpravy", gram: ["wechselpraepositionen", "artikel-gebrauch", "kausalsaetze", "konjunktionen-position-null"], opublikovano: 31 },
        { id: "l7-d", label: "D", nazva: "Wiederholung", storinky: "156–157", typ: "povtorennya", gram: ["relativsaetze", "wechselpraepositionen", "kausalsaetze"], opublikovano: 32 },
        { id: "l7-e", label: "E", nazva: "Geschichtenzeit", storinky: "158", typ: "chytannya", opublikovano: 33 },
        { id: "l7-f", label: "F", nazva: "Projektarbeit", storinky: "159", typ: "bez-storinky" },
        { id: "l7-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "160", typ: "bez-storinky" }
      ] },
      { id: "l8", label: "8", nazva: "Die Ukraine — Land und Leute", storinky: "161–178", dity: [
        { id: "l8-a", label: "A", nazva: "Die Ukraine geografisch gesehen", storinky: "162–167", typ: "vpravy", gram: ["relativsaetze"], opublikovano: 34 },
        { id: "l8-b", label: "B", nazva: "Menschen im Fokus", storinky: "168–173", typ: "vpravy", gram: ["tempusformen", "relativsaetze"], opublikovano: 35 },
        { id: "l8-c", label: "C", nazva: "Wiederholung", storinky: "174–175", typ: "povtorennya", gram: ["relativsaetze", "tempusformen"], opublikovano: 36 },
        { id: "l8-d", label: "D", nazva: "Geschichtenzeit", storinky: "176", typ: "chytannya", opublikovano: 37 },
        { id: "l8-e", label: "E", nazva: "Projektarbeit", storinky: "177", typ: "bez-storinky" },
        { id: "l8-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "178", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "179–207", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "179–188", typ: "bez-storinky" },
        { id: "anhang-praep-verben", label: "", nazva: "Verben mit festen Präpositionen", typ: "gramatyka", gram: ["verben-praepositionalobjekt"], opublikovano: 38 },
        { id: "anhang-woerter", label: "", nazva: "Deutsch-Ukrainisches Wörterverzeichnis", storinky: "189–207", typ: "bez-storinky" }
      ] }
    ]
  },
  {
    id: "sotnykova-9-klas-9-rik",
    nazva: "Німецька мова (9-й рік навчання)",
    nazvaDe: "Deutsch (9. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 9 клас",
    pidnazva: "підручник для 9 класу (з аудіосупроводом), 9-й рік навчання",
    klas: "9 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2026,
    isbn: "978-617-8775-68-1",
    aliasy: ["Сотникова 9 клас", "Сотникова Гоголєва 9 клас", "німецька мова 9 клас Сотникова", "Deutsch 9 Sotnykova"],
    rivni: ["Lektion", "Modul"],
    audio: null,
    rozdily: [
      { id: "l1", label: "1", nazva: "Meine nähere Umgebung und ich", storinky: "5–26", dity: [
        { id: "l1-a", label: "A", nazva: "Beziehungen in der Familie", storinky: "8–12", typ: "vpravy", gram: ["konditionalsaetze", "temporalsaetze"], opublikovano: 1 },
        { id: "l1-b", label: "B", nazva: "Meine Freunde sind mir wichtig", storinky: "13–17", typ: "vpravy", gram: ["adjektivdeklination"], opublikovano: 2 },
        { id: "l1-c", label: "C", nazva: "Lebenslauf", storinky: "18–21", typ: "vpravy", gram: ["temporalsaetze", "tempusformen"], opublikovano: 3 },
        { id: "l1-d", label: "D", nazva: "Wiederholung", storinky: "22–23", typ: "povtorennya", gram: ["konditionalsaetze", "temporalsaetze", "adjektivdeklination"], opublikovano: 4 },
        { id: "l1-e", label: "E", nazva: "Geschichtenzeit", storinky: "24", typ: "chytannya", opublikovano: 5 },
        { id: "l1-f", label: "F", nazva: "Projektarbeit", storinky: "25", typ: "bez-storinky" },
        { id: "l1-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "26", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Zeig mir dein Umfeld, und ich sage, wer du bist", storinky: "27–54", dity: [
        { id: "l2-a", label: "A", nazva: "Jugend und Mode", storinky: "30–36", typ: "vpravy", gram: ["adjektivdeklination", "komparation"], opublikovano: 6 },
        { id: "l2-b", label: "B", nazva: "Jugend und ihre Interessen", storinky: "37–43", typ: "vpravy", gram: ["fragen", "demonstrativpronomen"], opublikovano: 7 },
        { id: "l2-c", label: "C", nazva: "Jugend und Freizeit", storinky: "44–49", typ: "vpravy", gram: ["verben-dass-infinitiv"], opublikovano: 8 },
        { id: "l2-d", label: "D", nazva: "Wiederholung", storinky: "50–51", typ: "povtorennya", gram: ["adjektivdeklination", "fragen", "verben-dass-infinitiv"], opublikovano: 9 },
        { id: "l2-e", label: "E", nazva: "Geschichtenzeit", storinky: "52", typ: "chytannya", opublikovano: 10 },
        { id: "l2-f", label: "F", nazva: "Projektarbeit", storinky: "53", typ: "bez-storinky" },
        { id: "l2-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "54", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "Massenmedien in unserem Leben", storinky: "55–74", dity: [
        { id: "l3-a", label: "A", nazva: "Radio und Fernsehen", storinky: "58–63", typ: "vpravy", gram: ["tempusformen", "zahlwoerter"], opublikovano: 11 },
        { id: "l3-b", label: "B", nazva: "Wir nutzen das Internet", storinky: "64–69", typ: "vpravy", gram: ["infinitiv-um-zu"], opublikovano: 12 },
        { id: "l3-c", label: "C", nazva: "Wiederholung", storinky: "70–71", typ: "povtorennya", gram: ["infinitiv-um-zu", "zahlwoerter"], opublikovano: 13 },
        { id: "l3-d", label: "D", nazva: "Geschichtenzeit", storinky: "72", typ: "chytannya", opublikovano: 14 },
        { id: "l3-e", label: "E", nazva: "Projektarbeit", storinky: "73", typ: "bez-storinky" },
        { id: "l3-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "74", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Unsere Umwelt", storinky: "75–102", dity: [
        { id: "l4-a", label: "A", nazva: "Natur, Klima und Wetter", storinky: "78–84", typ: "vpravy", gram: ["konditionalsaetze"], opublikovano: 15 },
        { id: "l4-b", label: "B", nazva: "Umweltschutz", storinky: "85–91", typ: "vpravy", gram: ["konjunktionen-position-null", "konjunktionen-position-eins"], opublikovano: 16 },
        { id: "l4-c", label: "C", nazva: "Wir mögen die Natur", storinky: "92–96", typ: "vpravy", opublikovano: 17 },
        { id: "l4-d", label: "D", nazva: "Wiederholung", storinky: "97–98", typ: "povtorennya", gram: ["konditionalsaetze", "konjunktionen-position-null", "konjunktionen-position-eins"], opublikovano: 18 },
        { id: "l4-e", label: "E", nazva: "Geschichtenzeit", storinky: "99–100", typ: "chytannya", opublikovano: 19 },
        { id: "l4-f", label: "F", nazva: "Projektarbeit", storinky: "101", typ: "bez-storinky" },
        { id: "l4-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "102", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Wissen bewegt die Welt", storinky: "103–124", dity: [
        { id: "l5-a", label: "A", nazva: "Wichtige Erfindungen", storinky: "106–112", typ: "vpravy", gram: ["passiv"], opublikovano: 20 },
        { id: "l5-b", label: "B", nazva: "Weltberühmte Forscher und Erfinder", storinky: "113–119", typ: "vpravy", gram: ["passiv", "starke-verben"], opublikovano: 21 },
        { id: "l5-c", label: "C", nazva: "Wiederholung", storinky: "120–121", typ: "povtorennya", gram: ["passiv", "starke-verben"], opublikovano: 22 },
        { id: "l5-d", label: "D", nazva: "Geschichtenzeit", storinky: "122", typ: "chytannya", opublikovano: 23 },
        { id: "l5-e", label: "E", nazva: "Projektarbeit", storinky: "123", typ: "bez-storinky" },
        { id: "l5-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "124", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Die Welt der Berufe", storinky: "125–154", dity: [
        { id: "l6-a", label: "A", nazva: "Verschiedene Berufe", storinky: "128–133", typ: "vpravy", gram: ["passiv"], opublikovano: 24 },
        { id: "l6-b", label: "B", nazva: "Berufswünsche", storinky: "134–140", typ: "vpravy", gram: ["konjunktiv-2-formen", "konjunktiv-2-gebrauch"], opublikovano: 25 },
        { id: "l6-c", label: "C", nazva: "Erfolgreich im Beruf", storinky: "141–148", typ: "vpravy", gram: ["perfekt-plusquamperfekt", "temporalsaetze"], opublikovano: 26 },
        { id: "l6-d", label: "D", nazva: "Wiederholung", storinky: "149–151", typ: "povtorennya", gram: ["passiv", "konjunktiv-2-gebrauch", "perfekt-plusquamperfekt"], opublikovano: 27 },
        { id: "l6-e", label: "E", nazva: "Geschichtenzeit", storinky: "152", typ: "chytannya", opublikovano: 28 },
        { id: "l6-f", label: "F", nazva: "Projektarbeit", storinky: "153", typ: "bez-storinky" },
        { id: "l6-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "154", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Länderporträts: Vielfalt im Fokus", storinky: "155–182", dity: [
        { id: "l7-a", label: "A", nazva: "Das ist meine Heimat", storinky: "158–164", typ: "vpravy", gram: ["relativsaetze"], opublikovano: 29 },
        { id: "l7-b", label: "B", nazva: "Hier wird Deutsch gesprochen", storinky: "165–171", typ: "vpravy", gram: ["relativsaetze", "zahlwoerter"], opublikovano: 30 },
        { id: "l7-c", label: "C", nazva: "Wir besuchen Deutschland", storinky: "172–177", typ: "vpravy", gram: ["temporalsaetze", "perfekt-plusquamperfekt", "passiv"], opublikovano: 31 },
        { id: "l7-d", label: "D", nazva: "Wiederholung", storinky: "178–179", typ: "povtorennya", gram: ["relativsaetze", "temporalsaetze", "passiv"], opublikovano: 32 },
        { id: "l7-e", label: "E", nazva: "Geschichtenzeit", storinky: "180", typ: "chytannya", opublikovano: 33 },
        { id: "l7-f", label: "F", nazva: "Projektarbeit", storinky: "181", typ: "bez-storinky" },
        { id: "l7-selbst", label: "", nazva: "Selbsteinschätzung", storinky: "182", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "183–223", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "183–199", typ: "bez-storinky" },
        { id: "anhang-verben", label: "", nazva: "Unregelmäßige Verben", storinky: "200–202", typ: "gramatyka", gram: ["starke-verben", "tempusformen"], opublikovano: 34 },
        { id: "anhang-woerter", label: "", nazva: "Wörterverzeichnis Deutsch-Ukrainisch", storinky: "203–223", typ: "bez-storinky" }
      ] }
    ]
  },
  {
    id: "sotnykova-5-klas-1-rik",
    nazva: "Німецька мова (1-й рік навчання)",
    nazvaDe: "Deutsch (1. Lernjahr)",
    nazvaKorotko: "Сотникова, Гоголєва · 5 клас (1-й рік)",
    pidnazva: "підручник для 5 класу (з аудіосупроводом), 1-й рік навчання",
    klas: "5 клас",
    riven: null,
    avtory: ["Світлана Сотникова", "Ганна Гоголєва"],
    vydavnytstvo: "Ранок",
    rik: 2023,
    isbn: "978-617-09-7922-3",
    aliasy: ["Сотникова 5 клас 1-й рік навчання", "Сотникова Гоголєва 5 клас друга іноземна", "німецька мова 5 клас Сотникова 1 рік", "HalliHallo 5 клас", "Deutsch 1. Lernjahr Sotnykova"],
    rivni: ["Lektion", "Stunde"],
    audio: null, // у видавця окремих аудіофайлів немає: за QR — електронний додаток, на izzi.digital — лише PDF з текстами аудіозаписів
    rozdily: [
      { id: "l1", label: "1", nazva: "Neue Bekanntschaften", storinky: "6–25", dity: [
        { id: "l1-s1", label: "1", nazva: "Begrüßung", storinky: "6–7", typ: "vpravy", opublikovano: 1 },
        { id: "l1-s2", label: "2", nazva: "Lasst uns einander kennen lernen", storinky: "8–10", typ: "vpravy", gram: ["satzstellung-hauptsatz", "fragen"], opublikovano: 2 },
        { id: "l1-s3", label: "3", nazva: "Wie alt bist du?", storinky: "11–13", typ: "vpravy", gram: ["konjugation", "zahlwoerter"], opublikovano: 3 },
        { id: "l1-s4", label: "4", nazva: "Wie geht’s?", storinky: "14–15", typ: "vpravy", opublikovano: 4 },
        { id: "l1-s5", label: "5", nazva: "Darf ich fragen?", storinky: "16–19", typ: "vpravy", gram: ["fragen"], opublikovano: 5 },
        { id: "l1-s6", label: "6", nazva: "Was ist das?", storinky: "20–21", typ: "vpravy", gram: ["artikel-gebrauch"], opublikovano: 6 },
        { id: "l1-wdh", label: "7–8", nazva: "Wiederholung", storinky: "22–24", typ: "povtorennya", gram: ["konjugation", "fragen", "artikel-gebrauch"], opublikovano: 7 },
        { id: "l1-kann", label: "", nazva: "Wie ich das kann", storinky: "25", typ: "bez-storinky" }
      ] },
      { id: "l2", label: "2", nazva: "Familie und Freunde", storinky: "26–45", dity: [
        { id: "l2-s9", label: "9", nazva: "Familienmitglieder", storinky: "26–27", typ: "vpravy", gram: ["possessivartikel"], opublikovano: 8 },
        { id: "l2-s10", label: "10", nazva: "Geschwister", storinky: "28–30", typ: "vpravy", gram: ["konjugation", "deklination-nomen", "zahlwoerter"], opublikovano: 9 },
        { id: "l2-s11", label: "11", nazva: "Verschiedene Familien", storinky: "31–33", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 10 },
        { id: "l2-s12", label: "12", nazva: "Das Alter", storinky: "34–35", typ: "vpravy", gram: ["zahlwoerter"], opublikovano: 11 },
        { id: "l2-s13", label: "13", nazva: "Wie ist deine Adresse?", storinky: "36–38", typ: "vpravy", gram: ["possessivartikel"], opublikovano: 12 },
        { id: "l2-s14", label: "14", nazva: "Mein Wohnort", storinky: "39–41", typ: "vpravy", gram: ["konjugation"], opublikovano: 13 },
        { id: "l2-wdh", label: "15–16", nazva: "Wiederholung", storinky: "42–44", typ: "povtorennya", gram: ["possessivartikel", "konjugation", "zahlwoerter"], opublikovano: 14 },
        { id: "l2-kann", label: "", nazva: "Wie ich das kann", storinky: "45", typ: "bez-storinky" }
      ] },
      { id: "l3", label: "3", nazva: "In der Schule", storinky: "46–73", dity: [
        { id: "l3-s17", label: "17", nazva: "Was lernen wir?", storinky: "46–48", typ: "vpravy", opublikovano: 15 },
        { id: "l3-s18", label: "18", nazva: "Im Unterricht", storinky: "49–51", typ: "vpravy", gram: ["konjugation"], opublikovano: 16 },
        { id: "l3-s19", label: "19", nazva: "Wir lernen Deutsch", storinky: "52–54", typ: "vpravy", gram: ["konjugation"], opublikovano: 17 },
        { id: "l3-s20", label: "20", nazva: "Was machst du gern?", storinky: "55–57", typ: "vpravy", gram: ["konjugation"], opublikovano: 18 },
        { id: "l3-s21", label: "21", nazva: "Schulsachen", storinky: "58–60", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 19 },
        { id: "l3-s22", label: "22", nazva: "Gib mir bitte einen Kuli!", storinky: "61–63", typ: "vpravy", gram: ["imperativ", "deklination-nomen"], opublikovano: 20 },
        { id: "l3-s23", label: "23", nazva: "Unser Klassenzimmer", storinky: "64–65", typ: "vpravy", opublikovano: 21 },
        { id: "l3-s24", label: "24", nazva: "Im Klassenzimmer", storinky: "66–69", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 22 },
        { id: "l3-wdh", label: "25–26", nazva: "Wiederholung", storinky: "70–72", typ: "povtorennya", gram: ["konjugation", "imperativ", "deklination-nomen"], opublikovano: 23 },
        { id: "l3-kann", label: "", nazva: "Wie ich das kann", storinky: "73", typ: "bez-storinky" }
      ] },
      { id: "l4", label: "4", nazva: "Wir feiern gern", storinky: "74–93", dity: [
        { id: "l4-s27", label: "27", nazva: "Feiertage", storinky: "74–76", typ: "vpravy", gram: ["konjugation"], opublikovano: 24 },
        { id: "l4-s28", label: "28", nazva: "Feiertagskalender", storinky: "77–79", typ: "vpravy", opublikovano: 25 },
        { id: "l4-s29", label: "29", nazva: "Lieblingsfeste", storinky: "80–82", typ: "vpravy", opublikovano: 26 },
        { id: "l4-s30", label: "30", nazva: "Geschenke vom Nikolaus", storinky: "83–85", typ: "vpravy", gram: ["praep-akkusativ"], opublikovano: 27 },
        { id: "l4-s31", label: "31", nazva: "Frohe Weihnachten!", storinky: "86–87", typ: "vpravy", opublikovano: 28 },
        { id: "l4-s32", label: "32", nazva: "Kommt zu unserem Fest!", storinky: "88–89", typ: "vpravy", gram: ["praep-akkusativ"], opublikovano: 29 },
        { id: "l4-wdh", label: "33–34", nazva: "Wiederholung", storinky: "90–92", typ: "povtorennya", gram: ["praep-akkusativ", "konjugation"], opublikovano: 30 },
        { id: "l4-kann", label: "", nazva: "Wie ich das kann", storinky: "93", typ: "bez-storinky" }
      ] },
      { id: "l5", label: "5", nazva: "Alles, was ich mag", storinky: "94–123", dity: [
        { id: "l5-s35", label: "35", nazva: "Meine Lieblingskleidung", storinky: "94–96", typ: "vpravy", gram: ["konjugation"], opublikovano: 31 },
        { id: "l5-s36", label: "36", nazva: "Mein Lieblingsessen", storinky: "97–99", typ: "vpravy", gram: ["modalverben", "artikel-gebrauch"], opublikovano: 32 },
        { id: "l5-s37", label: "37", nazva: "Mein Haustier", storinky: "100–102", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 33 },
        { id: "l5-s38", label: "38", nazva: "Was magst du?", storinky: "103–105", typ: "vpravy", gram: ["possessivartikel"], opublikovano: 34 },
        { id: "l5-s39", label: "39", nazva: "Hobbys und Interessen", storinky: "106–108", typ: "vpravy", gram: ["konjugation"], opublikovano: 35 },
        { id: "l5-s40", label: "40", nazva: "Spielst du gern Fußball?", storinky: "109–111", typ: "vpravy", gram: ["satzstellung-hauptsatz", "fragen"], opublikovano: 36 },
        { id: "l5-s41", label: "41", nazva: "Der Winter macht Spaß", storinky: "112–113", typ: "vpravy", gram: ["konjugation"], opublikovano: 37 },
        { id: "l5-s42", label: "42", nazva: "Ich mag den Sommer", storinky: "114–116", typ: "vpravy", gram: ["konjugation", "adverbien"], opublikovano: 38 },
        { id: "l5-s43", label: "43", nazva: "Was hast du vor?", storinky: "117–119", typ: "vpravy", gram: ["modalverben"], opublikovano: 39 },
        { id: "l5-wdh", label: "44–45", nazva: "Wiederholung", storinky: "120–122", typ: "povtorennya", gram: ["konjugation", "modalverben", "satzstellung-hauptsatz"], opublikovano: 40 },
        { id: "l5-kann", label: "", nazva: "Wie ich das kann", storinky: "123", typ: "bez-storinky" }
      ] },
      { id: "l6", label: "6", nazva: "Die Natur um uns herum", storinky: "124–151", dity: [
        { id: "l6-s46", label: "46", nazva: "Jahreszeiten", storinky: "124–125", typ: "vpravy", opublikovano: 41 },
        { id: "l6-s47", label: "47", nazva: "Das Wetter", storinky: "126–128", typ: "vpravy", opublikovano: 42 },
        { id: "l6-s48", label: "48", nazva: "Richtige Kleidung", storinky: "129–130", typ: "vpravy", gram: ["possessivartikel"], opublikovano: 43 },
        { id: "l6-s49", label: "49", nazva: "Schöne Landschaften", storinky: "131–133", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 44 },
        { id: "l6-s50", label: "50", nazva: "Im Wald", storinky: "134–135", typ: "vpravy", gram: ["fragen"], opublikovano: 45 },
        { id: "l6-s51", label: "51", nazva: "Unsere Tierwelt", storinky: "136–138", typ: "vpravy", gram: ["deklination-nomen"], opublikovano: 46 },
        { id: "l6-s52", label: "52", nazva: "Wildtiere", storinky: "139–140", typ: "vpravy", opublikovano: 47 },
        { id: "l6-s53", label: "53", nazva: "Liebe Tiere", storinky: "141–142", typ: "vpravy", opublikovano: 48 },
        { id: "l6-s54", label: "54", nazva: "Die Natur und wir", storinky: "143–145", typ: "vpravy", gram: ["konjugation"], opublikovano: 49 },
        { id: "l6-s55", label: "55", nazva: "Schützen wir unsere Natur!", storinky: "146–147", typ: "vpravy", gram: ["imperativ"], opublikovano: 50 },
        { id: "l6-wdh", label: "56–57", nazva: "Wiederholung", storinky: "148–150", typ: "povtorennya", gram: ["imperativ", "deklination-nomen", "possessivartikel"], opublikovano: 51 },
        { id: "l6-kann", label: "", nazva: "Wie ich das kann", storinky: "151", typ: "bez-storinky" }
      ] },
      { id: "l7", label: "7", nazva: "Deutschland und die Ukraine", storinky: "152–171", dity: [
        { id: "l7-s58", label: "58", nazva: "Wo leben sie?", storinky: "152–153", typ: "vpravy", gram: ["artikel-gebrauch"], opublikovano: 52 },
        { id: "l7-s59", label: "59", nazva: "Die Bundesrepublik Deutschland", storinky: "154–155", typ: "vpravy", gram: ["imperativ"], opublikovano: 53 },
        { id: "l7-s60", label: "60", nazva: "Die Ukraine — mein Heimatland", storinky: "156–157", typ: "vpravy", gram: ["fragen"], opublikovano: 54 },
        { id: "l7-s61", label: "61", nazva: "Im Heimatort", storinky: "158–160", typ: "vpravy", gram: ["praep-akkusativ"], opublikovano: 55 },
        { id: "l7-s62", label: "62", nazva: "Die Hauptstadt Deutschlands", storinky: "161–163", typ: "vpravy", opublikovano: 56 },
        { id: "l7-s63", label: "63", nazva: "Unsere Hauptstadt", storinky: "164–165", typ: "vpravy", gram: ["imperativ"], opublikovano: 57 },
        { id: "l7-s64", label: "64", nazva: "Die Reise durch die Ukraine", storinky: "166–167", typ: "vpravy", gram: ["modalverben"], opublikovano: 58 },
        { id: "l7-wdh", label: "65–66", nazva: "Wiederholung", storinky: "168–170", typ: "povtorennya", gram: ["praep-akkusativ", "imperativ", "modalverben"], opublikovano: 59 },
        { id: "l7-kann", label: "", nazva: "Wie ich das kann", storinky: "171", typ: "bez-storinky" }
      ] },
      { id: "anhang", label: "", nazva: "Anhang", storinky: "172–191", dity: [
        { id: "anhang-grammatik", label: "", nazva: "Grammatik", storinky: "172–181", typ: "bez-storinky" },
        { id: "anhang-woerter", label: "", nazva: "Wörterverzeichnis Deutsch-Ukrainisch", storinky: "182–191", typ: "bez-storinky" }
      ] }
    ]
  }
];
