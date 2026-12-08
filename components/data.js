export const img = name => `${process.env.NEXT_PUBLIC_BASE || ''}/img/${name}.jpg`;

export const categories = [
  { id: 'coiffure', name: 'Coiffure', photo: 'coiffure', text: 'Coupes, brushings et colorations sur mesure.' },
  { id: 'ongles', name: 'Onglerie', photo: 'ongles', text: 'Manucure, pédicure et vernis longue tenue.' },
  { id: 'soins', name: 'Soins du visage', photo: 'soins', text: 'Des soins pour une peau éclatante.' },
  { id: 'hammam', name: 'Hammam & Corps', photo: 'hammam', text: 'Le rituel traditionnel, revisité.' },
  { id: 'maquillage', name: 'Maquillage', photo: 'maquillage', text: 'Pour un jour ordinaire ou exceptionnel.' },
];

export const services = [
  { cat: 'coiffure', name: 'Brushing signature', min: 45, price: 80 },
  { cat: 'coiffure', name: 'Coupe & mise en forme', min: 60, price: 120 },
  { cat: 'coiffure', name: 'Balayage lumière', min: 150, price: 450 },
  { cat: 'ongles', name: 'Manucure classique', min: 40, price: 70 },
  { cat: 'ongles', name: 'Vernis semi-permanent', min: 60, price: 150 },
  { cat: 'ongles', name: 'Pédicure spa', min: 60, price: 120 },
  { cat: 'soins', name: 'Soin éclat', min: 60, price: 250 },
  { cat: 'soins', name: 'Soin hydratation profonde', min: 75, price: 320 },
  { cat: 'hammam', name: 'Hammam traditionnel', min: 60, price: 200 },
  { cat: 'hammam', name: 'Rituel hammam & massage', min: 120, price: 450 },
  { cat: 'maquillage', name: 'Maquillage soirée', min: 60, price: 300 },
  { cat: 'maquillage', name: 'Mariée (essai inclus)', min: 180, price: 1200 },
];
