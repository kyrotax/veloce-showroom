// Central car database used across all pages
export const cars = [
  // ─── Supercar ────────────────────────────────────
  {
    id: 'aventador',
    name: 'Lamborghini Aventador SVJ',
    brand: 'Lamborghini',
    category: 'Supercar',
    price: 517770,
    image: '/aventador.png',
    tagline: "The ultimate expression of Lamborghini's V12 legacy.",
    specs: { speed060: '2.8s', topSpeed: '217 MPH', hp: '770 HP', engine: 'V12' }
  },
  {
    id: 'sf90',
    name: 'Ferrari SF90 Stradale',
    brand: 'Ferrari',
    category: 'Supercar',
    price: 625000,
    image: '/sf90.png',
    tagline: 'The most powerful Ferrari ever made for the road.',
    specs: { speed060: '2.5s', topSpeed: '211 MPH', hp: '986 HP', engine: 'V8 Hybrid' }
  },
  {
    id: 'mclaren720s',
    name: 'McLaren 720S',
    brand: 'McLaren',
    category: 'Supercar',
    price: 299000,
    image: '/mclaren720s.png',
    tagline: 'Where racing technology meets everyday exhilaration.',
    specs: { speed060: '2.8s', topSpeed: '212 MPH', hp: '710 HP', engine: 'V8 Twin-Turbo' }
  },
  {
    id: 'gt3rs',
    name: 'Porsche 911 GT3 RS',
    brand: 'Porsche',
    category: 'Supercar',
    price: 223800,
    image: '/gt3rs.png',
    tagline: 'Born on the track. Built for the road.',
    specs: { speed060: '3.0s', topSpeed: '184 MPH', hp: '518 HP', engine: 'Flat-6' }
  },

  // ─── SUV ─────────────────────────────────────────
  {
    id: 'urus',
    name: 'Lamborghini Urus Performante',
    brand: 'Lamborghini',
    category: 'SUV',
    price: 260676,
    image: '/urus.png',
    tagline: 'The world\'s first Super Sport Utility Vehicle.',
    specs: { speed060: '3.3s', topSpeed: '190 MPH', hp: '666 HP', engine: 'V8 Twin-Turbo' }
  },
  {
    id: 'bmwxm',
    name: 'BMW XM Label',
    brand: 'BMW',
    category: 'SUV',
    price: 185000,
    image: '/bmwxm.png',
    tagline: 'The most powerful BMW M car ever built.',
    specs: { speed060: '3.7s', topSpeed: '180 MPH', hp: '738 HP', engine: 'V8 Hybrid' }
  },
  {
    id: 'cayenne',
    name: 'Porsche Cayenne Turbo GT',
    brand: 'Porsche',
    category: 'SUV',
    price: 197500,
    image: '/cayenne.png',
    tagline: 'The sports car among SUVs.',
    specs: { speed060: '3.1s', topSpeed: '186 MPH', hp: '631 HP', engine: 'V8 Twin-Turbo' }
  },

  // ─── Electric ────────────────────────────────────
  {
    id: 'taycan',
    name: 'Porsche Taycan Turbo S',
    brand: 'Porsche',
    category: 'Electric',
    price: 187600,
    image: '/taycan.png',
    tagline: 'Electrifying performance meets Porsche precision.',
    specs: { speed060: '2.4s', topSpeed: '161 MPH', hp: '750 HP', engine: 'Electric' }
  },
  {
    id: 'bmwix',
    name: 'BMW iX M60',
    brand: 'BMW',
    category: 'Electric',
    price: 111500,
    image: '/bmwix.png',
    tagline: 'The ultimate electric driving machine.',
    specs: { speed060: '3.6s', topSpeed: '155 MPH', hp: '610 HP', engine: 'Electric' }
  },
  {
    id: 'eqs',
    name: 'Mercedes-Benz EQS 580',
    brand: 'Mercedes-Benz',
    category: 'Electric',
    price: 125950,
    image: '/eqs.png',
    tagline: 'The pinnacle of electric luxury.',
    specs: { speed060: '4.1s', topSpeed: '130 MPH', hp: '516 HP', engine: 'Electric' }
  },

  // ─── Sedan ───────────────────────────────────────
  {
    id: 'bmwm5',
    name: 'BMW M5 CS',
    brand: 'BMW',
    category: 'Sedan',
    price: 142000,
    image: '/bmwm5.png',
    tagline: 'The sharpest, most powerful BMW sedan ever.',
    specs: { speed060: '2.9s', topSpeed: '190 MPH', hp: '627 HP', engine: 'V8 Twin-Turbo' }
  }
];

export function getCarById(id) {
  return cars.find(c => c.id === id) || cars[0];
}

export function formatPrice(price) {
  return '$' + price.toLocaleString('en-US');
}
