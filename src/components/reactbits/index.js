import { FaUtensils, FaHotel, FaUmbrellaBeach, FaBriefcase, FaUsers, FaCouch } from 'react-icons/fa';
import { restaurants } from './restaurants.js';
import { hotels } from './hotels.js';
import { resorts } from './resorts.js';
import { govtJobs } from './govtJobs.js';
import { clubs } from './clubs.js';
import { marbleFurniture } from './marbleFurniture.js';

export const categoryDefinitions = [
  {
    slug: 'restaurants-cafes',
    name: 'Restaurants & Cafes',
    icon: FaUtensils,
    gradient: 'from-orange-500 via-amber-500 to-yellow-400',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    data: restaurants,
  },
  {
    slug: 'hotels',
    name: 'Hotels',
    icon: FaHotel,
    gradient: 'from-sky-500 via-cyan-500 to-blue-400',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    data: hotels,
  },
  {
    slug: 'resorts',
    name: 'Resorts',
    icon: FaUmbrellaBeach,
    gradient: 'from-emerald-500 via-teal-500 to-cyan-400',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    data: resorts,
  },
  {
    slug: 'government-jobs',
    name: 'Government Jobs',
    icon: FaBriefcase,
    gradient: 'from-indigo-500 via-violet-500 to-purple-400',
    image: 'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=800&q=80',
    data: govtJobs,
  },
  {
    slug: 'clubs',
    name: 'Clubs',
    icon: FaUsers,
    gradient: 'from-pink-500 via-fuchsia-500 to-rose-400',
    image: 'https://images.unsplash.com/photo-1571204829887-3b8d69e4094d?auto=format&fit=crop&w=800&q=80',
    data: clubs,
  },
  {
    slug: 'marble-furniture',
    name: 'Marble & Furniture',
    icon: FaCouch,
    gradient: 'from-stone-500 via-zinc-500 to-slate-400',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    data: marbleFurniture,
  },
];

export const allListings = [
  ...restaurants,
  ...hotels,
  ...resorts,
  ...govtJobs,
  ...clubs,
  ...marbleFurniture,
];

export const featuredListings = allListings.filter((item) => item.featured).slice(0, 8);

export const categoryMap = Object.fromEntries(categoryDefinitions.map((category) => [category.slug, category]));

export const getCategoryBySlug = (slug) => categoryMap[slug] || null;
