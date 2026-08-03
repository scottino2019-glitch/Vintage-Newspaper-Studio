import { NewspaperProject } from '../types';

export const PRESET_TEMPLATES: NewspaperProject[] = [
  {
    id: 'shanghai-chronicle',
    name: 'The Shanghai Chronicle (Richiesta Utente)',
    texture: 'yellowed-1920',
    gridColumns: '3-col-asym',
    maxWidth: '1100px',
    masthead: {
      title: 'THE SHANGHAI CHRONICLE',
      subtitle: 'IL GIORNALE INDIPENDENTE DEGLI EXPATRIATI E DELLE CRONACHE ORIENTALI',
      metaText: 'ANNO CVI - N. 142 — PECHINO, OGGI — PREZZO: 5 CASH',
      issueNo: 'N. 142',
      dateText: '3 AGOSTO 1926',
      priceText: '5 CASH',
      titleFont: 'cinzel',
      titleFontSize: '3.8rem',
      titleColor: '#111111',
      letterSpacing: '-1px',
      borderStyle: 'double-heavy'
    },
    blocks: [
      {
        id: 'block-1',
        type: 'article_principal',
        kicker: '✦ REPORTAGE DA HONG KONG',
        title: "L'Impero si piega alla geomanzia: i grattacieli forati di Hong Kong",
        subtitle: 'I colossi di cemento sventrati al centro per consentire il passaggio ancestrale dei draghi montani',
        pullQuote: 'Ostruire questo antico tragitto attirerebbe un collasso finanziario catastrofico sulle compagnie.',
        content: `A Hong Kong l'architettura moderna non risponde solo alle leggi della fisica, ma si sottomette cecamente a quelle del destino. Sulla costa, colossi di cemento e vetro vengono deliberatamente sventrati al centro per lasciare varchi enormi denominati "Porte dei Draghi".

Secondo i maestri del Feng Shui, i draghi che risiedono tra le vette montuose devono poter scendere liberamente verso le acque del mare per abbeverarsi. Ostruire questo antico tragitto attirerebbe un collasso finanziario catastrofico sulle compagnie proprietarie degli stabili.`,
        colSpan: 2,
        hasDropCap: true,
        dropCapFont: 'cinzel',
        titleFont: 'cinzel',
        bodyFont: 'playfair',
        titleSize: '2xl'
      },
      {
        id: 'block-2',
        type: 'article_calligraphy',
        kicker: '❖ CULTURA E LINGUISTICA',
        title: 'Il paradosso del cavallo-tigre',
        subtitle: 'Origine etimologica di una bizzarra metafora cinese',
        content: `Un'espressione che unisce due predatori per definire la noncuranza. La bizzarra combinazione linguistica nasce dalla storia di un pittore distratto che, avendo dipinto una testa di tigre su un corpo di cavallo, causò la morte dei figli incapaci ormai di distinguere il pericolo dalla docilità. Oggi l'idioma vive nel gergo comune per indicare qualcosa fatto in modo grossolano o "così così".`,
        colSpan: 1,
        calligraphyChar: '马虎',
        calligraphyRt: 'mǎ·hū',
        calligraphyFont: 'zhi-mang-xing',
        calligraphyColor: '#8c1d1d',
        calligraphySize: 'lg',
        calligraphyFloat: 'left',
        titleFont: 'cinzel',
        bodyFont: 'playfair',
        titleSize: 'md'
      },
      {
        id: 'block-3',
        type: 'article_boxed',
        kicker: '【 NOTIZIA STRAORDINARIA 】',
        title: '† Il Tabù del Suono e della Tetrafobia',
        subtitle: 'La numerologia orientale elimina i quarti piani dagli edifici',
        content: `La paura del numero quattro in Oriente è un fenomeno totale. La parola che lo designa suona in modo quasi identico al termine "morte". Questo paradosso acustico ha spinto gli ingegneri a eliminare i tasti dei quarti piani dagli ascensori di ospedali, alberghi e uffici di tutta la nazione, saltando direttamente dal tre al cinque.`,
        colSpan: 1,
        calligraphyChar: '四',
        calligraphyRt: 'sì',
        calligraphyFont: 'zhi-mang-xing',
        calligraphyColor: '#8c1d1d',
        calligraphySize: 'md',
        boxBgColor: '#ebe2c7',
        boxBorderColor: '#111111',
        titleColor: '#8c1d1d',
        titleFont: 'cinzel',
        bodyFont: 'playfair',
        titleSize: 'sm'
      },
      {
        id: 'block-4',
        type: 'article_principal',
        kicker: 'DISPACCI INTERNAZIONALI',
        title: 'La diplomazia dei panda giganti',
        subtitle: 'Proprietà statale e prestiti internazionali da un milione di dollari',
        content: `Pochi sanno che ogni singolo esemplare di panda gigante esistente sul pianeta Terra è legalmente di proprietà dello Stato cinese. Gli zoo sparsi per il globo firmano contratti di locazione onerosi da un milione di dollari l'anno. Qualsiasi cucciolo nasca in territorio straniero deve essere tassativamente restituito alla Cina non appena superata l'infanzia.`,
        colSpan: 1,
        titleFont: 'cinzel',
        bodyFont: 'playfair',
        titleSize: 'md'
      },
      {
        id: 'block-5',
        type: 'article_photo',
        kicker: 'ISTANTANEA D\'EPOCA',
        title: 'Il Porto delle Giunche Imperiale',
        content: 'Scatto fotografico originale scattato sul fiume Huangpu all\'alba delle prime traversate a vapore.',
        imageUrl: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'Il porto di Shanghai nel 1924 prima dei moderni grattacieli.',
        imageFilter: 'sepia',
        colSpan: 1
      }
    ]
  },

  {
    id: 'gazzetta-roma',
    name: 'La Gazzetta d\'Italia (1912)',
    texture: 'parchment',
    gridColumns: '4-col-equal',
    maxWidth: '1150px',
    masthead: {
      title: 'LA GAZZETTA D\'ITALIA',
      subtitle: 'GIORNALE POLITICO SCIENTIFICO E LETTERARIO DEL REGNO',
      metaText: 'ANNO XXIII - N. 289 — ROMA, LUNEDÌ 14 OTTOBRE 1912 — CENTESIMI 5',
      issueNo: 'N. 289',
      dateText: '14 OTTOBRE 1912',
      priceText: 'CENT. 5',
      titleFont: 'unifraktur',
      titleFontSize: '4.5rem',
      titleColor: '#1a1816',
      letterSpacing: '0px',
      borderStyle: 'star-ornament'
    },
    blocks: [
      {
        id: 'g-1',
        type: 'article_principal',
        title: 'INVENZIONE DEL TELEGRAFO SENZA FILI SULLE NAVI',
        subtitle: 'Guglielmo Marconi presenta l\'esperimento definitivo al Ministero delle Poste',
        content: `Dalle ultime notizie giunte ieri sera presso la nostra redazione, gli esperimenti radioelettrici eseguiti a bordo dell'incrociatore Carlo Alberto hanno dato esito trionfale. Le onde hertziane hanno varcato le montagne ed i mari giungendo fino alla Manica senza incontrare ostacoli.

Il Re e la Regina hanno inviato un messaggio di vivo compiacimento all'illustre inventore bolognese, il cui genio onora l'Italia nel mondo intero.`,
        colSpan: 2,
        hasDropCap: true,
        dropCapFont: 'cinzel',
        titleFont: 'cinzel',
        bodyFont: 'cormorant',
        titleSize: '2xl',
        borderRight: true,
        borderBottom: true
      },
      {
        id: 'g-2',
        type: 'article_photo',
        title: 'La Nuova Galleria Colonna',
        content: 'Inaugurato il salone centrale alla presenza del Sindaco di Roma.',
        imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80',
        imageCaption: 'Uno scorcio dei nuovi portici romani di inizio secolo.',
        imageFilter: 'grayscale-high',
        colSpan: 1,
        borderRight: true,
        borderBottom: true
      },
      {
        id: 'g-3',
        type: 'article_advert',
        title: 'ELISIR CHINA BISLERI',
        subtitle: 'Ricostituente insuperabile del sangue e dei nervi',
        content: 'Approvato dalle primarie accademie mediche. Indispensabile nelle convalescenze, nei dolori di stomaco e nei deperimenti organici.',
        adBadge: '★★ BREVETTO REALE ★★',
        adCallToAction: 'In vendita in tutte le migliori farmacie ed erboristerie del Regno.',
        colSpan: 1,
        borderBottom: true
      },
      {
        id: 'g-4',
        type: 'article_boxed',
        title: '⚡ ULTIMISSIMA ORA DALLA CAPITALE',
        content: 'Apertura straordinaria della linea tramviaria elettrica tra Piazza Venezia e la Stazione Termini. La cittadinanza è invitata a prestare la massima attenzione durante l\'attraversamento dei binari.',
        colSpan: 2,
        boxBgColor: '#ebe2c7',
        boxBorderColor: '#8c1d1d',
        titleColor: '#8c1d1d',
        titleFont: 'cinzel',
        bodyFont: 'cormorant',
        titleSize: 'md',
        borderBottom: true
      }
    ]
  },

  {
    id: 'pravda-imperial',
    name: 'Санкт-Петербургскія Вѣдомости (1905 - Russo Corsivo)',
    texture: 'dark-aged',
    gridColumns: '3-col-equal',
    maxWidth: '1100px',
    masthead: {
      title: 'САНКТ-ПЕТЕРБУРГСКІЯ ВѢДОМОСТИ',
      subtitle: 'ИМПЕРАТОРСКАЯ ГАЗЕТА ПОЛИТИЧЕСКАЯ И ЛИТЕРАТУРНАЯ',
      metaText: 'ГОДЪ 185-й — № 312 — С.-ПЕТЕРБУРГЪ, 1905 — ЦѢНА 3 КОПѢЙКИ',
      issueNo: '№ 312',
      dateText: '12 НОЯБРЯ 1905',
      priceText: '3 КОП.',
      titleFont: 'playfair',
      titleFontSize: '3.5rem',
      titleColor: '#141210',
      letterSpacing: '0px',
      borderStyle: 'classic-triple'
    },
    blocks: [
      {
        id: 'p-1',
        type: 'article_calligraphy',
        title: 'Письмо из Царского Села',
        content: `Вчера Его Императорское Величество изволил принять дипломатический корпус в Александровском дворце. Беседа касалась вопросов укрепления сухопутных границ и строительства новых железных дорог на Севере.`,
        colSpan: 2,
        calligraphyChar: 'Правда и Честь',
        calligraphyRt: 'Pravda i Chest',
        calligraphyFont: 'marck-script',
        calligraphyColor: '#7a1c1c',
        calligraphySize: 'lg',
        calligraphyFloat: 'left',
        titleFont: 'playfair',
        bodyFont: 'cormorant',
        titleSize: 'xl',
        hasDropCap: true,
        dropCapFont: 'playfair',
        borderRight: true,
        borderBottom: true
      },
      {
        id: 'p-2',
        type: 'article_boxed',
        title: '📜 Русская Поэзия и Рукопись',
        content: `Рукописные заметки и стихотворные эпиграммы в литературных салонах столицы стали неотъемлемой частью общественной жизни. Поэты пишут быстрым беглым почерком на пергаменте.`,
        colSpan: 1,
        calligraphyChar: 'Санкт-Петербургъ',
        calligraphyRt: 'St. Petersburg Script',
        calligraphyFont: 'bad-script',
        calligraphyColor: '#111111',
        calligraphySize: 'md',
        boxBgColor: '#e0d5b7',
        boxBorderColor: '#111111',
        titleFont: 'playfair',
        bodyFont: 'cormorant',
        titleSize: 'sm',
        borderBottom: true
      }
    ]
  }
];
