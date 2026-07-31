/**
 * EDUCATION DATA CONFIGURATION
 * 
 * How to update when you complete your Master's (MCA):
 * 1. Change `active` from `true` to `false` (this automatically changes the pulsating red node to a green checkmark).
 * 2. Change `badge` from `'CURRENTLY ENROLLED'` to `'COMPLETED'`.
 * 3. Update `period` from `'2025 — 2027 (Expected)'` to `'2025 — 2027'`.
 */

export const educationTimeline = [
  {
    id: 'mca',
    period: '2025 — 2027 (Expected)',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'PES University',
    location: 'Bengaluru, India',
    description:
      'Pursuing advanced studies in computer science with a focus on full-stack web architectures, database optimization, and scalable software engineering.',
    badge: 'CURRENTLY ENROLLED',
    active: true, // SET TO false WHEN YOU GRADUATE
    modules: ['Full-Stack Architecture', 'Database Optimization', 'Web APIs', 'Data Structures'],
  },
  {
    id: 'bca',
    period: '2022 — 2025',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'NVPAS, CVM University',
    location: 'Gujarat, India',
    description:
      'Foundation in programming, relational database systems (MySQL), object-oriented design, and full-stack web applications.',
    badge: 'COMPLETED',
    active: false,
    modules: ['PHP & MySQL', 'OOP Fundamentals', 'Software Engineering', 'Relational Schemas'],
  },
];
