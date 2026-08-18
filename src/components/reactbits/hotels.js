const titles = ['Aurora Grand', 'Crestline Suites', 'Evergreen Manor', 'Harborview House', 'Lumen Residences', 'Pine & Stone', 'Velora Hotel', 'Westfield Stay', 'The Meridian', 'Marina Crown', 'Northgate Hotel', 'Sage Terrace', 'Summit House', 'The Vesper', 'Canyon Point', 'Cityline Boutique', 'Lakeshore Inn', 'Riviera Suites', 'Tidewater Hotel', 'Cedar House', 'Golden Leaf', 'The Regent', 'Blue Harbor', 'Old Mill Hotel', 'Garden Court', 'Mosaic Lodge', 'Stonebridge Inn', 'Seabrook Hotel', 'Highland Quarter', 'Cerulean Stay'];
const locations = ['Central Avenue', 'Harbor Point', 'Skyline Row', 'Riverside', 'Old Market', 'Lakeside', 'Bayside', 'Hillcrest', 'Civic Center', 'Green Park'];
const images = [
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80'
];

export const hotels = Array.from({ length: 30 }, (_, index) => ({
  id: `hotel-${String(index + 1).padStart(2, '0')}`,
  title: titles[index % titles.length],
  location: locations[index % locations.length],
  rating: Number((4.5 + (index % 5) * 0.1).toFixed(1)),
  image: images[index % images.length],
  description: `Luxury accommodations designed for corporate travelers, destination weekends, and curated hospitality experiences with premium amenities.`,
  category: 'Hotels',
  contact: `+1 (555) 015-${String((index % 90) + 100).padStart(3, '0')}`,
  website: `https://www.${titles[index % titles.length].toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`,
  featured: index < 6,
}));
