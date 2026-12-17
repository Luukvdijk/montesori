// All copy for the Larense Montessorischool concept. Texts come from montessorilaren.nl
// (read 2026-12-17), shortened and split up. Dates are school year 2026-2027.

export const school = {
  name: "Larense Montessorischool",
  short: "LMS",
  street: "De Leemkuil 4",
  postcode: "1251 AR",
  city: "Laren",
  phone: "035 538 3054",
  phoneHref: "tel:+31355383054",
  email: "directie@montessorilaren.nl",
  emailAdmin: "admin@montessorilaren.nl",
  emailMr: "mr@montessorilaren.nl",
  emailSom: "som@montessorilaren.nl",
  director: "Anneke van der Vaart",
  pupils: 210,
  founded: 1903,
  routeHref:
    "https://www.google.com/maps/dir/?api=1&destination=Larense+Montessorischool+De+Leemkuil+4+Laren",
  mapEmbed:
    "https://www.openstreetmap.org/export/embed.html?bbox=5.2185%2C52.2600%2C5.2280%2C52.2650&layer=mapnik&marker=52.262567%2C5.2231596",
  board: "Talent Primair",
  boardFull: "Stichting Basisonderwijs Gooi- en Vechtstreek",
};

export const essence = "Ontdek je mogelijkheden";
export const mission = "Help mij te ontdekken wie ik wil zijn";

export const values = [
  {
    key: "betrokken",
    name: "Betrokken",
    line: "We hebben oog en aandacht voor elkaar.",
    text: "Een fijne, kleinschalige omgeving waar iedereen zichzelf mag zijn. We luisteren vanuit een liefdevolle houding en volgen de brede ontwikkeling van ieder kind op de voet.",
  },
  {
    key: "doordacht",
    name: "Doordacht",
    line: "Alles begint vanuit een gedegen basis.",
    text: "We borgen de kwaliteit van ons onderwijs, gebruiken de laatste onderwijskundige inzichten en onderbouwen waarom we iets doen. Door te reflecteren leren we van en met elkaar.",
  },
  {
    key: "verwonderd",
    name: "Verwonderd",
    line: "Onze werkwijze spreekt tot de verbeelding.",
    text: "Uitdagende projecten, creativiteit en een voorbereide omgeving spelen in op de natuurlijke nieuwsgierigheid van kinderen. Er is ruimte voor spontaniteit.",
  },
  {
    key: "verbindend",
    name: "Verbindend",
    line: "Samen komen we verder.",
    text: "Veiligheid en vertrouwen zijn de basis. Wederzijds respect en goede communicatie tussen team, kinderen en ouders spelen een sleutelrol.",
  },
] as const;

export const facts = [
  { value: "1903", label: "opgericht als Humanitaire School" },
  { value: "210", label: "leerlingen in groep 1 tot en met 8" },
  { value: "4", label: "pleinen, plus de heide om de hoek" },
  { value: "8,3", label: "tevredenheid leerlingen (vergelijkbare scholen 7,9)" },
];

// Kennismakingsbijeenkomsten 2026-2027, all 09.00 to 10.00.
export const kennismaking = [
  { date: "2026-09-08", label: "dinsdag 8 september" },
  { date: "2026-11-11", label: "woensdag 11 november" },
  { date: "2027-01-12", label: "dinsdag 12 januari" },
  { date: "2027-04-06", label: "dinsdag 6 april" },
  { date: "2027-06-09", label: "woensdag 9 juni" },
];

// Weekday 1 = Monday. "kort" = group 1-2 on Friday.
export const schoolTimes = [
  { day: "Maandag", dow: 1, time: "8.30 tot 14.45" },
  { day: "Dinsdag", dow: 2, time: "8.30 tot 14.45" },
  { day: "Woensdag", dow: 3, time: "8.30 tot 12.30" },
  { day: "Donderdag", dow: 4, time: "8.30 tot 14.45" },
  { day: "Vrijdag", dow: 5, time: "8.30 tot 14.45", note: "groep 1 en 2 tot 12.00" },
];

export type Off = { title: string; start: string; end: string; kind: "vakantie" | "studiedag" | "vrij" | "middag" };

export const daysOff: Off[] = [
  { title: "Studiedag", start: "2026-08-17", end: "2026-08-17", kind: "studiedag" },
  { title: "Herfstvakantie", start: "2026-10-12", end: "2026-10-16", kind: "vakantie" },
  { title: "Studiedag", start: "2026-10-19", end: "2026-10-19", kind: "studiedag" },
  { title: "Om 12.00 uur vrij", start: "2026-12-18", end: "2026-12-18", kind: "middag" },
  { title: "Kerstvakantie", start: "2026-12-21", end: "2027-01-01", kind: "vakantie" },
  { title: "Studiedag", start: "2027-01-08", end: "2027-01-08", kind: "studiedag" },
  { title: "Studiedag", start: "2027-02-08", end: "2027-02-08", kind: "studiedag" },
  { title: "Vrij voor de voorjaarsvakantie", start: "2027-02-19", end: "2027-02-19", kind: "vrij" },
  { title: "Voorjaarsvakantie", start: "2027-02-22", end: "2027-02-26", kind: "vakantie" },
  { title: "Goede Vrijdag", start: "2027-03-26", end: "2027-03-26", kind: "vrij" },
  { title: "Meivakantie", start: "2027-04-26", end: "2027-05-07", kind: "vakantie" },
  { title: "Studiedag", start: "2027-05-10", end: "2027-05-10", kind: "studiedag" },
  { title: "Tweede Pinksterdag", start: "2027-05-17", end: "2027-05-17", kind: "vrij" },
  { title: "Studiedagen", start: "2027-06-10", end: "2027-06-11", kind: "studiedag" },
  { title: "Om 12.00 uur vrij", start: "2027-07-09", end: "2027-07-09", kind: "middag" },
  { title: "Zomervakantie", start: "2027-07-12", end: "2027-08-20", kind: "vakantie" },
];

export const news = [
  {
    date: "2026-12-14",
    title: "Schaatsen op de Brink",
    text: "De groepen 3 tot en met 8 gingen schaatsen op de ijsbaan van Winter Village op De Brink. Een gezellige schaats-val-en-glij boel, met heel veel blije gezichten. Een mooie start van de laatste schoolweek van dit kalenderjaar.",
    img: "/img/schaatsen.webp",
  },
  {
    date: "2026-12-10",
    title: "Sint op de LMS",
    text: "Sinterklaas bezocht de LMS en vierde zijn verjaardag met alle groepen in De Kuil.",
    img: "/img/kuil.webp",
  },
  {
    date: "2026-10-08",
    title: "Kinderboekenweek: 'Spot aan' op Ferri Somogyi",
    text: "Acteur Ferri Somogyi vertelde over het acteurschap. De kinderen leerden dat beroemd zijn ook een keerzijde heeft, en dat het belangrijk is om te doen wat je echt leuk vindt.",
  },
  {
    date: "2026-10-07",
    title: "Boekenmarkt op de LMS",
    text: "Kinderen verkochten hun eigen boeken in de klas, alleen met contant geld, goed voor het rekenen. Sommigen investeerden hun opbrengst meteen weer in nieuwe boeken.",
  },
  {
    date: "2026-09-30",
    title: "Opening Kinderboekenweek",
    text: "De rode loper ging uit. Kinderen en leerkrachten kwamen verkleed als hun favoriete boekenheld, en ieder uur klonk de schoolbel: vijf minuten lezen, waar je ook mee bezig was.",
  },
  {
    date: "2026-06-24",
    title: "Juffen- en meestersdag",
    text: "De dag waarop we doen alsof alle leerkrachten tegelijk jarig zijn. Na de opening in De Kuil deden de jongsten samen met de oudsten spelletjes in alle lokalen.",
  },
  {
    date: "2026-06-19",
    title: "Zomerfeest: 'Ik houd van Holland'",
    text: "Alle klassen voerden een liedje, toneelstukje of dansje op in De Kuil. De Vrienden van de LMS zorgden daarna voor de catering.",
  },
  {
    date: "2026-06-14",
    title: "Skateboardworkshop",
    text: "Een skateboardleraar gaf les aan de groepen 3 tot en met 8, met helm en kniebeschermers. Alleen maar blije gezichten.",
  },
  {
    date: "2026-06-10",
    title: "Paddentrek-excursie groep 5 en 6",
    text: "Op de fiets naar de infoschuur van het Goois Natuurreservaat, met uitleg van een boswachter over de paddentrek.",
  },
  {
    date: "2025-11-21",
    title: "Ateliers in volle gang",
    text: "Gitaar, creatieve workshops, kunstgeschiedenis, rugby, Warrior Skillz, dans en koken: drie vrijdagmiddagen lang, dankzij ouders en workshopgevers.",
  },
  {
    date: "2024-09-27",
    title: "Kamp 2024",
    text: "De groepen 5/6 en 7/8 gingen groepsdoorbroken op kamp: spelletjes in bos en duinen, sportieve parcours en natuurlijk de bonte avond.",
    img: "/img/kamp.webp",
  },
];

export const days = [
  {
    title: "Werken op eigen tempo en niveau",
    text: "Kinderen leren zelf keuzes maken en zo zelfstandig mogelijk werken, met montessorimateriaal en reguliere methodes. Wie meer uitdaging nodig heeft, krijgt verrijking of een plek in de PEERgroep.",
  },
  {
    title: "Altijd met de klas naar buiten",
    text: "Bijna elk lokaal heeft een terras. Vier pleinen, hoge bomen, een schooltuin en de heide om de hoek. Dat kinderen niet altijd met schone kleren thuiskomen, nemen we graag op de koop toe.",
  },
  {
    title: "Ateliers, koken en theater",
    text: "Een kinderkeuken waar ouders met kinderen koken, ateliers op vrijdagmiddag, culturele vorming met onze vakdocent en het Zomerfeest in ons eigen openluchttheater.",
  },
];

export const timeline = [
  { year: "1903", text: "Prof. Jacobus van Rees richt de Humanitaire School op in zijn villa Veldzicht aan de Leemkuil. Zeven leerlingen, twee leerkrachten." },
  { year: "1910", text: "Het eerste 'zestigtal' is vol. Veel aandacht voor zelfontplooiing, creatieve vakken en de natuur." },
  { year: "1924", text: "De oudste vleugel van het huidige gebouw wordt gebouwd." },
  { year: "1931", text: "Na de dood van Van Rees gaat de Larense Montessorischool aan De Leemkuil van start." },
  { year: "2006", text: "Het oudste deel van het gebouw wordt gemeentelijk monument." },
  { year: "Nu", text: "Een moderne montessorischool met 210 leerlingen. Het portret van Van Rees zit nog altijd in de portiek bij de kleuteringang." },
];

export type Member = { name: string; role: string; img: string };
export const team: Member[] = [
  { name: "Anneke van der Vaart", role: "Directeur", img: "anneke" },
  { name: "Arja van den Breevaart", role: "Leerkracht groep 1-2", img: "arja" },
  { name: "Maaike de Ruiter", role: "Leerkracht groep 1-2", img: "maaike" },
  { name: "Marloes Oudshoorn", role: "Leerkracht groep 1-2", img: "marloes" },
  { name: "Floris Millenaar", role: "Vakdocent gym, groep 7 en 1-2", img: "floris" },
  { name: "Bianca Krijger", role: "Groep 3, onderbouwcoördinator", img: "bianca" },
  { name: "Sanne Koelman", role: "Leerkracht groep 4 en 7", img: "sanne-k" },
  { name: "Maartje Hakker", role: "Leerkracht groep 5", img: "maartje" },
  { name: "Lisa Kaarsgaren", role: "Leerkracht groep 5 en 6", img: "lisa" },
  { name: "Ewout Does", role: "Groep 6, ICT-coördinator", img: "ewout" },
  { name: "Lian Koeslag", role: "Leerkracht groep 7", img: "lian" },
  { name: "Leonie Blom", role: "Groep 8, bovenbouwcoördinator", img: "leonie" },
  { name: "Sophie van Straaten", role: "Intern begeleider, groep 8", img: "sophie" },
  { name: "Koos Koopmans", role: "Vakdocent culturele vorming", img: "koos" },
  { name: "Laura Willems", role: "Onderwijsassistent", img: "laura" },
  { name: "Janny de Vries", role: "Vaste invalleerkracht", img: "janny" },
  { name: "Sanne Steenis", role: "Leerkracht", img: "sanne-s" },
  { name: "Elisa IJspeert", role: "Leerkracht", img: "elisa" },
  { name: "Cornelie Voorink", role: "Administratie", img: "cornelie" },
  { name: "Esther Mulder Kukupessy", role: "Conciërge", img: "esther" },
];

export type Doc = { title: string; group: string; file: string; year?: string; outdated?: boolean };
export const docs: Doc[] = [
  { title: "Schoolgids 2025-2026", group: "Over de school", file: "schoolgids_2025-2026__1_.pdf", year: "2025" },
  { title: "Merkkompas (visie)", group: "Over de school", file: "merkkompas_lms.pdf" },
  { title: "Schoolplan 2022-2026", group: "Over de school", file: "_schoolplan_2022-2026_ouders__2_.pdf", year: "2022", outdated: true },
  { title: "Praktische informatie voor nieuwe ouders", group: "Nieuwe ouders", file: "praktische_informatie_voor_nieuwe_ouders.pdf" },
  { title: "Zorgplan", group: "Begeleiding", file: "2011-05-11-zorgplan.pdf", year: "2011", outdated: true },
  { title: "Schoolondersteuningsprofiel 2020-2023", group: "Begeleiding", file: "schoolondersteuningsprofiel_2020-2023_lms.pdf", year: "2020", outdated: true },
  { title: "De PEERgroep, beleid voor ouders", group: "Begeleiding", file: "de_peergroep_beleid_voor_ouders.pdf" },
  { title: "Protocol hoogbegaafdheid", group: "Begeleiding", file: "beleid__hoog_begaafdheid_21-22.pdf", year: "2021", outdated: true },
  { title: "Dyslexieprotocol", group: "Begeleiding", file: "dyslexieprotocol_larense_montessorischool_versie_sept._2021.pdf", year: "2021" },
  { title: "Externe begeleiding onder schooltijd", group: "Begeleiding", file: "externe-begeleiding-van-leerlingen-onder-schooltijd.pdf" },
  { title: "Omgangs- en gedragsprotocol (Kanjertraining)", group: "Protocollen", file: "omgangs-gedragsprotocol_stichting_kanjertraining2.pdf" },
  { title: "Scheidingsprotocol", group: "Protocollen", file: "2011-05-11-scheidingsprotocol-lms.pdf", year: "2011", outdated: true },
  { title: "Meldcode huiselijk geweld en kindermishandeling", group: "Protocollen", file: "protocol_meldcode_lms_hg_en_km.pdf" },
  { title: "Luizenprotocol", group: "Protocollen", file: "luizenprotocol.pdf" },
  { title: "Brief aan ouders over de AVG", group: "Privacy", file: "brief_ouders_inzake_avg.pdf" },
];

export const faq = [
  {
    q: "Hoe meld ik mijn kind ziek?",
    a: "Graag voor 8.30 uur, met een bericht aan de leerkracht via de app of de site van Social Schools.",
    tags: "ziek afwezig social schools",
  },
  {
    q: "Hoe vraag ik verlof aan?",
    a: "Verlof vraagt u aan via Social Schools.",
    tags: "verlof vrij vakantie aanvragen",
  },
  {
    q: "Hoe laat gaat de school open?",
    a: "Iedere ochtend om 8.20 uur. U brengt uw kind tot de deur van de groep; bij de deur geven kinderen en leerkracht elkaar een hand. Na 14.45 uur bent u welkom in de klas.",
    tags: "open brengen halen ochtend",
  },
  {
    q: "Hoe werkt het overblijven (TSO)?",
    a: "Op maandag, dinsdag en donderdag voor alle groepen, op vrijdag ook voor groep 5 tot en met 8. De kinderen eten van 12.00 tot 12.15 uur bij de eigen leerkracht en spelen daarna buiten onder begeleiding van vrijwilligers. De bijdrage is € 115 per kind per jaar.",
    tags: "tso overblijven lunch eten 12 uur bijdrage",
  },
  {
    q: "Wat neemt een kleuter mee?",
    a: "Een gezond tienuurtje en drinken, een aparte trommel voor de lunch (alles met naam), passende gymschoenen en sloffen in de locker, en een plantje zonder stekels in een buitenpotje om in de klas te verzorgen. Gymmen doen de kleuters in hun ondergoed.",
    tags: "kleuter groep 1 2 gym plantje sloffen tienuurtje",
  },
  {
    q: "Wat is de vrijwillige ouderbijdrage?",
    a: "Met de ouderbijdrage betalen we extra's zoals kamp, Sinterklaas en kerst, het Zomerfeest, ateliers, filosofie, techniek- en muziekles en montessorimateriaal. De Stichting Ouderbijdragen LMS (SOM) int de bijdrage via ClubCollect, in één keer of in termijnen. Kunt u het niet betalen, dan regelt de directie vertrouwelijk een matiging.",
    tags: "ouderbijdrage som clubcollect geld betalen matiging",
  },
  {
    q: "Wat doe ik bij hoofdluis?",
    a: "Meld het op school en kam twee weken lang dagelijks met een luizenkam. Na elke vakantie controleren de luizenouders alle klassen.",
    tags: "luizen hoofdluis luizenkam",
  },
  {
    q: "Ik heb een klacht. Bij wie kan ik terecht?",
    a: "Begin bij de leerkracht, daarna de directeur. Onze interne vertrouwenspersonen zijn Maartje Hakker en Ewout Does. Daarna kunt u terecht bij een externe vertrouwenspersoon of de Landelijke Klachtencommissie.",
    tags: "klacht vertrouwenspersoon klachtenregeling",
  },
  {
    q: "Hoe denk ik mee met de school?",
    a: "Via de medezeggenschapsraad (MR): drie ouders en drie leerkrachten. De vergaderingen zijn openbaar en beginnen om 17.00 uur, in 2026-2027 op 8 december, 2 februari, 6 april en 8 juni.",
    tags: "mr medezeggenschapsraad meedenken vergadering",
  },
];

export const organisations = [
  {
    name: "Medezeggenschapsraad",
    text: "Drie ouders en drie teamleden met instemmings- en adviesrecht. Openbare vergaderingen om 17.00 uur.",
    contact: "mr@montessorilaren.nl",
  },
  {
    name: "Stichting Ouderbijdragen LMS (SOM)",
    text: "Int en beheert de vrijwillige ouderbijdrage. Voor ouders, door ouders.",
    contact: "som@montessorilaren.nl",
  },
  {
    name: "Vrienden van de LMS",
    text: "Catering bij het kerstdiner en Zomerfeest, de apparatuur in het theatertje, de poppenhoek voor de kleuters.",
    contact: "vriendenlms.nl",
  },
  {
    name: "Peuteropvang en BSO",
    text: "Peuterspeelzaal De Wirre Warre en BSO De Leemkuil in ons gebouw, verzorgd door Club Tiki Taka. 085 788 63 63.",
    contact: "clubtikitaka.nl",
  },
];
