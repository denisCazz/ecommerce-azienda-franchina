export type Category =
  | "quotidiano"
  | "sport"
  | "riproduzione"
  | "cura"
  | "cereali";

export type EnergyLevel = 1 | 2 | 3 | 4 | 5;

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  category: Category;
  level: EnergyLevel | null;
  weightKg: number;
  priceCents: number;
  image: string;
  badge?: string;
  form: "Muesli" | "Pellet" | "Mash" | "Balancer" | "Cereale";
  oatFree: boolean;
  subtitle: string;
  description: string;
  highlights: string[];
  suitedFor: string[];
  analysis: {
    energyUfc: number;
    protein: number;
    fat: number;
    fibre: number;
    ash: number;
    sugar: number;
    starch: number;
    calcium: number;
    phosphorus: number;
    magnesium: number;
    vitE: number;
  };
  ingredients: string[];
  feedMinG: number;
  feedMaxG: number;
  featured?: boolean;
};

export const categories: { id: Category | "tutti"; label: string }[] = [
  { id: "tutti", label: "Tutto il catalogo" },
  { id: "quotidiano", label: "Quotidiano" },
  { id: "sport", label: "Sport" },
  { id: "riproduzione", label: "Riproduzione" },
  { id: "cura", label: "Cura & recupero" },
  { id: "cereali", label: "Cereali Franchina" },
];

export const energyLevels: {
  level: EnergyLevel;
  title: string;
  work: string;
  description: string;
}[] = [
  {
    level: 1,
    title: "Equilibrio",
    work: "Pensione · lavoro leggero",
    description:
      "Razione calma, senza avena. Per cavalli sensibili, convalescenti o a riposo. Magnesio e triptofano per il focus, prebiotici per l’intestino.",
  },
  {
    level: 2,
    title: "Struttura",
    work: "Lavoro regolare",
    description:
      "Muesli ricco di fibre lunghe che stimolano masticazione e motilità. Energia da foraggi e cereali fioccati, non da picchi di amido.",
  },
  {
    level: 3,
    title: "Sport",
    work: "Allenamento intenso",
    description:
      "Come i mix da gara di riferimento europeo: cereali soffiato-estrusi, vitamine B per la gestione energetica, proteine nobili per il muscolo.",
  },
  {
    level: 4,
    title: "Endurance",
    work: "Sforzo aerobico prolungato",
    description:
      "Energia lenta da fibre e grassi (non da zuccheri). Elettroliti, vitamina E naturale, prebiotici. Per completo, endurance, attacchi.",
  },
  {
    level: 5,
    title: "Prestazione",
    work: "Alto livello agonistico",
    description:
      "Dettaglio da campionato: amido “smart” soffiato (digeribilità fino al 90%), esplosività controllata, complesso vitaminico da sport horse.",
  },
];

export const products: Product[] = [
  {
    slug: "equilibrio",
    name: "Franchina Equilibrio",
    shortName: "Equilibrio",
    category: "quotidiano",
    level: 1,
    weightKg: 20,
    priceCents: 2990,
    image: "/images/prodotti/bag-equilibrio.png",
    badge: "Senza avena",
    form: "Muesli",
    oatFree: true,
    subtitle: "Muesli calmo per cavalli sensibili e lavoro leggero",
    description:
      "Formulato sul modello dei mix oat-free di riferimento (Cavalor Pianissimo, Pavo Nature’s Best): niente avena, cereali fioccati ad alta digeribilità, magnesio e L-triptofano per cavalli che “scaldano”. Pre- e probiotici sostengono la flora intestinale — la base dell’immunità naturale. Ideale in pensione, riabilitazione o per il dilettante che cerca lucentezza senza nervosismo.",
    highlights: [
      "Formula senza avena",
      "Magnesio + L-triptofano",
      "Pre- e probiotici",
      "Cereali fioccati Franchina",
    ],
    suitedFor: [
      "Cavalli nervosi o “hot”",
      "Pensione e lavoro leggero",
      "Convalescenza / box rest",
      "Pony e soggetti facili di mantenimento",
    ],
    analysis: {
      energyUfc: 0.81,
      protein: 10.5,
      fat: 4.0,
      fibre: 13.5,
      ash: 7.0,
      sugar: 4.5,
      starch: 27.5,
      calcium: 0.8,
      phosphorus: 0.6,
      magnesium: 0.5,
      vitE: 300,
    },
    ingredients: [
      "Orzo fioccato di Carmagnola",
      "Crusca di frumento",
      "Bucce di soia",
      "Mais soffiato",
      "Erba medica disidratata",
      "Polpa di barbabietola",
      "Olio di lino spremuto a freddo",
      "Carbonato di magnesio",
      "Lievito Saccharomyces cerevisiae",
      "Inulina (FOS)",
      "L-triptofano",
      "Complesso vitaminico-minerale chelato",
    ],
    feedMinG: 450,
    feedMaxG: 750,
    featured: true,
  },
  {
    slug: "fibre-campo",
    name: "Franchina Fibre Campo",
    shortName: "Fibre Campo",
    category: "quotidiano",
    level: 2,
    weightKg: 20,
    priceCents: 3290,
    image: "/images/prodotti/bag-fibre.png",
    badge: "Fibre lunghe",
    form: "Muesli",
    oatFree: false,
    subtitle: "Muesli strutturato: masticazione, intestino, vitalità",
    description:
      "Ispirato alle muesli ricche di fibra di Cavalor Strucomix e St. Hippolyt Struktur E: steli lunghi che obbligano a masticare, saliva che tampona l’acidità gastrica, motilità del grosso intestino. Cereali soffiato-estrusi Franchina per un amido più solubile e meno pericoloso. Pre-, pro- e postbiotici per una flora intestinale da cavallo atleta anche a lavoro medio.",
    highlights: [
      "Fibre lunghe da foraggio piemontese",
      "Pre-, pro- e postbiotici",
      "Cereali soffiato-estrusi",
      "Vitamine del gruppo B",
    ],
    suitedFor: [
      "Cavalli in lavoro regolare",
      "Soggetti che mangiano troppo in fretta",
      "Supporto gastrico quotidiano",
      "Manto e condizione",
    ],
    analysis: {
      energyUfc: 0.86,
      protein: 12.0,
      fat: 5.5,
      fibre: 18.0,
      ash: 8.0,
      sugar: 5.5,
      starch: 16.0,
      calcium: 1.0,
      phosphorus: 0.5,
      magnesium: 0.35,
      vitE: 350,
    },
    ingredients: [
      "Erba medica in steli",
      "Fieno di prato stabile micronizzato",
      "Orzo soffiato",
      "Mais estruso",
      "Polpa di barbabietola",
      "Lino integrale",
      "Lievito e derivati (postbiotici)",
      "Olio di soia raffinato",
      "Premix sport essential",
    ],
    feedMinG: 500,
    feedMaxG: 800,
    featured: true,
  },
  {
    slug: "sport-mix",
    name: "Franchina Sport Mix",
    shortName: "Sport Mix",
    category: "sport",
    level: 3,
    weightKg: 20,
    priceCents: 3590,
    image: "/images/prodotti/bag-sport.png",
    badge: "Livello 3",
    form: "Muesli",
    oatFree: false,
    subtitle: "Allenamento intenso, tutte le discipline",
    description:
      "Il cuore della linea sport, allineato a Cavalor Perfomix e Pavo AllSports: energia disponibile, proteine ad alto valore biologico, vitamine B per il metabolismo energetico. I cereali non arrivano crudi dal silo: vengono soffiato-estrusi in azienda per raddoppiare la digeribilità dell’amido e ridurre il rischio di coliche e ulcere. Pensato per chi allena 5–6 giorni a settimana.",
    highlights: [
      "Cereali soffiato-estrusi",
      "Proteine nobili per il muscolo",
      "Sport essential multi-vitamins",
      "Adatto a tutte le discipline",
    ],
    suitedFor: [
      "Salto ostacoli e dressage agonistico",
      "Allenamento 5–6 giorni/settimana",
      "Cavalli in condizione da gara",
      "Transizione verso l’alto livello",
    ],
    analysis: {
      energyUfc: 0.9,
      protein: 12.8,
      fat: 6.5,
      fibre: 10.5,
      ash: 7.2,
      sugar: 5.0,
      starch: 28.0,
      calcium: 0.9,
      phosphorus: 0.5,
      magnesium: 0.4,
      vitE: 400,
    },
    ingredients: [
      "Avena nera Franchina",
      "Orzo soffiato",
      "Mais estruso",
      "Farina di soia tostata",
      "Erba medica",
      "Lino",
      "Melasso di canna (basso dosaggio)",
      "Olio di soia",
      "Complesso vitaminico B + E naturale",
      "Chelati di zinco, rame, manganese",
    ],
    feedMinG: 500,
    feedMaxG: 800,
    featured: true,
  },
  {
    slug: "endurance",
    name: "Franchina Endurance",
    shortName: "Endurance",
    category: "sport",
    level: 4,
    weightKg: 20,
    priceCents: 3990,
    image: "/images/prodotti/bag-endurance.png",
    badge: "Energia lenta",
    form: "Muesli",
    oatFree: false,
    subtitle: "Sforzo aerobico: completo, endurance, attacchi",
    description:
      "Come Pavo Performance e Cavalor Endurix: l’energia per lo sforzo prolungato arriva da fibre digeribili e grassi, non da picchi di zucchero. Meno “hot”, più autonomia. Magnesio, sodio e potassio per reintegrare il sudore; vitamina E naturale e antiossidanti per proteggere il muscolo. Il cavallo resta lucido alla fine del percorso.",
    highlights: [
      "Energia da fibre e grassi",
      "Elettroliti nel mangime",
      "Vitamina E naturale",
      "Non scalda i soggetti reattivi",
    ],
    suitedFor: [
      "Endurance e completo",
      "Attacchi e lavoro di campagna",
      "Cavalli che “scaldano” con i mix da salto",
      "Sessioni lunghe e sudorazione intensa",
    ],
    analysis: {
      energyUfc: 0.94,
      protein: 13.2,
      fat: 9.0,
      fibre: 12.0,
      ash: 8.5,
      sugar: 6.0,
      starch: 22.0,
      calcium: 0.9,
      phosphorus: 0.45,
      magnesium: 0.7,
      vitE: 500,
    },
    ingredients: [
      "Polpa di barbabietola",
      "Orzo soffiato",
      "Avena nera",
      "Erba medica",
      "Olio di lino e soia",
      "Lievito di birra",
      "Cloruro di sodio",
      "Ossido di magnesio",
      "Tocoferoli naturali (vit. E)",
      "CellProtect (antiossidanti)",
    ],
    feedMinG: 600,
    feedMaxG: 800,
    featured: true,
  },
  {
    slug: "prestazione",
    name: "Franchina Prestazione",
    shortName: "Prestazione",
    category: "sport",
    level: 5,
    weightKg: 20,
    priceCents: 4490,
    image: "/images/prodotti/bag-prestazione.png",
    badge: "Alto livello",
    form: "Muesli",
    oatFree: false,
    subtitle: "Esplosività controllata per il cavallo da campionato",
    description:
      "Il riferimento interno a Cavalor Superforce: livello 5, per chi gareggia sul serio. Amido “smart” reso solubile dal soffiatura/estrusione (fino al 90% di gelatinizzazione): energia pronta, transito più sicuro, meno picchi glicemici. Complesso B per la gestione dell’energia muscolare. Pochi chili, massima densità nutritiva — il dettaglio che fa la differenza in batteria e nel round decisivo.",
    highlights: [
      "Amido smart soffiato/estruso",
      "Densità energetica da gara",
      "Vitamine B ad alto dosaggio",
      "Per CSI / completi / corse",
    ],
    suitedFor: [
      "Cavalli da alto livello",
      "Sforzo esplosivo e anaerobico",
      "Periodo di gare ravvicinate",
      "Atleti con fabbisogno extra",
    ],
    analysis: {
      energyUfc: 0.97,
      protein: 12.5,
      fat: 6.0,
      fibre: 10.0,
      ash: 6.5,
      sugar: 4.0,
      starch: 30.5,
      calcium: 0.7,
      phosphorus: 0.6,
      magnesium: 0.3,
      vitE: 450,
    },
    ingredients: [
      "Mais soffiato",
      "Orzo estruso",
      "Avena nera selezionata",
      "Farina di soia tostata",
      "Olio di soia",
      "Lino micronizzato",
      "Premix sport level 5",
      "Chelati organici",
      "Biotina, colina, acido folico",
    ],
    feedMinG: 500,
    feedMaxG: 800,
    featured: true,
  },
  {
    slug: "dressage-focus",
    name: "Franchina Dressage Focus",
    shortName: "Dressage Focus",
    category: "sport",
    level: 3,
    weightKg: 20,
    priceCents: 4190,
    image: "/images/prodotti/bag-dressage.png",
    badge: "Basso NSC",
    form: "Muesli",
    oatFree: true,
    subtitle: "Concentrazione, elasticità, basso amido",
    description:
      "Per il cavallo da dressage e per chi cerca lucido mentale: NSC contenuto, niente avena, oli e fibre come fonte energetica. Magnesio, triptofano e vitamine B in profilo da lavoro in raccolto. Ispirato alle linee “cool energy” di Saracen e Spillers: potenza senza fuoco, manto da piazza d’onore.",
    highlights: [
      "Senza avena, NSC controllato",
      "Oli per elasticità muscolare",
      "Focus e rilassamento",
      "Manto da concorso",
    ],
    suitedFor: [
      "Dressage e lavoro in raccolta",
      "Cavalli reattivi in gara",
      "Soggetti sensibili all’amido",
      "Show e presentazione",
    ],
    analysis: {
      energyUfc: 0.88,
      protein: 13.0,
      fat: 8.5,
      fibre: 14.0,
      ash: 7.8,
      sugar: 4.2,
      starch: 14.0,
      calcium: 0.85,
      phosphorus: 0.5,
      magnesium: 0.55,
      vitE: 480,
    },
    ingredients: [
      "Polpa di barbabietola",
      "Erba medica",
      "Orzo fioccato",
      "Olio di lino",
      "Olio di soia",
      "Lino integrale",
      "Magnesio",
      "L-triptofano",
      "Lievito e FOS",
      "Biotina ad alto dosaggio",
    ],
    feedMinG: 450,
    feedMaxG: 750,
  },
  {
    slug: "fattrice",
    name: "Franchina Fattrice",
    shortName: "Fattrice",
    category: "riproduzione",
    level: null,
    weightKg: 20,
    priceCents: 3790,
    image: "/images/prodotti/bag-fattrice.png",
    badge: "Studio",
    form: "Muesli",
    oatFree: false,
    subtitle: "Gravidanza, allattamento, fertilità",
    description:
      "Linea stud, sul livello di Cavalor Probreed e Pavo Podo Lac. Rapporto Ca:P calibrato, rame-zinco-manganese chelati per lo scheletro del puledro, lisina e proteine per il latte. Vitamina E per la fertilità. Da usare dall’ultimo terzo di gravidanza fino allo svezzamento.",
    highlights: [
      "Ca:P ottimale per lo scheletro",
      "Chelati Cu-Zn-Mn",
      "Lisina e proteine per il latte",
      "Vitamina E per la fertilità",
    ],
    suitedFor: [
      "Fattrici ultimo terzo",
      "Allattamento",
      "Riproduzione e flushing",
      "Giumente magre da recuperare",
    ],
    analysis: {
      energyUfc: 0.92,
      protein: 16.0,
      fat: 6.0,
      fibre: 11.0,
      ash: 8.0,
      sugar: 5.5,
      starch: 22.0,
      calcium: 1.2,
      phosphorus: 0.7,
      magnesium: 0.35,
      vitE: 400,
    },
    ingredients: [
      "Orzo fioccato",
      "Farina di soia",
      "Erba medica",
      "Mais estruso",
      "Lino",
      "Carbonato di calcio",
      "Fosfato monocalcico",
      "Chelati Cu-Zn-Mn",
      "Vitamina E e selenio organico",
    ],
    feedMinG: 500,
    feedMaxG: 800,
  },
  {
    slug: "puledro",
    name: "Franchina Puledro",
    shortName: "Puledro",
    category: "riproduzione",
    level: null,
    weightKg: 20,
    priceCents: 3890,
    image: "/images/prodotti/bag-puledro.png",
    form: "Muesli",
    oatFree: false,
    subtitle: "Crescita armoniosa, articolazioni, muscolo",
    description:
      "Dal divezzo ai tre anni. Proteine ad alto valore, lisina, rame e zinco per cartilagine e osso — la filosofia Podo / Gro ’N Win, applicata ai cereali di Carmagnola. Energia sufficiente a crescere senza appesantire né “bruciare” i soggetti precoci. Pellet teneri + fiocchi per l’appetibilità dei puledri difficili.",
    highlights: [
      "Lisina e proteine da crescita",
      "Supporto osteo-articolare",
      "Appetibilità elevata",
      "Svezzamento → 36 mesi",
    ],
    suitedFor: [
      "Puledri divezzi",
      "Yearling e due anni",
      "Soggetti in accrescimento",
      "Aste e presentazione",
    ],
    analysis: {
      energyUfc: 0.93,
      protein: 16.5,
      fat: 5.5,
      fibre: 10.5,
      ash: 8.2,
      sugar: 5.0,
      starch: 24.0,
      calcium: 1.15,
      phosphorus: 0.7,
      magnesium: 0.3,
      vitE: 350,
    },
    ingredients: [
      "Orzo fioccato",
      "Mais soffiato",
      "Farina di soia",
      "Erba medica",
      "Siero e lievito",
      "Lino",
      "Complesso Podo-like (Cu, Zn, Mn, Ca, P)",
      "Vitamine A-D-E",
    ],
    feedMinG: 400,
    feedMaxG: 700,
  },
  {
    slug: "senior-comfort",
    name: "Franchina Senior Comfort",
    shortName: "Senior Comfort",
    category: "cura",
    level: 1,
    weightKg: 15,
    priceCents: 2990,
    image: "/images/prodotti/bag-senior.png",
    badge: "Facile da masticare",
    form: "Mash",
    oatFree: true,
    subtitle: "Anziani, denti delicati, condizione",
    description:
      "Come Spillers Senior Super-Mash e Pavo 18Plus: si bagna in pochi minuti, diventa un pastone morbido per chi non mastica più il fieno. Fibre digeribili, omega-3, prebiotici. Proteine di qualità per non perdere muscolo. Sostituisce in parte il foraggio quando i denti non bastano più.",
    highlights: [
      "Si bagna in 5 minuti",
      "Sostituisce parte del fieno",
      "Omega-3 e prebiotici",
      "Mantiene il muscolo",
    ],
    suitedFor: [
      "Cavalli over 18",
      "Problemi dentali",
      "Dimagrimento senile",
      "Recupero di condizione",
    ],
    analysis: {
      energyUfc: 0.84,
      protein: 14.0,
      fat: 6.5,
      fibre: 16.0,
      ash: 8.0,
      sugar: 6.0,
      starch: 12.0,
      calcium: 1.0,
      phosphorus: 0.5,
      magnesium: 0.4,
      vitE: 400,
    },
    ingredients: [
      "Polpa di barbabietola micronizzata",
      "Erba medica",
      "Lino estruso",
      "Crusca",
      "Olio di lino",
      "Lievito",
      "Premix senior (articolazioni + denti)",
    ],
    feedMinG: 400,
    feedMaxG: 800,
  },
  {
    slug: "mash-recupero",
    name: "Franchina Mash Recupero",
    shortName: "Mash Recupero",
    category: "cura",
    level: null,
    weightKg: 15,
    priceCents: 2790,
    image: "/images/prodotti/bag-mash.png",
    badge: "Post-lavoro",
    form: "Mash",
    oatFree: false,
    subtitle: "Idratazione, glicogeno, flora intestinale",
    description:
      "Il rituale da scuderia di alto livello, come Cavalor Mash & Mix e St. Hippolyt Irish Mash: lino, crusca, elettroliti, appetibilità straordinaria. Si prepara con acqua calda o tiepida. Dopo il lavoro, in viaggio, in convalescenza o semplicemente il mercoledì della stalla. Ricostituisce i liquidi e accende l’appetito dei difficili.",
    highlights: [
      "Lino e crusca",
      "Elettroliti",
      "Preparazione rapida",
      "Appetibilità da premio",
    ],
    suitedFor: [
      "Dopo allenamento e gara",
      "Viaggi e concorsi",
      "Cavalli inappetenti",
      "Supporto digestivo",
    ],
    analysis: {
      energyUfc: 0.8,
      protein: 12.0,
      fat: 5.0,
      fibre: 12.5,
      ash: 7.5,
      sugar: 6.5,
      starch: 18.0,
      calcium: 0.7,
      phosphorus: 0.5,
      magnesium: 0.35,
      vitE: 200,
    },
    ingredients: [
      "Crusca di frumento",
      "Lino integrale",
      "Orzo fioccato",
      "Polpa di barbabietola",
      "Melasso",
      "Cloruro di sodio",
      "Elettroliti (Na, K, Cl, Mg)",
      "Erbe aromatiche",
    ],
    feedMinG: 250,
    feedMaxG: 500,
  },
  {
    slug: "balancer-oro",
    name: "Franchina Balancer Oro",
    shortName: "Balancer Oro",
    category: "cura",
    level: null,
    weightKg: 20,
    priceCents: 5990,
    image: "/images/prodotti/bag-balancer.png",
    badge: "Concentrato",
    form: "Balancer",
    oatFree: true,
    subtitle: "Vitamine e minerali da élite, in pochi etti al giorno",
    description:
      "Il gesto più “Cavalor / Spillers Gro ’N Win / Pavo Vital” del catalogo: un balancer per chi vive di fieno ottimo e non vuole cereali extra. Basso amido, niente frumento né melasso. Oligoelementi chelati, biotina, vitamina E. 200–400 g/giorno coprono il fabbisogno di un cavallo a foraggio. Per grassi facili, metabolici, o razioni “solo fieno” di qualità.",
    highlights: [
      "Basso amido, senza melasso",
      "Chelati organici",
      "200–400 g/giorno",
      "Per razioni a base foraggio",
    ],
    suitedFor: [
      "Cavalli facili di mantenimento",
      "Insulino-resistenti / laminiti (vet)",
      "Integrazione del solo fieno",
      "Pony e soggetti a dieta",
    ],
    analysis: {
      energyUfc: 0.7,
      protein: 25.0,
      fat: 5.0,
      fibre: 12.0,
      ash: 18.0,
      sugar: 4.0,
      starch: 8.0,
      calcium: 3.0,
      phosphorus: 1.5,
      magnesium: 0.8,
      vitE: 1500,
    },
    ingredients: [
      "Farina di soia tostata",
      "Lino",
      "Erba medica",
      "Lievito",
      "Premix vitaminico-minerale concentrato",
      "Chelati",
      "Biotina",
      "Selenio organico",
    ],
    feedMinG: 100,
    feedMaxG: 250,
  },
  {
    slug: "avena-nera",
    name: "Avena Nera Carmagnola",
    shortName: "Avena Nera",
    category: "cereali",
    level: null,
    weightKg: 20,
    priceCents: 1690,
    image: "/images/prodotti/bag-avena.png",
    badge: "Filiera propria",
    form: "Cereale",
    oatFree: false,
    subtitle: "La nostra avena, pulita, stoccata, tracciata",
    description:
      "Non è un mangime composto: è il cereale che ha fatto la reputazione dei silos Franchina. Avena nera coltivata nei fondi mappati di Carmagnola, essiccata e stoccata in azienda 4.0. Peso ettolitrico elevato, bassa impurità, lotti tracciati. Da usare sotto consiglio del nutrizionista, in aggiunta a un balancer — mai come unica razione.",
    highlights: [
      "Coltivata e stoccata in azienda",
      "Lotti tracciati",
      "Pulizia industriale",
      "Da abbinare a Balancer Oro",
    ],
    suitedFor: [
      "Scuderie che formulano in casa",
      "Integrazione energetica mirata",
      "Cavalli da corsa (con consulenza)",
      "Chi vuole la filiera corta vera",
    ],
    analysis: {
      energyUfc: 0.85,
      protein: 10.5,
      fat: 4.8,
      fibre: 12.0,
      ash: 3.2,
      sugar: 1.2,
      starch: 40.0,
      calcium: 0.1,
      phosphorus: 0.35,
      magnesium: 0.12,
      vitE: 15,
    },
    ingredients: ["Avena nera 100% Società Agricola Franchina, Carmagnola (TO)"],
    feedMinG: 200,
    feedMaxG: 600,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeatured() {
  return products.filter((p) => p.featured);
}

export function getRelated(product: Product, limit = 3) {
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const cat = Number(b.category === product.category) - Number(a.category === product.category);
      if (cat !== 0) return cat;
      return Number(b.level === product.level) - Number(a.level === product.level);
    })
    .slice(0, limit);
}

export const categoryLabels: Record<Category, string> = {
  quotidiano: "Quotidiano",
  sport: "Sport",
  riproduzione: "Riproduzione",
  cura: "Cura & recupero",
  cereali: "Cereali Franchina",
};
