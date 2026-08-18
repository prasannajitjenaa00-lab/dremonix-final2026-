const titles = ['Harbor & Oak', 'Velvet Terrace', 'Amber Lane', 'Cinder & Bloom', 'Northstar Bistro', 'Golden Hour Cafe', 'Luna Table', 'Atlas Kitchen', 'Mosaic Pantry', 'Cedar & Thyme', 'Starlit Supper', 'The Velvet Spoon', 'Marlowe Eatery', 'Basil & Pepper', 'Crisp & Co.', 'Cove & Grain', 'Saffron House', 'Bamboo & Bean', 'The Lantern Room', 'Aurelia Cafe', 'Mira Bistro', 'Solstice Brasserie', 'Grove & Vine', 'Riverstone Grill', 'The Daily Ember', 'Sage & Salt', 'Cobalt Kitchen', 'June & Olive', 'Rookery Cafe', 'Monarch Deli'];
const locations = ['Downtown', 'Harbor District', 'Old Town', 'Midtown', 'Riverside', 'Arts Quarter', 'West End', 'Lakeside', 'Cedar Grove', 'Marina Bay'];
const images = [
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80'
];

export const restaurants = Array.from({ length: 30 }, (_, index) => ({
  id: `restaurant-${String(index + 1).padStart(2, '0')}`,
  title: titles[index % titles.length],
  location: locations[index % locations.length],
  rating: Number((4.4 + (index % 6) * 0.1).toFixed(1)),
  image: images[index % images.length],
  description: `A polished dining experience with signature seasonal menus, attentive service, and a refined atmosphere ideal for business lunches and evenings out.`,
  category: 'Restaurants & Cafes',
  contact: `+1 (555) 010-${String((index % 90) + 100).padStart(3, '0')}`,
  website: `https://www.${titles[index % titles.length].toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`,
  featured: index < 6,
}));
