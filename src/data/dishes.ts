export type DishId =
  | 'carbonara'
  | 'pomodoro'
  | 'limone'
  | 'nero'
  | 'basil'
  | 'tartufo';

export interface DishTheme {
  bg: string;
  text: string;
  mutedText: string;
  displayColor: string;
  border: string;
  ctaBg: string;
  ctaText: string;
  accentDot: string;
}

export interface Dish {
  id: DishId;
  index: string;
  name: string;
  italianTitle: string;
  region: string;
  pastaShape: string;
  headline: string;
  description: string;
  price: number;
  cookTime: string;
  weight: string;
  image: string;
  cropPosition: string;
  cropScale: number;
  ingredients: string[];
  pairing: string;
  chefNote: string;
  theme: DishTheme;
  isHeroDish: boolean;
}

export const DISHES: Dish[] = [
  {
    id: 'carbonara',
    index: '01',
    name: 'CARBONARA',
    italianTitle: 'Rigatoni alla Carbonara',
    region: 'Roma',
    pastaShape: 'Bronze-Die Rigatoni',
    headline: 'Velvet yolk. Crisp guanciale. Zero cream.',
    description:
      'Thick bronze-extruded rigatoni tossed off-heat with cured Amatrice guanciale, 24-month Pecorino Romano DOP, and deeply golden pasture-raised egg yolks.',
    price: 1750,
    cookTime: '7min',
    weight: '420g',
    image: '/src/assets/images/pasta_carbonara_1796576312085.jpg',
    cropPosition: '50% 50%',
    cropScale: 1.28,
    ingredients: [
      'Pasture egg yolks',
      'Amatrice guanciale',
      'Pecorino Romano DOP',
      'Sarawak black pepper',
    ],
    pairing: 'Frascati Superiore DOCG, Lazio',
    chefNote:
      'We temper the yolk crema strictly with starchy pasta water over residual copper heat so every ridge locks in silk without scrambling.',
    theme: {
      bg: '#E3B23C',
      text: '#17120C',
      mutedText: '#443521',
      displayColor: '#231A0E',
      border: 'rgba(23, 18, 12, 0.2)',
      ctaBg: '#17120C',
      ctaText: '#FAF6EE',
      accentDot: '#B45309',
    },
    isHeroDish: true,
  },
  {
    id: 'pomodoro',
    index: '02',
    name: 'POMODORO',
    italianTitle: 'Spaghettoni al Pomodoro',
    region: 'Campania',
    pastaShape: 'Thick Gragnano Spaghettoni',
    headline: 'Sun-blistered San Marzano. Sweet basil oil.',
    description:
      'Slow-simmered volcanic Vesuvio tomatoes crushed by hand, folded into high-protein Gragnano spaghettoni with charred datterini and cold-pressed olive oil.',
    price: 1550,
    cookTime: '8min',
    weight: '400g',
    image: '/src/assets/images/pasta_pomodoro_1796576313363.jpg',
    cropPosition: '50% 50%',
    cropScale: 1.24,
    ingredients: [
      'San Marzano DOP',
      'Blistered datterini',
      'Sweet basil leaves',
      'Nocellara olive oil',
    ],
    pairing: 'Etna Rosso DOC, Sicilia',
    chefNote:
      'Finished in the pan for ninety seconds with fresh basil-infused oil so the starch binds the bright acidity into a glossy scarlet coat.',
    theme: {
      bg: '#B91C1C',
      text: '#FAF6F0',
      mutedText: '#F5D0CE',
      displayColor: '#7F1111',
      border: 'rgba(250, 246, 240, 0.25)',
      ctaBg: '#FAF6F0',
      ctaText: '#1A1110',
      accentDot: '#FCA5A5',
    },
    isHeroDish: true,
  },
  {
    id: 'limone',
    index: '03',
    name: 'LIMONE',
    italianTitle: 'Tagliolini al Limone',
    region: 'Costiera Amalfitana',
    pastaShape: '36-Yolk Tagliolini',
    headline: 'Coastal citrus cut through cultured butter.',
    description:
      'Paper-thin egg tagliolini emulsified with alpine cultured butter, aromatic Amalfi lemon zest, aged Parmigiano Reggiano, and garden thyme.',
    price: 1650,
    cookTime: '5min',
    weight: '360g',
    image: '/src/assets/images/pasta_limone_1796576312832.jpg',
    cropPosition: '60% 50%',
    cropScale: 1.32,
    ingredients: [
      'Amalfi Sfusato lemon',
      'Alpine cultured butter',
      '36-month Parmigiano',
      'Fresh lemon thyme',
    ],
    pairing: 'Fiano di Avellino DOCG, Campania',
    chefNote:
      'Only the fragrant outer flavedo of unwaxed coastal lemons hits the warm butter, preserving crisp floral oils without bitterness.',
    theme: {
      bg: '#EAB308',
      text: '#16140F',
      mutedText: '#423915',
      displayColor: '#BA8B00',
      border: 'rgba(22, 20, 15, 0.2)',
      ctaBg: '#16140F',
      ctaText: '#FEFCE8',
      accentDot: '#854D0E',
    },
    isHeroDish: true,
  },
  {
    id: 'nero',
    index: '04',
    name: 'NERO',
    italianTitle: 'Tagliolini al Nero di Seppia',
    region: 'Venezia',
    pastaShape: 'Squid-Ink Tagliolini',
    headline: 'Midnight brine. Flame-seared red prawns.',
    description:
      'Cuttlefish-ink pasta ribbons glazed in garlic-parsley oil, crowned with charred Mediterranean red prawns and threads of smoky Calabrian chili.',
    price: 2100,
    cookTime: '6min',
    weight: '390g',
    image: '/src/assets/images/pasta_nero_1796576314080.jpg',
    cropPosition: '50% 50%',
    cropScale: 1.28,
    ingredients: [
      'Cuttlefish ink dough',
      'Wild red prawns',
      'Calabrian chili threads',
      'Parsley & garlic oil',
    ],
    pairing: 'Vermentino di Gallura DOCG, Sardegna',
    chefNote:
      'The ink is kneaded straight into our semolina dough, giving a clean mineral depth that lets the sweet seared prawns shine.',
    theme: {
      bg: '#111214',
      text: '#F5F2EB',
      mutedText: '#B8B3A8',
      displayColor: '#26282E',
      border: 'rgba(245, 242, 235, 0.2)',
      ctaBg: '#F5F2EB',
      ctaText: '#111214',
      accentDot: '#EF4444',
    },
    isHeroDish: true,
  },
  {
    id: 'basil',
    index: '05',
    name: 'BASIL',
    italianTitle: 'Trofie al Pesto Genovese',
    region: 'Liguria',
    pastaShape: 'Hand-Twisted Trofie',
    headline: 'Mortar-crushed Genovese basil. Toasted pine.',
    description:
      'Spiral trofie dressed in cold marble-mortar pesto of young Pra’ basil, roasted Tuscan pine nuts, garlic, and sharp Pecorino Fiore Sardo.',
    price: 1650,
    cookTime: '7min',
    weight: '410g',
    image: '/src/assets/images/pasta_basil_1796576314009.jpg',
    cropPosition: '50% 50%',
    cropScale: 1.28,
    ingredients: [
      'Pra’ Genovese basil',
      'Roasted pine nuts',
      'Pecorino Fiore Sardo',
      'Ligurian Taggiasca oil',
    ],
    pairing: 'Pigato Riviera Ligure DOC, Liguria',
    chefNote:
      'Never blitzed with hot steel blades—crushed gently in Carrara marble with ice-chilled olive oil to keep its electric emerald hue.',
    theme: {
      bg: '#155733',
      text: '#F6F3EB',
      mutedText: '#C4DEC9',
      displayColor: '#0D3D23',
      border: 'rgba(246, 243, 235, 0.22)',
      ctaBg: '#F6F3EB',
      ctaText: '#0F3B22',
      accentDot: '#86EFAC',
    },
    isHeroDish: true,
  },
  {
    id: 'tartufo',
    index: '06',
    name: 'TARTUFO',
    italianTitle: 'Tagliolini al Tartufo Nero',
    region: 'Umbria',
    pastaShape: '40-Yolk Hand-Cut Tagliolini',
    headline: 'Forest earth. Warm butter. Shaved to order.',
    description:
      'Rich forty-yolk ribbons steeped in Normandy cultured butter and aged Parmigiano emulsion, finished tableside with fresh Périgord black truffle.',
    price: 2200,
    cookTime: '6min',
    weight: '380g',
    image: '/src/assets/images/pasta_tartufo_1796576314271.jpg',
    cropPosition: '42% 50%',
    cropScale: 1.32,
    ingredients: [
      'Fresh Périgord black truffle',
      '40-yolk egg dough',
      'Cultured mountain butter',
      'Fine garden chives',
    ],
    pairing: 'Barbaresco DOCG, Piemonte',
    chefNote:
      'Warm porcelain keeps the butter emulsion suspended as paper-thin black truffle petals release their aroma on contact.',
    theme: {
      bg: '#1C1714',
      text: '#F4EFE6',
      mutedText: '#C5BAB0',
      displayColor: '#2F2621',
      border: 'rgba(244, 239, 230, 0.2)',
      ctaBg: '#F4EFE6',
      ctaText: '#1C1714',
      accentDot: '#D4A373',
    },
    isHeroDish: false,
  },
];

export const HERO_DISHES = DISHES.filter((d) => d.isHeroDish);

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}
