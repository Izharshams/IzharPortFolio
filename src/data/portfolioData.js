export const PROFILE_ASSETS = {
  heroPhoto: '/assets/izhar-hero.jpg',
  aboutPhoto: '/assets/izhar-about.jpg',
};

export const CONTACT_CONFIG = {
  whatsappDirectUrl:
    'https://wa.me/923019482535?text=Assalam-o-Alaikum%20Izhar%2C%20I%20visited%20your%20portfolio%20and%20want%20to%20discuss%20a%20project.',
  quoraUrl: 'https://www.quora.com/profile/Izhar-Shams-1',
  facebookUrl: 'https://www.facebook.com/izhar.shams.315',
};

export const SKILL_CATEGORIES = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Development',
    subtitle: 'Modern, responsive, and high-speed web applications from UI to database.',
    skills: [
      'React.js & Vite',
      'JavaScript (ES6+)',
      'HTML5 & Semantic Markup',
      'CSS3 / SCSS / Responsive Grid',
      'Node.js & Express.js',
      'MongoDB & Mongoose',
      'RESTful APIs & Axios',
      'JWT Authentication',
      'Git, GitHub & CI/CD',
      'Vercel, Render & Surge',
    ],
  },
  {
    id: 'security',
    title: 'Ethical Hacking & Cyber Security',
    subtitle: 'Defensive security mindset to keep web applications safe and hardened.',
    skills: [
      'Web App Vulnerability Assessment',
      'OWASP Top 10 Awareness',
      'XSS & SQL Injection Prevention',
      'Authentication & Session Hardening',
      'Network Scanning & Recon Basics',
      'Linux Command Line & Bash',
      'API Rate Limiting & CORS Security',
      'Password Hashing & Encryption',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Smart Automation',
    subtitle: 'Practical AI integration to make websites smarter, faster, and interactive.',
    skills: [
      'AI Prompt Engineering',
      'LLM & Chatbot API Integration',
      'AI-Assisted Workflow Automation',
      'Smart Search & Content Helpers',
      'Modern AI Developer Tooling',
    ],
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Smart School Management System',
    category: 'Full-Stack MERN App',
    liveUrl: 'https://example-school-portal.vercel.app',
    videoSrc: '',
    description: [
      'A complete web portal built for schools to manage student records, attendance percentages, and exam roll numbers in one clean dashboard.',
      'Includes separate role-based views for principals, teachers, and students so daily academic tasks run smoothly without paperwork.',
      'Benefit: Saves administrative hours, prevents manual record errors, and works seamlessly on both mobile phones and office desktops.',
    ],
    tags: ['React.js', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'proj-2',
    title: 'Interactive Tourism & Travel Platform',
    category: 'Frontend & UI Experience',
    liveUrl: 'https://example-tourism-hub.vercel.app',
    videoSrc: '',
    description: [
      'A modern, golden-cream themed travel showcase platform designed to highlight scenic destinations, tour packages, and instant trip inquiries.',
      'Features smooth scroll animations, fast image galleries, and mobile-first navigation built for travelers browsing on the go.',
      'Benefit: Helps travel agencies turn visitors into paying bookings with a trustworthy, high-converting user interface.',
    ],
    tags: ['React.js', 'Vite', 'Custom CSS', 'Responsive UI'],
  },
  {
    id: 'proj-3',
    title: 'Real-Time Weather & Forecast Dashboard',
    category: 'API Integration App',
    liveUrl: 'https://example-weather-live.surge.sh',
    videoSrc: '',
    description: [
      'A live climate monitoring web app that fetches real-time temperature, humidity, wind speed, and multi-day forecasts for any city worldwide.',
      'Built with clean API error handling, instant city search, and adaptive visual cards that stay readable on every screen size.',
      'Benefit: Delivers accurate weather insights in under a second with zero clutter and smooth micro-interactions.',
    ],
    tags: ['React.js', 'OpenWeather API', 'Axios', 'SCSS'],
  },
  {
    id: 'proj-4',
    title: 'Urdu-to-English Vocabulary & Phrase Builder',
    category: 'EdTech Web App',
    liveUrl: 'https://example-vocab-game.vercel.app',
    videoSrc: '',
    description: [
      'An interactive language-learning web application with level progression, score unlocks, and daily Urdu-to-English phrase practice.',
      'Designed specifically for micro-screen compatibility so learners can practice comfortably from any smartphone.',
      'Benefit: Makes spoken English practice engaging, measurable, and accessible anywhere without heavy downloads.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
  },
];

export const INITIAL_FEEDBACKS = [
  {
    id: 'fb-1',
    email: 'hamza.client@gmail.com',
    message:
      'Izhar delivered a super clean, mobile-friendly interface ahead of schedule. Very easy to communicate with!',
    date: 'Dec 2026',
  },
  {
    id: 'fb-2',
    email: 'sara.startup@outlook.com',
    message:
      'Loved the attention to UI details, smooth animations, and security best practices on our web app.',
    date: 'Dec 2026',
  },
];
