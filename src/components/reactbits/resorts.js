const titles = [
  'Paradise Cove', 'Eclipse Ridge', 'Citrus Retreat', 'Azure Haven', 'Moss & Moon',
  'Tropical Echo', 'The Coral Point', 'Emerald Coast', 'Sapphire Valley', 'Summit Breeze',
  'Laguna Reserve', 'Royal Palm', 'Pine Canyon', 'Willow Bay', 'Dune & Drift',
  'Golden Reef', 'Marlowe Escape', 'Waveside Manor', 'Cedar Cove', 'Tranquil Peaks',
  'White Sand Retreat', 'Luna Shores', 'Coveview Resort', 'Sunset Ridge', 'Oceanlight Estate',
  'Solstice Bay', 'Grove Escape', 'Marble Point', 'Highline Resort', 'Banyan Gardens',
  'Crystal Waters'
];
const locations = [
  'Coastal Bay', 'Mountain Ridge', 'Island Point', 'Cedar Valley', 'Sunset Coast',
  'Emerald Bay', 'Northern Hills', 'Cliffside', 'Riverbend', 'Lakeview'
];
const descriptions = [
  'An elevated retreat offering immersive scenery, wellness-centered spaces, and bespoke experiences for leisure and executive escapes.',
  'Nestled between lush hills and pristine shores, offering world-class amenities and unforgettable sunsets over the horizon.',
  'A sanctuary of calm and luxury where every detail is crafted to restore your spirit and awaken your senses.',
  'Experience unparalleled comfort in nature\'s lap with private villas, infinity pools, and curated adventure experiences.',
  'Where modern elegance meets timeless nature — a resort destination that redefines the art of relaxation.',
];

// 31 local resort images from the uploaded RESORT folder
const localImages = Array.from({ length: 31 }, (_, i) => {
  if (i === 0) return '/images/resorts/unnamed.webp';
  return `/images/resorts/unnamed (${i}).webp`;
});

export const resorts = Array.from({ length: 31 }, (_, index) => ({
  id: `resort-${String(index + 1).padStart(2, '0')}`,
  title: titles[index % titles.length],
  location: locations[index % locations.length],
  rating: Number((4.5 + (index % 5) * 0.1).toFixed(1)),
  image: localImages[index],
  description: descriptions[index % descriptions.length],
  category: 'Resorts',
  contact: `+91 98765 ${String(43000 + index).padStart(5, '0')}`,
  website: `https://www.${titles[index % titles.length].toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`,
  featured: index < 6,
  amenities: ['Swimming Pool', 'Spa', 'Restaurant', 'Gym', 'Beach Access'].slice(0, 3 + (index % 3)),
  price: `₹${(4999 + index * 500).toLocaleString('en-IN')}/night`,
}));
