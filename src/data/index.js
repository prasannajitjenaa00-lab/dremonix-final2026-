export const projects = [
  {
    id: 0,
    name: 'VR Videos',
    category: 'Virtual Reality',
    catFilter: 'web',
    emoji: '🥽',
    desc: 'Immersive 360-degree VR video experiences and interactive WebXR applications, allowing users to explore high-fidelity virtual environments directly from their browsers or VR headsets.',
    techs: ['WebXR', 'Three.js', 'Unity', 'Blender', '360° Video', 'A-Frame'],
    color: '#00cbd6',
    palette: ['#00cbd6', '#0288d1', '#01579b'],
    bgGrad: 'linear-gradient(135deg,#01285a,#0a4a8a)',
  },
  {
    id: 1,
    name: 'Digital Marketing',
    category: 'Growth Marketing',
    catFilter: 'enterprise',
    emoji: '📈',
    desc: 'Data-driven marketing campaigns focusing on SEO optimization, search engine marketing, social media marketing, and conversion rate optimization (CRO) to maximize ROI and brand visibility.',
    techs: ['Google Ads', 'Meta Ads', 'SEO', 'Google Analytics', 'A/B Testing', 'Content Strategy'],
    color: '#ab47bc',
    palette: ['#ab47bc', '#7b1fa2', '#4a148c'],
    bgGrad: 'linear-gradient(135deg,#2d0a40,#5a1a7a)',
  },
  {
    id: 2,
    name: 'HRMS Application',
    category: 'Enterprise Software',
    catFilter: 'enterprise',
    emoji: '👥',
    desc: 'HRMS (Human Resource Management System) is a comprehensive software designed to streamline and automate an organization\'s human resource processes. It serves as a centralized platform for managing employee information, payroll, attendance, leave management, recruitment, performance evaluation, and other critical HR functions.',
    techs: ['React', 'Express.js', 'PostgreSQL', 'Firebase', 'Android', 'iOS'],
    color: '#26a69a',
    palette: ['#26a69a', '#00796b', '#004d40'],
    bgGrad: 'linear-gradient(135deg,#0a2d2a,#0f4a42)',
  },
  {
    id: 3,
    name: 'CRM Software',
    category: 'Business Intelligence',
    catFilter: 'enterprise',
    emoji: '📊',
    desc: 'Intelligent CRM with AI-driven lead scoring, visual pipeline management, automated follow-up sequences, predictive revenue analytics, and deep integrations with email, calendar, and marketing tools.',
    techs: ['React', 'FastAPI', 'PostgreSQL', 'TensorFlow', 'AWS', 'Salesforce API'],
    color: '#ffd54f',
    palette: ['#ffd54f', '#f9a825', '#e65100'],
    bgGrad: 'linear-gradient(135deg,#2d2200,#4a3800)',
  },
  {
    id: 4,
    name: 'Website Development',
    category: 'Web Development',
    catFilter: 'web',
    emoji: '💻',
    desc: 'High-performance, visually stunning website development utilizing modern technologies, responsive layouts, interactive designs, and search-engine-optimized structures.',
    techs: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel', 'GSAP'],
    color: '#ef5350',
    palette: ['#ef5350', '#c62828', '#7f0000'],
    bgGrad: 'linear-gradient(135deg,#2d0a0a,#5a1515)',
  },
  {
    id: 5,
    name: 'Customize Application',
    category: 'Custom Development',
    catFilter: 'mobile',
    emoji: '⚙️',
    desc: 'Bespoke software applications tailor-made to fit unique business requirements, featuring custom database schemas, third-party API integrations, and fluid user interfaces.',
    techs: ['React Native', 'Node.js', 'PostgreSQL', 'REST APIs', 'TypeScript', 'Firebase'],
    color: '#66bb6a',
    palette: ['#66bb6a', '#2e7d32', '#1b5e20'],
    bgGrad: 'linear-gradient(135deg,#0a2d0a,#154a15)',
  },
]

export const services = [
  { icon: '🌐', title: 'Web Development', color: '#00cbd6', desc: 'High-performance websites and web apps built with modern frameworks. From landing pages to complex SaaS platforms.', tags: ['React', 'Next.js', 'Vue', 'Node.js'] },
  { icon: '📱', title: 'Mobile Applications', color: '#66bb6a', desc: 'Cross-platform iOS and Android apps with native performance. We craft intuitive experiences users love.', tags: ['React Native', 'Flutter', 'Expo'] },
  { icon: '🏢', title: 'Enterprise Software', color: '#ab47bc', desc: 'Scalable ERP, CRM, and HRM systems tailored to your workflows. Replace spreadsheet chaos with intelligent solutions.', tags: ['Django', 'Spring', 'PostgreSQL'] },
  { icon: '🎨', title: 'UI/UX Design', color: '#ffd54f', desc: 'Research-driven design that blends beauty with usability. We create design systems that feel effortless.', tags: ['Figma', 'Framer', 'Design Systems'] },
  { icon: '☁️', title: 'Cloud & DevOps', color: '#26a69a', desc: 'Modern infrastructure, CI/CD pipelines, and cloud migrations on AWS, GCP, and Azure.', tags: ['AWS', 'Docker', 'Kubernetes'] },
  { icon: '🤖', title: 'AI Integration', color: '#ef5350', desc: 'Embed intelligence with LLM-powered features, computer vision, predictive analytics, and custom ML models.', tags: ['OpenAI', 'TensorFlow', 'Python'] },
]

export const team = [
  { initials: 'DP', name: 'Debasish Parida', role: 'Founder & CEO', department: 'Leadership', bio: '10+ years crafting digital products for global clients. Visionary with a passion for design-driven engineering.', color: '#00cbd6', image: '/Debasish parida.png' },
  { initials: 'SR', name: 'D. Sidhartha Reddy', role: 'Digital Marketing Expert', department: 'Marketing', bio: 'Strategic growth marketer specializing in brand development, campaign management, and digital strategy.', color: '#ffd54f', image: '/D sidhartha reddy.png' },
  { initials: 'MK', name: 'Mohammed Khan', role: 'Full Stack Lead', department: 'Developer', bio: 'React & Node.js architect who lives at the intersection of performance and developer experience.', color: '#66bb6a' },
  { initials: 'DM', name: 'Divya Menon', role: 'Developer', department: 'Developer', bio: 'React Native & Flutter specialist with 50+ published apps. Google certified Associate Android Developer.', color: '#ffd54f' },
  { initials: 'ST', name: 'Sneha Thomas', role: 'Cloud Architect', department: 'Developer', bio: 'AWS certified solutions architect specialising in scalable, secure cloud infrastructure and DevSecOps.', color: '#26a69a' },
  { initials: 'RV', name: 'Rohit Verma', role: 'AI/ML Engineer', department: 'Developer', bio: 'Machine learning engineer bringing intelligence to products through LLMs, CV and predictive modelling.', color: '#ef5350' },
  { initials: 'PJ', name: 'Prasannajit Jena', role: 'MERN Stack Developer', department: 'Developer', bio: 'Full-stack developer specializing in MERN stack. Building scalable, modern web applications with React, Express, MongoDB, and Node.js.', color: '#00cbd6', image: '/Prasannajit jena.png' },
  { initials: 'NB', name: 'Nisha Bhat', role: 'Project Manager', department: 'Leadership', bio: 'PMP-certified PM who ensures every project lands on time, on budget, and beyond expectations.', color: '#00cbd6' },
  { initials: 'AG', name: 'Aditya Gupta', role: 'QA Intern', department: 'Intern', bio: 'Quality guardian who writes test suites, hunts edge cases, and ensures zero-defect releases.', color: '#ab47bc' },
  { initials: 'RM', name: 'Rahul Mehta', role: 'Chief Financial Officer', department: 'Finance', bio: 'Manages startup financials, growth budgets, operational compliance, and investor relations.', color: '#ffd54f' },
  { initials: 'KS', name: 'Kavita Sen', role: 'Growth Marketing Lead', department: 'Marketing', bio: 'Passionate digital marketer specializing in search presence, conversion rates, and acquisition campaigns.', color: '#26a69a' },
  { initials: 'TR', name: 'Tanmay Roy', role: 'Frontend Intern', department: 'Intern', bio: 'UI enthusiast developing pixel-perfect layouts using React, Tailwind CSS, and Framer Motion.', color: '#ef5350' }
]

export const testimonials = [
  { stars: 5, text: '"Dreamonix transformed our outdated system into a modern, blazing-fast platform. Our conversion rate jumped 40% in the first month. Simply outstanding work."', name: 'Rajesh Kumar', role: 'CEO, RetailPro India', initials: 'RK', color: '#00cbd6' },
  { stars: 5, text: '"The hospital management system they built us has saved hundreds of hours every month. The team was professional, responsive, and genuinely cared about our success."', name: 'Dr. Sunita Agarwal', role: 'Director, MediCare Hospitals', initials: 'SA', color: '#ab47bc' },
  { stars: 5, text: '"Working with Dreamonix felt like having a world-class tech team in-house. They delivered our mobile app ahead of schedule and it went straight to #1 in its category."', name: 'Ananya Pillai', role: 'Founder, LearnSpark', initials: 'AP', color: '#66bb6a' },
  { stars: 5, text: '"Their CRM solution gave us complete visibility into our pipeline. We closed 60% more deals within three months of launch. Best investment we have made this year."', name: 'Vikram Malhotra', role: 'VP Sales, NexaGrowth', initials: 'VM', color: '#ffd54f' },
  { stars: 5, text: '"The school ERP has completely transformed how we run our institution. Parents love the app, teachers save time, and we have full data visibility. Truly life-changing."', name: 'Mrs. Meena Chandran', role: 'Principal, Sunrise Academy', initials: 'MC', color: '#26a69a' },
  { stars: 5, text: '"Dreamonix is not just a vendor — they are a true technology partner. Their maintenance plan gives us peace of mind knowing our platform is always secure and up to date."', name: 'Karan Nair', role: 'CTO, FinEdge Technologies', initials: 'KN', color: '#ef5350' },
]

export const plans = [
  {
    name: 'Starter', price: '₹4,999', period: 'Billed monthly · Cancel anytime', featured: false,
    features: ['Up to 5 hours of work / month', 'Bug fixes & minor updates', 'Monthly security patches', 'Uptime monitoring (99.5%)', 'Email support (48h response)', 'Monthly performance report'],
    btnText: 'Get Started', btnStyle: 'outline',
  },
  {
    name: 'Growth', price: '₹12,999', period: 'Billed monthly · Cancel anytime', featured: true,
    features: ['Up to 15 hours of work / month', 'Bug fixes, updates & new features', 'Weekly security patches', 'Uptime monitoring (99.9%)', 'Priority email + chat support (12h)', 'Weekly performance reports', 'SEO health checks', 'Dedicated account manager'],
    btnText: 'Choose Growth', btnStyle: 'primary',
  },
  {
    name: 'Enterprise', price: '₹29,999', period: 'Billed monthly · SLA guaranteed', featured: false,
    features: ['Unlimited hours of work', 'Full feature development', 'Daily security audits', 'Uptime monitoring (99.99%) + SLA', '24/7 priority phone support (2h)', 'Daily performance dashboards', 'Advanced SEO & analytics', 'Dedicated dev team', 'Custom integrations'],
    btnText: 'Contact Sales', btnStyle: 'outline',
  },
]

export const branchDefs = [
  { startY: 80,  endX: -260, endY: 140, cpX: -130, cpY: 110, startDelay: 0.50, projectId: 0 },
  { startY: 110, endX:  260, endY: 160, cpX:  130, cpY: 135, startDelay: 0.56, projectId: 1 },
  { startY: 150, endX: -190, endY: 220, cpX:  -95, cpY: 185, startDelay: 0.62, projectId: 2 },
  { startY: 180, endX:  190, endY: 240, cpX:   95, cpY: 210, startDelay: 0.67, projectId: 3 },
  { startY: 220, endX: -240, endY: 300, cpX: -120, cpY: 260, startDelay: 0.72, projectId: 4 },
  { startY: 250, endX:  240, endY: 320, cpX:  120, cpY: 285, startDelay: 0.77, projectId: 5 },
]
