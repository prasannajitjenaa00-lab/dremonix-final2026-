const titles = ['Public Affairs Officer', 'Policy Analyst', 'Compliance Specialist', 'Infrastructure Planner', 'Senior Records Manager', 'Community Development Lead', 'Digital Services Advisor', 'Grant Program Manager', 'Environmental Program Coordinator', 'Procurement Analyst', 'Health Program Manager', 'Municipal Operations Lead', 'Transportation Analyst', 'Tax Administration Specialist', 'Labor Relations Officer', 'Economic Development Strategist', 'Urban Planning Consultant', 'IT Governance Manager', 'Public Safety Director', 'Human Resources Partner', 'Budget Analyst', 'Research & Evaluation Lead', 'Education Program Manager', 'Emergency Preparedness Coordinator', 'Legal Compliance Advisor', 'Housing Program Director', 'Court Operations Manager', 'Cultural Affairs Officer', 'Data Policy Specialist', 'Public Communications Manager'];
const locations = ['Capital District', 'North County', 'West Valley', 'Harbor City', 'Central Office', 'Civic Center', 'Riverside', 'Midtown', 'East Campus', 'State Plaza'];
const images = [
  'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1541726260-e6b6a6a2607b?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1575505586569-646b2ca898fc?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1606857521015-7f9fcf423740?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1590608897129-79da98d15969?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
];

export const govtJobs = Array.from({ length: 30 }, (_, index) => ({
  id: `govt-${String(index + 1).padStart(2, '0')}`,
  title: titles[index % titles.length],
  location: locations[index % locations.length],
  rating: Number((4.3 + (index % 5) * 0.1).toFixed(1)),
  image: images[index % images.length],
  description: `A mission-driven public sector role focused on service delivery, operational excellence, and community impact at the regional or national level.`,
  category: 'Government Jobs',
  contact: `+1 (555) 030-${String((index % 90) + 100).padStart(3, '0')}`,
  website: `https://www.${titles[index % titles.length].toLowerCase().replace(/[^a-z0-9]+/g, '')}.gov`,
  featured: index < 6,
}));
