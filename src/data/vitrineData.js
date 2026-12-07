export const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#architecture', label: 'Architecture' },
  { href: '#oranger', label: 'Oranger' },
  { href: '#services', label: 'Services' },
  { href: '#reserve', label: 'The Reserve' },
  { href: '#lab', label: 'The Lab', live: true },
  { href: '#story', label: 'Sanctuary' }
];

export const ZEMZAMI_TIMELINE = [
  {
    id: '1960',
    year: '1957 – 1960',
    region: 'Tamanar • Souss',
    title: 'Les racines dans le Souss',
    summary:
      'Garde forestier à Tamanar, Abdelkébir Zemzami se passionne pour les abeilles au cœur des collines de thym sauvage. Il s’initie à l’apiculture moderne et pose dès 1960 les bases d’une maison familiale dédiée au miel pur.'
  },
  {
    id: 'transhumance',
    year: 'Années 60',
    region: 'Le Gharb & Le Rif',
    title: 'La transhumance des ruches',
    summary:
      'La famille s’installe dans la région du Gharb, grand bassin apicole riche en vergers d’agrumes et forêts d’eucalyptus, et pratique la transhumance des colonies au fil des floraisons entre le Souss, le Gharb et le Rif.'
  },
  {
    id: '1969',
    year: '1969',
    region: 'Tout le Maroc',
    title: 'Naissance officielle de ZEMZAMI',
    summary:
      'Lancement officiel de la marque ZEMZAMI et démocratisation du miel dans les foyers marocains grâce au pot iconique au couvercle rouge, devenu un repère familier dans les épiceries du Royaume.'
  },
  {
    id: '1987',
    year: '1987 – 2000',
    region: 'Témara • ONSSA',
    title: 'Maîtrise de la ruche à l’atelier',
    summary:
      'Fabrication de ruches modernes dès 1987 puis structuration de l’unité de conditionnement à Témara (Zone Industrielle Massira I), sous autorisation sanitaire ONSSA MA M.3.8.13, pour garantir une traçabilité rigoureuse.'
  },
  {
    id: '2026',
    year: 'Aujourd’hui',
    region: 'Gamme 2026',
    title: 'Plus de 65 ans sur la table marocaine',
    summary:
      'De père en fils, ZEMZAMI accompagne chaque instant de la journée avec ses miels authentiques (Oranger, Thym, Eucalyptus, Toutes Fleurs, Gingembre, Petit Abi) et son Thé vert 4011 qualité Chaara.'
  }
];

export const ZEMZAMI_HERITAGE_FACTS = [
  { value: '+65 ans', label: 'Savoir-faire familial depuis 1960' },
  { value: '3 terroirs', label: 'Transhumance Souss, Gharb & Rif' },
  { value: 'ONSSA', label: 'Autorisation sanitaire MA M.3.8.13' }
];

export const ARCHITECTURE_PILLARS = [
  {
    id: 'extraction',
    icon: 'FlaskConical',
    title: 'Cold-Centrifuge Extraction',
    description:
      'Spun gently below 35°C (natural hive temperature). Never pasteurized or heated, preserving living enzymes like invertase and glucose oxidase.'
  },
  {
    id: 'nmr',
    icon: 'ShieldCheck',
    title: 'NMR Authenticity Tested',
    description:
      'Every batch undergoes Nuclear Magnetic Resonance (NMR) testing to certify zero corn syrup, zero beet sugar, and 100% botanical nectar authenticity.'
  },
  {
    id: 'terroir',
    icon: 'MapPin',
    title: 'Monofloral Terroir',
    description:
      'Hives situated in remote, pesticide-free sanctuaries where bees forage exclusively on orange blossom, Sidr, Acacia, and mountain lavender.'
  },
  {
    id: 'ethical',
    icon: 'Clock',
    title: 'Ethical Beekeeping',
    description:
      'Minimum 40% of golden honey is permanently reserved for the colony during winter months, fostering vigorous and long-lived bee lineages.'
  }
];

export const SERVICES_LIST = [
  {
    id: 'terroirs',
    icon: 'Home',
    title: 'Terroirs & Récoltes du Maroc',
    description:
      'Sélection rigoureuse des floraisons emblématiques du Royaume — fleur d’oranger du Gharb, thym sauvage de l’Atlas et forêts d’eucalyptus — dans le respect des saisons.',
    features: [
      'Origine florale sélectionnée par récolte',
      'Miels 100 % purs et sans sucre ajouté',
      'Respect des abeilles et des ruches locales'
    ]
  },
  {
    id: 'qualite',
    icon: 'Gift',
    badge: 'Depuis 1960',
    featured: true,
    title: 'Conditionnement & Qualité ONSSA',
    description:
      'Un savoir-faire familial allié à un contrôle qualité exigeant, sous autorisation sanitaire ONSSA MA M.3.8.13, pour garantir la pureté de chaque pot Zemzami.',
    features: [
      'Autorisation sanitaire ONSSA MA M.3.8.13',
      'Formats adaptés : Verre, Boîte Métal & PET',
      'Traçabilité complète du rucher jusqu’au pot'
    ]
  },
  {
    id: 'table',
    icon: 'Utensils',
    title: 'Pour la Table & la Gastronomie',
    description:
      'Du petit-déjeuner en famille aux pâtisseries marocaines traditionnelles, nos miels et notre thé vert 4011 accompagnent les instants authentiques du quotidien.',
    features: [
      'Gamme complète de 125 g jusqu’à 900 g',
      'Miel au gingembre et Petit Abi pour enfants',
      'Thé Vert de Chine 4011 qualité Chaara'
    ]
  }
];

export const RESERVE_CATEGORIES = [
  'All Vintages',
  'Moroccan Heritage',
  'Medicinal',
  'Floral'
];

export const RESERVE_VINTAGES = [
  {
    id: 'zemzami-oranger',
    category: 'Moroccan Heritage',
    origin: 'Gharb Citrus Orchards • Depuis 1960',
    title: "ZEMZAMI Miel d'Oranger",
    badge: '★ Flagship Heritage',
    darkBadge: true,
    batch: 'Batch #ZM-60',
    modalTopic: "ZEMZAMI Miel d'Oranger Reserve",
    image: '/assets/jar_and_dipper.jpg',
    description:
      'Iconic Moroccan orange-blossom harvest since 1960. Luminous amber clarity, fragrant zhar citrus blossom aroma, and silky floral sweetness.'
  },
  {
    id: 'wild-sidr',
    category: 'Medicinal',
    origin: 'Atlas High Peaks',
    title: 'Wild Mountain Sidr',
    badge: 'High Potency',
    darkBadge: false,
    batch: 'Batch #SD-14',
    modalTopic: 'Wild Mountain Sidr Reserve',
    image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=500&q=80',
    description:
      'Harvested from ancient mountain Lote trees. Dense butterscotch body with extraordinary therapeutic antibacterial potency.'
  },
  {
    id: 'royal-acacia',
    category: 'Floral',
    origin: 'Piedmont Sanctuaries',
    title: 'Royal Acacia Gold',
    badge: 'Light & Floral',
    darkBadge: false,
    batch: 'Batch #AC-08',
    modalTopic: 'Royal Acacia Gold Reserve',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=500&q=80',
    description:
      'Silky, crystal-clear sweetness with gentle jasmine aroma and a high natural fructose profile that stays fluid indefinitely.'
  },
  {
    id: 'manuka-mgo',
    category: 'Medicinal',
    origin: 'East Cape New Zealand',
    title: 'Manuka Reserve MGO 850+',
    badge: 'MGO 850+ Bio-Active',
    darkBadge: false,
    batch: 'Batch #MN-20',
    modalTopic: 'Manuka Reserve MGO 850+',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=500&q=80',
    description:
      'Rare wild tea-tree harvest. Certified bio-active with remarkable immune support and deep caramelized herbal finish.'
  }
];

export const TERROIR_PROFILES = {
  oranger: {
    key: 'oranger',
    label: 'Zemzami',
    subtitle: 'Orange Blossom',
    name: "ZEMZAMI Miel d'Oranger",
    color: '#f59e0b',
    density: '1.44 g/cm³',
    moisture: '14.9%',
    mgo: '310+ mg/kg',
    diastase: '32.0 DN',
    potency: 93,
    notes: ['Orange Blossom (Zhar)', 'Golden Citrus Nectar', 'Silky Floral Finish']
  },
  sidr: {
    key: 'sidr',
    label: 'Sidr',
    subtitle: 'Medicinal',
    name: 'Wild Mountain Sidr',
    color: '#b45309',
    density: '1.46 g/cm³',
    moisture: '14.1%',
    mgo: '650+ mg/kg',
    diastase: '38.0 DN',
    potency: 96,
    notes: ['Butterscotch', 'Sun-baked Dates', 'Deep Herbal Spice']
  },
  acacia: {
    key: 'acacia',
    label: 'Acacia',
    subtitle: 'Floral Pure',
    name: 'Royal Acacia Gold',
    color: '#fbbf24',
    density: '1.43 g/cm³',
    moisture: '15.2%',
    mgo: '180+ mg/kg',
    diastase: '24.5 DN',
    potency: 88,
    notes: ['Sweet Jasmine', 'Vanilla', 'Clean Floral Finish']
  },
  manuka: {
    key: 'manuka',
    label: 'Manuka',
    subtitle: 'MGO 850+',
    name: 'Manuka Reserve MGO 850+',
    color: '#78350f',
    density: '1.48 g/cm³',
    moisture: '13.8%',
    mgo: '850+ mg/kg',
    diastase: '44.0 DN',
    potency: 99,
    notes: ['Earthy Tea Tree', 'Caramelized Toffee', 'Intense Bio-Active']
  }
};

export const SANCTUARY_STATS = [
  { label: 'Moroccan Heritage', value: 'Since 1960' },
  { label: 'Extraction Temp', value: '< 35°C Raw' },
  { label: 'NMR Purity', value: '100% Certified' }
];
