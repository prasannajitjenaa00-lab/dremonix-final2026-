const titles = ['Aurelia Marble', 'Northline Furniture', 'Opal Stoneworks', 'Crestwood Atelier', 'Lumen Interiors', 'Sage & Stone', 'Silverline Furnish', 'Marble Arc', 'Estelle Maison', 'Cedar Atelier', 'Mosaic Woodworks', 'The Marble House', 'Harbor Furnishings', 'Vesta Collection', 'Granite & Grain', 'Elm & Ivory', 'Lattice Studio', 'Stone & Oak', 'Palace Marble', 'Evergreen Designs', 'Halo Interiors', 'Monarch Studio', 'Sculpt & Furnish', 'Verdant Marble', 'Cobalt Atelier', 'Pine & Marble', 'The Artisan Guild', 'Linen & Stone', 'The Oak Frame', 'Noble Furnishings'];
const locations = ['Design District', 'Stone Row', 'Market Lane', 'West End', 'Northbridge', 'Old Town', 'Cedar Grove', 'Industrial Park', 'Gallery Quarter', 'Craft Avenue'];
const images = [
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80'
];

export const marbleFurniture = Array.from({ length: 30 }, (_, index) => ({
  id: `marble-${String(index + 1).padStart(2, '0')}`,
  title: titles[index % titles.length],
  location: locations[index % locations.length],
  rating: Number((4.4 + (index % 5) * 0.1).toFixed(1)),
  image: images[index % images.length],
  description: `Custom-crafted marble, wood, and upholstered interiors tailored for luxury residences, hospitality spaces, and statement projects.`,
  category: 'Marble & Furniture',
  contact: `+1 (555) 050-${String((index % 90) + 100).padStart(3, '0')}`,
  website: `https://www.${titles[index % titles.length].toLowerCase().replace(/[^a-z0-9]+/g, '')}.com`,
  featured: index < 6,
}));
