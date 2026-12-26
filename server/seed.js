import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Profile from './models/Profile.js';
import Education from './models/Education.js';
import Skill from './models/Skill.js';
import Experience from './models/Experience.js';
import Project from './models/Project.js';
import Certificate from './models/Certificate.js';
import Achievement from './models/Achievement.js';
import Testimonial from './models/Testimonial.js';

dotenv.config();

export const seedData = {
  profile: {
    fullName: 'Aarav Mehta',
    brandName: 'MyProfile',
    headline: 'Building Scalable MERN Applications & High-Impact Digital Experiences',
    roles: [
      'Full-Stack MERN Developer',
      'React & Node.js Architect',
      'UI/UX Engineering Specialist',
      'Cloud & API Systems Builder',
    ],
    heroSubtitle:
      'I design and engineer fast, accessible, production-grade web applications with MongoDB, Express, React, and Node.js—blending clean architecture with glowing modern interfaces.',
    bio: 'I am a passionate Full-Stack MERN Developer with 4+ years of hands-on experience turning complex business problems into intuitive, scalable web products. From crafting responsive React interfaces with Tailwind CSS and Framer Motion to designing resilient REST APIs and MongoDB schemas, I care deeply about performance, maintainability, and user delight.',
    aboutExtended:
      'Outside of shipping production code, I mentor junior developers, contribute to open-source tooling, and continuously explore cloud-native patterns, edge caching, and modern developer workflows.',
    aboutHighlights: [
      { label: 'Primary Stack', value: 'MongoDB • Express • React • Node.js' },
      { label: 'Focus', value: 'Scalable APIs & Modern Web UI' },
      { label: 'Location', value: 'Bengaluru, India (Remote Ready)' },
      { label: 'Availability', value: 'Open to Full-Time & Consulting' },
    ],
    profileImage: {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
      publicId: '',
    },
    resumeUrl: '/Aarav_Mehta_Resume.pdf',
    email: 'aarav.mehta@myprofile.dev',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    availability: 'Available for Full-Time & Freelance Projects',
    socialLinks: {
      github: 'https://github.com/aaravmehta-dev',
      linkedin: 'https://linkedin.com/in/aaravmehta-dev',
      twitter: 'https://x.com/aaravmehta_dev',
      website: 'https://myprofile.dev',
    },
    techStrip: [
      { name: 'React 18', category: 'Frontend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'Express.js', category: 'Backend' },
      { name: 'MongoDB Atlas', category: 'Database' },
      { name: 'Tailwind CSS', category: 'Styling' },
      { name: 'Framer Motion', category: 'Animation' },
      { name: 'Cloudinary', category: 'Media' },
      { name: 'REST APIs', category: 'Architecture' },
    ],
    stats: [
      { label: 'Projects Shipped', value: '32', suffix: '+', icon: 'Rocket' },
      { label: 'Years Experience', value: '4', suffix: '+', icon: 'Briefcase' },
      { label: 'Happy Clients', value: '18', suffix: '+', icon: 'Users' },
      { label: 'Certifications', value: '9', suffix: '', icon: 'Award' },
    ],
    services: [
      {
        title: 'Full-Stack MERN Development',
        description:
          'End-to-end web applications built with React, Vite, Express, Node.js, and MongoDB Atlas—engineered for speed and reliability.',
        icon: 'Code2',
        tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
      },
      {
        title: 'Interactive Frontend & UI Systems',
        description:
          'Pixel-sharp, responsive interfaces featuring Tailwind CSS, glassmorphism, Framer Motion micro-interactions, and accessible components.',
        icon: 'Sparkles',
        tags: ['Tailwind CSS', 'Framer Motion', 'Responsive UI'],
      },
      {
        title: 'API Architecture & Database Design',
        description:
          'Clean Mongoose data modeling, rate-limited Express endpoints, validation middleware, and third-party integrations like Cloudinary.',
        icon: 'Database',
        tags: ['Express.js', 'Mongoose', 'Cloudinary', 'Security'],
      },
      {
        title: 'Performance & Cloud Deployment',
        description:
          'Bundle optimization, asset delivery pipelines, CI/CD setup, and production monitoring for seamless user experiences.',
        icon: 'Cloud',
        tags: ['Vite', 'Optimization', 'Git/GitHub', 'Deployment'],
      },
    ],
    processSteps: [
      {
        stepNumber: '01',
        title: 'Discovery & Strategy',
        description:
          'Aligning on goals, target users, technical constraints, and defining clear project milestones.',
        icon: 'Compass',
      },
      {
        stepNumber: '02',
        title: 'UI/UX & Architecture',
        description:
          'Designing component hierarchies, responsive layouts, MongoDB schemas, and REST API contracts.',
        icon: 'PenTool',
      },
      {
        stepNumber: '03',
        title: 'Agile Engineering',
        description:
          'Writing clean, modular React and Express code with iterative demos, validation, and testing.',
        icon: 'Terminal',
      },
      {
        stepNumber: '04',
        title: 'Launch & Optimization',
        description:
          'Deploying to production, verifying API reliability, tuning Core Web Vitals, and providing ongoing support.',
        icon: 'Rocket',
      },
    ],
    faqs: [
      {
        question: 'What technologies do you specialize in?',
        answer:
          'My core stack is MERN (MongoDB Atlas, Express.js, React.js, Node.js) paired with Vite, Tailwind CSS, Framer Motion, Axios, and Cloudinary for media management.',
      },
      {
        question: 'Are you available for freelance projects or full-time roles?',
        answer:
          'Yes! I am open to both full-time senior/mid-level full-stack roles and select freelance or consulting engagements.',
      },
      {
        question: 'How do you ensure application security and performance?',
        answer:
          'I implement strict input validation, rate limiting, Helmet security headers, clean CORS policies, indexed MongoDB queries, and optimized media delivery.',
      },
      {
        question: 'What is your typical turnaround time for a web application?',
        answer:
          'A responsive portfolio or landing platform typically takes 1–2 weeks, while a full-stack SaaS MVP takes 4–8 weeks depending on scope.',
      },
    ],
    cta: {
      badge: 'Ready to Start?',
      title: 'Let’s Build Something Extraordinary Together',
      subtitle:
        'Whether you need a modern web platform, a scalable REST API, or a complete MERN product from scratch, I’d love to hear about your idea.',
    },
  },
  educations: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'National Institute of Technology Karnataka',
      location: 'Surathkal, India',
      startYear: '2018',
      endYear: '2022',
      gpa: '8.9 / 10.0',
      description:
        'Focused on software engineering, distributed systems, database management, and human-computer interaction.',
      highlights: [
        'Lead Coordinator of the Web & Open Source Club',
        'Final Year Capstone: Real-time Collaborative Code Review Platform',
        'Dean’s Merit List for 4 consecutive semesters',
      ],
      order: 1,
    },
    {
      degree: 'Full-Stack Web Development Specialization',
      institution: 'Meta & Coursera Professional Program',
      location: 'Online',
      startYear: '2021',
      endYear: '2022',
      gpa: '98% Grade',
      description:
        'Intensive specialization covering modern React patterns, RESTful API design, state management, and responsive UI engineering.',
      highlights: [
        'Built 6 full-stack capstone projects with automated testing',
        'Mastered accessibility (WCAG) and performance profiling',
      ],
      order: 2,
    },
  ],
  skills: [
    { name: 'React.js & Vite', category: 'Frontend', proficiency: 95, icon: 'Atom', order: 1 },
    { name: 'JavaScript (ES6+)', category: 'Frontend', proficiency: 94, icon: 'FileCode', order: 2 },
    { name: 'Tailwind CSS', category: 'Frontend', proficiency: 96, icon: 'Palette', order: 3 },
    { name: 'Framer Motion', category: 'Frontend', proficiency: 88, icon: 'Sparkles', order: 4 },
    { name: 'Node.js', category: 'Backend', proficiency: 92, icon: 'Server', order: 5 },
    { name: 'Express.js & REST APIs', category: 'Backend', proficiency: 93, icon: 'Webhook', order: 6 },
    { name: 'API Validation & Security', category: 'Backend', proficiency: 89, icon: 'ShieldCheck', order: 7 },
    { name: 'MongoDB Atlas & Mongoose', category: 'Database & Cloud', proficiency: 91, icon: 'Database', order: 8 },
    { name: 'Cloudinary Media CDN', category: 'Database & Cloud', proficiency: 87, icon: 'Cloud', order: 9 },
    { name: 'Git, GitHub & Postman', category: 'Tools & DevOps', proficiency: 94, icon: 'GitBranch', order: 10 },
    { name: 'VS Code & CI/CD Workflows', category: 'Tools & DevOps', proficiency: 90, icon: 'Terminal', order: 11 },
  ],
  experiences: [
    {
      role: 'Full-Stack MERN Developer',
      company: 'NovaCloud Systems',
      location: 'Bengaluru, India (Hybrid)',
      employmentType: 'Full-Time',
      startDate: 'Jan 2024',
      endDate: 'Present',
      current: true,
      description:
        'Architecting customer-facing analytics dashboards and high-throughput Node.js/Express microservices backed by MongoDB Atlas.',
      responsibilities: [
        'Reduced dashboard initial load time by 42% using Vite code-splitting and memoized React components.',
        'Designed 25+ RESTful API endpoints with schema validation, rate limiting, and structured error handling.',
        'Integrated Cloudinary image pipelines for dynamic media optimization across web and mobile clients.',
      ],
      technologies: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'Tailwind CSS', 'Cloudinary'],
      order: 1,
    },
    {
      role: 'Frontend Engineer',
      company: 'PixelForge Studio',
      location: 'Remote',
      employmentType: 'Full-Time',
      startDate: 'Jul 2022',
      endDate: 'Dec 2023',
      current: false,
      description:
        'Built responsive SaaS web interfaces and design systems for startups across fintech and developer tooling.',
      responsibilities: [
        'Delivered 10+ production React applications with Framer Motion animations and Axios API integrations.',
        'Collaborated closely with designers to translate Figma prototypes into reusable Tailwind component libraries.',
        'Improved Lighthouse performance and accessibility scores above 95 across all flagship client sites.',
      ],
      technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Axios', 'Git'],
      order: 2,
    },
    {
      role: 'Web Development Intern',
      company: 'ByteCraft Labs',
      location: 'Bengaluru, India',
      employmentType: 'Internship',
      startDate: 'Jan 2022',
      endDate: 'Jun 2022',
      current: false,
      description:
        'Assisted in building internal developer portals and automating API testing collections in Postman.',
      responsibilities: [
        'Created modular Express routes and Mongoose schemas for internal asset tracking.',
        'Wrote Postman test suites covering 40+ API edge cases and validation scenarios.',
      ],
      technologies: ['JavaScript', 'Express.js', 'MongoDB', 'Postman'],
      order: 3,
    },
  ],
  projects: [
    {
      title: 'PulseMetrics SaaS Analytics',
      slug: 'pulsemetrics-saas-analytics',
      category: 'Full-Stack MERN',
      summary: 'Real-time product telemetry & revenue analytics platform built for SaaS teams.',
      description:
        'A full-stack MERN analytics suite featuring interactive charts, custom event pipelines, MongoDB aggregation queries, and responsive glassmorphism UI.',
      image: {
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      technologies: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'Tailwind CSS'],
      githubUrl: 'https://github.com/aaravmehta-dev/pulsemetrics-mern',
      liveUrl: 'https://pulsemetrics-demo.vercel.app',
      featured: true,
      order: 1,
    },
    {
      title: 'CloudVault Media Studio',
      slug: 'cloudvault-media-studio',
      category: 'Cloud & Media',
      summary: 'High-speed digital asset manager powered by Cloudinary CDN and Express.',
      description:
        'Enables creative teams to organize, transform, tag, and preview high-resolution media assets with instant search and responsive grid galleries.',
      image: {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      technologies: ['React', 'Vite', 'Cloudinary', 'Express.js', 'Axios'],
      githubUrl: 'https://github.com/aaravmehta-dev/cloudvault-studio',
      liveUrl: 'https://cloudvault-demo.vercel.app',
      featured: true,
      order: 2,
    },
    {
      title: 'DevFlow Issue & Sprint Hub',
      slug: 'devflow-issue-sprint-hub',
      category: 'Productivity',
      summary: 'Streamlined sprint board and engineering workflow tracker with instant filtering.',
      description:
        'Built with React, Framer Motion drag-and-drop transitions, and a clean Node/MongoDB backend for rapid team collaboration.',
      image: {
        url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      technologies: ['React', 'Framer Motion', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      githubUrl: 'https://github.com/aaravmehta-dev/devflow-hub',
      liveUrl: 'https://devflow-demo.vercel.app',
      featured: true,
      order: 3,
    },
    {
      title: 'FinSight Personal Wealth Tracker',
      slug: 'finsight-wealth-tracker',
      category: 'FinTech Web App',
      summary: 'Interactive expense, budget, and portfolio allocation tracker with smart insights.',
      description:
        'Provides clean visual breakdowns of monthly cashflow, recurring bills, and savings goals backed by Mongoose data models.',
      image: {
        url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      technologies: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Lucide Icons'],
      githubUrl: 'https://github.com/aaravmehta-dev/finsight-tracker',
      liveUrl: 'https://finsight-demo.vercel.app',
      featured: false,
      order: 4,
    },
  ],
  certificates: [
    {
      title: 'MongoDB Certified Developer Associate',
      issuer: 'MongoDB University',
      issueDate: 'Aug 2024',
      credentialId: 'MDB-DEV-88421',
      credentialUrl: 'https://learn.mongodb.com',
      image: {
        url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      skills: ['MongoDB Atlas', 'Aggregation', 'Schema Design', 'Indexing'],
      order: 1,
    },
    {
      title: 'Meta Front-End Developer Professional Certificate',
      issuer: 'Coursera / Meta',
      issueDate: 'Nov 2023',
      credentialId: 'META-FE-44109',
      credentialUrl: 'https://coursera.org',
      image: {
        url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      skills: ['React.js', 'JavaScript', 'UI/UX', 'Responsive Design'],
      order: 2,
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services',
      issueDate: 'Mar 2023',
      credentialId: 'AWS-CP-19204',
      credentialUrl: 'https://aws.amazon.com/certification/',
      image: {
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
        publicId: '',
      },
      skills: ['Cloud Architecture', 'CDN', 'Security', 'Scalability'],
      order: 3,
    },
  ],
  achievements: [
    {
      title: '1st Place — National FinTech Hackathon',
      organization: 'DevSprint India',
      date: '2024',
      category: 'Hackathon Winner',
      metric: 'Top 1 / 240 Teams',
      description:
        'Built an AI-assisted invoice reconciliation engine using React, Node.js, and MongoDB Atlas in 36 hours.',
      icon: 'Trophy',
      order: 1,
    },
    {
      title: 'Open Source Contributor of the Quarter',
      organization: 'React India Community',
      date: '2023',
      category: 'Open Source',
      metric: '15+ Merged PRs',
      description:
        'Contributed accessible modal primitives, keyboard navigation fixes, and documentation improvements.',
      icon: 'GitPullRequest',
      order: 2,
    },
    {
      title: '99.98% Production API Uptime Award',
      organization: 'NovaCloud Systems',
      date: '2024',
      category: 'Engineering Excellence',
      metric: '99.98% Uptime',
      description:
        'Recognized for zero-downtime API migrations, robust rate limiting, and proactive error monitoring.',
      icon: 'Zap',
      order: 3,
    },
    {
      title: 'Tech Speaker — Modern MERN Patterns',
      organization: 'Bengaluru JS Meetup',
      date: '2023',
      category: 'Community',
      metric: '300+ Attendees',
      description:
        'Delivered a live-coded talk on structuring scalable Express APIs and high-FPS Framer Motion interfaces.',
      icon: 'Mic',
      order: 4,
    },
  ],
  testimonials: [
    {
      name: 'Priya Nair',
      role: 'VP of Engineering',
      company: 'NovaCloud Systems',
      quote:
        'Aarav combines sharp architectural thinking with an eye for polished UI. He took our analytics dashboard from sluggish prototypes to a blazing-fast production product.',
      rating: 5,
      avatar: {
        url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
        publicId: '',
      },
      order: 1,
    },
    {
      name: 'Rohan Kapoor',
      role: 'Founder & CEO',
      company: 'PixelForge Studio',
      quote:
        'Working with Aarav was effortless. His React and Tailwind implementations were pixel-accurate, responsive on every device, and backed by rock-solid Express APIs.',
      rating: 5,
      avatar: {
        url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
        publicId: '',
      },
      order: 2,
    },
    {
      name: 'Elena Vance',
      role: 'Product Lead',
      company: 'CloudVault Media',
      quote:
        'Aarav’s Cloudinary integration and clean REST API design cut our media delivery latency in half. Reliable, communicative, and deeply thorough.',
      rating: 5,
      avatar: {
        url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
        publicId: '',
      },
      order: 3,
    },
  ],
};

export const seedDatabase = async () => {
  await Promise.all([
    Profile.deleteMany({}),
    Education.deleteMany({}),
    Skill.deleteMany({}),
    Experience.deleteMany({}),
    Project.deleteMany({}),
    Certificate.deleteMany({}),
    Achievement.deleteMany({}),
    Testimonial.deleteMany({}),
  ]);

  await Profile.create(seedData.profile);
  await Education.insertMany(seedData.educations);
  await Skill.insertMany(seedData.skills);
  await Experience.insertMany(seedData.experiences);
  await Project.insertMany(seedData.projects);
  await Certificate.insertMany(seedData.certificates);
  await Achievement.insertMany(seedData.achievements);
  await Testimonial.insertMany(seedData.testimonials);
};

// Run directly via `npm run seed`
const isDirectExecution = process.argv[1]?.endsWith('seed.js');
if (isDirectExecution) {
  connectDB()
    .then(async () => {
      await seedDatabase();
      console.log('Database seeded successfully with MyProfile portfolio data.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('Database seed failed:', err.message);
      process.exit(1);
    });
}
