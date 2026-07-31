export const heroData = {
  eyebrow: 'Full-Stack Developer',
  name: 'Akshar Kakadiya',
  headline: 'I build web and mobile apps from the same backend.',
  subheadline: 'Full-stack developer working with PHP, MySQL, and JavaScript on the web, and Firebase for real-time data — currently completing an MCA at PES University.',
  introLine: 'My most recent project, Chhatralay ERP, is a Flutter mobile app with a Firebase backend — a role-based system serving students, staff, and administrators.',
  techHighlights: ['PHP', 'MySQL', 'JavaScript', 'Firebase', 'HTML/CSS', 'Git'],
  trustIndicator: 'Currently pursuing MCA at PES University · Open to Software Engineer and Full Stack Developer roles',
  githubUrl: 'https://github.com/akshar-kakadiya',
  linkedinUrl: 'https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/'
};

export const featuredPreviewData = {
  eyebrow: 'Flagship Project',
  title: 'Chhatralay ERP',
  pitch: 'A Flutter and Firebase-based attendance and access system supporting real-time, role-based data across student, staff, and administrator roles.',
  summary: 'Manual, role-siloed processes are slow and error-prone. Chhatralay ERP replaces them with a single real-time data layer serving three distinct roles — students, staff, and administrators — each with appropriately scoped access.',
  tech: ['Flutter', 'Firebase', 'Dart', 'Firestore'],
  liveUrl: 'https://chhatralay-erp.web.app'
};

export const aboutParagraphs = [
  "I build software end-to-end — from database design through backend logic to a working interface. I completed my BCA before starting my MCA at PES University, where I've focused on deepening my understanding of full-stack systems: backend development with PHP and MySQL, frontend work with JavaScript, HTML, and CSS, and Firebase for applications needing real-time data and authentication.",
  "My current project, Chhatralay ERP, involves designing role-based access, authentication, and real-time data across student, staff, and admin roles — work where the interesting problems are in data modeling and access control decisions, not just the interface. I also completed an SEO internship, where I worked with technical SEO, keyword research, and site performance, which shaped how I think about software that needs to be usable and discoverable, not just functional.",
  "I use modern engineering tools, including AI-assisted development, to work efficiently — but I stay responsible for the architecture, the debugging, and the quality of what ships. I'm looking for Software Engineer or Full Stack Developer roles where I can keep building real systems."
];

export const featuredProjects = [
  {
    id: 'chhatralay-erp',
    title: 'Chhatralay ERP',
    categoryLabel: 'Flagship System',
    pitch: 'A Flutter and Firebase-based attendance and access system supporting real-time, role-based data across student, staff, and administrator roles.',
    problem: 'Manual, role-siloed processes (attendance, records, access) are slow and error-prone, and give administrators no real-time visibility.',
    solution: 'A role-based system where students, staff, and admins interact with the same real-time data layer, each restricted to appropriate permissions and views.',
    architecture: 'Flutter Client → Firebase Auth → Firestore (Real-Time) → Role-Scoped Access Rules',
    tech: ['Flutter', 'Firebase', 'Dart', 'Firestore'],
    challenges: 'Structuring data to support real-time sync across three roles without redundant reads; enforcing access control server-side rather than relying on client-side checks alone.',
    decisions: "Chose a real-time backend (Firebase) to support live cross-role visibility rather than a request-based polling model. Designed role-based access at the data layer, not only the UI layer, so permissions can't be bypassed via direct API access.",
    highlights: [
      'Role-based access control (RBAC) for Student, Staff, and Admin roles',
      'Real-time attendance tracking and leave request processing',
      'Centralized student record management with real-time status updates',
      'Multi-role authentication with secure token session management'
    ],
    impact: 'Designed to support real-time access across a full department, replacing manual, paper-based tracking with structured, auditable digital records.',
    screenshotsPlaceholder: 'TODO: replace with Chhatralay ERP screenshot asset',
    githubUrl: 'https://github.com/akshar-kakadiya',
    liveUrl: 'https://chhatralay-erp.web.app',
    liveNote: 'Hosted on Firebase free tier — may take a few seconds to load on cold start.',
    futureImprovements: 'Add push notifications for attendance/verification alerts; migrate reporting to a dedicated analytics view.'
  },
  {
    id: 'hostel-management',
    title: 'Hostel Management System',
    categoryLabel: 'Full-Stack Web App',
    pitch: 'Relational web application for managing room allocation, occupancy tracking, and student mapping.',
    problem: 'Manual room allocation and occupancy tracking is error-prone and leads to double-booking and inaccurate vacancy data.',
    solution: 'A PHP/MySQL system that manages room inventory, student check-in/check-out, and automated vacancy calculation.',
    architecture: 'Client (HTML/CSS/JS) → PHP backend → MySQL relational database',
    tech: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS'],
    challenges: 'Preventing double-booking under concurrent room allocation requests; keeping vacancy calculations accurate as occupancy changes in real time.',
    decisions: 'Focused on database normalization and efficient query handling; capacity logic blocks allocation when rooms are full and surfaces available rooms first, prioritizing correctness over allowing manual overrides.',
    highlights: [
      'Room inventory with capacity and real-time availability status',
      'Student check-in/check-out with date logging',
      'Automated vacancy calculation based on current occupancy',
      'Fee status tracking linked to individual student accounts'
    ],
    impact: 'Designed to replace manual, spreadsheet-based hostel administration with a structured, queryable system.',
    screenshotsPlaceholder: 'TODO: replace with Hostel Management System screenshot asset',
    githubUrl: 'https://github.com/akshar-kakadiya',
    liveUrl: null,
    liveNote: 'Available for demonstration on local environment.',
    futureImprovements: 'Add automated notifications for upcoming vacancies; add an admin analytics view for occupancy trends.'
  }
];

export const archivedProjects = [
  {
    id: 'school-management',
    title: 'School Management System',
    tech: ['PHP', 'MySQL', 'JavaScript'],
    summary: 'Role-based administrative tool managing student enrollment, fee collection, and staff salary processing.',
    githubUrl: 'https://github.com/akshar-kakadiya'
  },
  {
    id: 'college-management',
    title: 'College Management System',
    tech: ['PHP', 'MySQL', 'SQL'],
    summary: 'Relational database project for course registration, department mapping, and student academic tracking.',
    githubUrl: 'https://github.com/akshar-kakadiya'
  }
];

export const explorationProjects = [
  {
    id: 'stress-analyzer',
    title: 'Student Stress Analyzer',
    type: 'Exploratory / Learning Project',
    tech: ['Python', 'Flask', 'Scikit-Learn'],
    summary: 'Academic Python project using decision tree classification to model student stress levels based on lifestyle input parameters.',
    githubUrl: 'https://github.com/akshar-kakadiya'
  }
];

export const experienceData = [
  {
    id: 'fullstack-dev',
    role: 'Full Stack Developer',
    company: 'Personal & Academic Projects',
    location: 'Bengaluru',
    period: '2023 — Present',
    points: [
      'Designed and built Chhatralay ERP, a role-based system handling authentication, real-time data access, and structured permissions across three user types',
      'Built relational database schemas in MySQL supporting multi-role administrative systems',
      'Developed REST APIs connecting frontend interfaces to backend logic across multiple full-stack projects',
      'Used Git for version control across all project work'
    ],
    tech: ['PHP', 'MySQL', 'JavaScript', 'Firebase', 'REST APIs', 'Git']
  },
  {
    id: 'seo-intern',
    role: 'SEO Intern',
    company: 'SEO Internship',
    location: 'On-site',
    period: '2025',
    points: [
      'Conducted keyword research and on-page SEO audits, applying technical fixes that improved page discoverability',
      'Used Google Search Console and Analytics to diagnose site performance issues, including crawl errors and load-time problems',
      'Learned to connect technical decisions (site structure, metadata, load speed) to measurable user-facing outcomes'
    ],
    tech: ['Technical SEO', 'Google Search Console', 'Google Analytics', 'Site Performance Tuning']
  }
];

export const skillPillars = [
  {
    id: 'engineering',
    title: 'Engineering',
    description: 'Core web technologies, language fundamentals, and full-stack systems',
    skills: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'Git', 'REST APIs']
  },
  {
    id: 'backend-data',
    title: 'Backend & Data',
    description: 'Database architecture, real-time data flow, and object-oriented fundamentals',
    skills: ['Firebase', 'SQL', 'OOP', 'Data Structures', 'Schema Normalization']
  }
];

export const secondarySkills = ['Flutter', 'Dart', 'Java', 'Python'];

export const educationData = [
  {
    id: 'mca',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University, Bengaluru',
    period: '2025 – 2027 (Expected)',
    badge: 'Currently Enrolled',
    details: 'Pursuing advanced studies in computer science with a focus on full-stack systems and software engineering.'
  },
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'NVPAS, CVM University, Gujarat',
    period: '2022 – 2025',
    badge: 'Completed',
    details: 'Foundation in programming, database systems, and software engineering. Built multiple full-stack projects.'
  }
];

export const contactData = {
  email: 'aksharkakadiya437@gmail.com',
  location: 'Bangalore, India',
  availability: 'Open to opportunities in Bangalore & Remote',
  githubUrl: 'https://github.com/akshar-kakadiya',
  linkedinUrl: 'https://www.linkedin.com/in/akshar-kakadiya-16a5b4273/'
};
