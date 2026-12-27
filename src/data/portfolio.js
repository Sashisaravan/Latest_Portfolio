const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Sashi Saravan S V',
  initials: 'SS',
  title: 'Product Engineer',
  email: 'sashisaravan2000@gmail.com',
  phone: '+91 86680 72808',
  phoneHref: '+918668072808',
  whatsapp: 'https://wa.me/918668072808',
  location: 'Tamil Nadu, India',
  company: 'Chillsoft.io',
  companyRole: 'Member Technical Staff',
  resume: `${base}SASHI_SARAVAN_SV_RESUME.pdf`,
  resumeName: 'SASHI_SARAVAN_SV_RESUME.pdf',
  // Put your portrait in /public (e.g. photo.jpg) and set: `${base}photo.jpg`
  photo: `${base}Sashi_Img.png`,
};

export const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Experience' },
  { id: 'built', label: 'Highlights' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'edu', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const roles = ['React.js Developer', 'TypeScript Developer', 'Node.js Developer', 'Product Engineer'];

export const experience = [
  {
    title: 'Member Technical Staff',
    meta: 'Chillsoft.io · Chennai, Tamil Nadu · Jun 2024 – Present',
    points: [
      'Re-architected the Recruitment Tracking System with drawer-based candidate profiles, replacing legacy modals. This supports resume reviews, HR screening and centralized approval tracking, and reduces navigation time.',
      'Developed a dynamic Career Page Editor so organizations can create and customize branded careers pages.',
      'Built interactive dashboards across Recruitment, Time & Attendance and Process Foundation, improving rendering performance with lazy loading, memoized data processing and optimized chart rendering.',
      'Refined the Chill Forms and Employee Self-Service (ESS) modules, revamping form interfaces and employee-facing workflows for usability and UI consistency.',
      'Implemented a Training Effectiveness Feedback Process in the LMS module that automates stakeholder feedback collection after course completion.',
      'Developed Chill Fix, an internal ticketing portal for client issue tracking, handling over 3,000 support tickets.',
    ],
  },
  {
    title: 'Software Engineer Intern',
    meta: 'Chillsoft.io · Chennai, Tamil Nadu · Dec 2023 – May 2024',
    points: [
      'Developed database master settings and reports across modules using SQL Server stored procedures.',
      'Served as Technical SPOC for an enterprise client, managing requirements, production issues and feature releases.',
    ],
  },
];

export const highlights = [
  { big: '3,000+', title: 'Tickets handled in Chill Fix', text: 'An internal portal for tracking and managing client issues in one place.' },
  { big: '3', title: 'Dashboards tuned for speed', text: 'Recruitment, Time & Attendance and Process Foundation, using lazy loading and memoization.' },
  {
    big: 'Techno-Functional',
    title: 'From requirements to releases',
    text: 'As Technical SPOC for an enterprise client, I managed requirements, production issues and feature releases, backed by SQL Server stored procedures.',
  },
];


export const projects = [
  {
    icon: 'bot',
    title: 'SARGEN - Personal AI Assistant',
    text: 'A full-stack AI assistant powered by OpenRouter and Qwen 3.8 (27B), featuring AI tool calling, JWT authentication, guest access, persistent chat history and voice input.',
    tags: ['React.js', 'Python', 'FastAPI', 'SQLite', 'OpenRouter', 'Qwen'],
  },
  {
    icon: 'doc',
    title: 'AI Job Description Builder',
    text: 'An AI-powered application that integrates the Groq API to generate ATS-friendly job descriptions with customizable templates, live previews and PDF/Word export.',
    tags: ['React.js', 'Node.js', 'Groq API'],
  },
  {
    icon: 'layout',
    title: 'Personal Portfolio',
    text: 'A responsive portfolio showcasing my professional experience, technical skills and projects through reusable components and modern UI design.',
    tags: ['React.js', 'JavaScript', 'Material UI', 'CSS'],
  },
];

export const skills = [
  { group: 'Frontend', items: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap', 'Material UI', 'Redux Toolkit'] },
  { group: 'Backend', items: ['Node.js', 'C#', 'ASP.NET Core', 'REST APIs'] },
  { group: 'Database', items: ['Microsoft SQL Server', 'Stored procedures', 'Cursors'] },
  { group: 'Practices', items: ['Git', 'GitLab', 'CI/CD pipelines', 'Postman'] },
  { group: 'Tools', items: ['VS Code', 'Visual Studio', 'SSMS'] },
];

export const education = [
  { degree: 'Master of Computer Applications', school: 'Sastra University, Thanjavur', years: '2021 – 2023', cgpa: '8.4 / 10' },
  { degree: 'B.Sc. Computer Science', school: 'Bharathidasan University, Trichy', years: '2018 – 2021', cgpa: '8.6 / 10' },
];

export const certifications = [
  'Micro Front-End Architecture with React · LinkedIn Learning',
  'C# and .NET Essential Training · LinkedIn Learning',
  'Career Essentials in Generative AI · Microsoft and LinkedIn',
];

export const footerStack = ['React.js, TypeScript', 'Node.js, ASP.NET Core', 'SQL Server', 'Material UI, Redux Toolkit'];
