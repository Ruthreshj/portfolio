export const RESUME = '/assets/Ruthresh_J_Resume.pdf';
export const EMAIL = 'ruthreshj017@gmail.com';

export const NAV = [['work', 'Work'], ['about', 'About'], ['process', 'Process'], ['skills', 'Skills'], ['contact', 'Contact']];

const TEAM = 'Team project, Aavoraa';

// Every project, in list order. FEATURED ones also get an illustrated card in Selected work.
export const PROJECTS = [
  { id: 'warehouse', title: 'Warehouse Management Software', kind: 'team', label: TEAM,
    summary: 'An AI-powered ERP that takes goods from purchase order to dispatch.',
    points: ['Four workflows: purchase orders, invoices, goods receipt and dispatch', 'Payment integration'], tech: 'ERP, AI, payments' },
  { id: 'crm', title: 'CRM & Workforce Software', kind: 'team', label: TEAM,
    summary: 'Customers, tasks, attendance and employees in one place.',
    points: ['Four automated workflows: CRM, tasks, attendance and employee management', 'Role-based access control'], tech: 'CRM, role-based access' },
  { id: 'textile', title: 'Textile ERP Software', kind: 'team', label: TEAM,
    summary: 'The yarn-to-fabric process, tracked from order to finance.',
    points: ['Six modules: orders, materials, inventory, production, dispatch and finance'], tech: 'ERP, textile' },
  { id: 'business', title: 'Business Management Platform', kind: 'team', label: TEAM,
    summary: 'Product, purchase and document workflows with AI invoice extraction.',
    points: ['18 mobile-first screens on a FastAPI back end with 285 endpoints and 55 PostgreSQL tables', 'Invoice extraction with Claude Vision and OCR across PDF and image files'], tech: 'React, FastAPI, PostgreSQL, Claude Vision' },
  { id: 'education', title: 'Education Management Platform', kind: 'team', label: TEAM,
    summary: 'Management software for education.',
    points: ['Functional modules and UI improvements', 'Deployment and integration'], tech: 'Education' },
  { id: 'b2b', title: 'B2B & B2C Platform', kind: 'team', label: TEAM,
    summary: 'One platform for business and retail customers.',
    points: ['Extended workflows with CRM and email integration'], tech: 'CRM, email integration' },
  { id: 'ai', title: 'AI-Powered Application', kind: 'team', label: TEAM,
    summary: 'AI features taken through to production release.',
    points: ['AI feature integration', 'Production release'], tech: 'AI' },
  { id: 'kidskadai', title: 'Kids Kadai', kind: 'own', label: 'Internship project',
    summary: 'A multi-vendor store for kids’ products, with separate admin, vendor and customer portals.',
    points: ['Front-end features across all three portals, built with the team during my internship', 'Razorpay for payments, Shiprocket API for live shipping and order tracking'], tech: 'Front end, Razorpay, Shiprocket' },
];
export const FEATURED = ['warehouse', 'crm', 'business', 'kidskadai'];

export const JOBS = [
  ['Aavoraa', 'Junior Software Developer, Oct 2026 – present. Working on ERP, CRM and warehouse software for clients.'],
  ['DNYX Business Solutions', 'Intern, Nov 2024 – May 2025. Developed and deployed three responsive web apps with Next.js, Node.js and Express, and built the company landing page.'],
  ['Prodigy InfoTech', 'Intern, Mar – Apr 2023. Built React interfaces and the Node.js, Express and SQL services behind them.'],
];
export const STUDY = [['Chennai Institute of Technology', 'B.E. Computer Science and Engineering, Sep 2022 – May 2026.']];

export const STATS = [['Web apps deployed at DNYX', '3'], ['LeetCode problems solved', '200+'], ['Coding contests entered', '125+'], ['CGPA, B.E. Computer Science', '8.40']];

export const STATEMENT = 'I’m Ruthresh, a computer science engineer from Chennai Institute of Technology. I deployed three web apps as an intern, and I like owning a feature from the first screen to the last query.';

export const STEPS = [
  ['Understand', 'Pin down who uses it and what they need to get done, before choosing a stack.'],
  ['Design', 'Lay the screens out in Figma and settle the components early.'],
  ['Build', 'React and Next.js on the front, Node.js, Express and SQL behind it.'],
  ['Ship', 'Deploy, then keep working on speed, responsiveness and SEO.'],
];

export const SKILLS = [
  ['Front end', ['JavaScript', 'React.js', 'Next.js', 'HTML', 'CSS', 'Responsive UI', 'SEO']],
  ['Back end', ['Node.js', 'Express.js', 'Spring Boot', 'Java', 'Python', 'SQL', 'REST APIs', 'JWT', 'WebSockets']],
  ['Tools', ['Git', 'GitHub', 'Figma', 'VS Code', 'AI tools', 'Razorpay', 'Shiprocket']],
];

export const BEYOND = [
  ['Competitions', [['Flipkart GRiD 5.0', 'Cleared Level 1.2 of the Software Development Track with Team Trio Code.'], ['LeetCode', '200+ problems solved, 65+ contests.'], ['CodeChef', '60+ contests.']]],
  ['Certifications', [['Introduction to IoT', 'NPTEL, IIT Kharagpur'], ['Automation Explorer', 'UiPath'], ['Web Development Bootcamp', 'Udemy'], ['MongoDB Basics for Students', 'MongoDB'], ['Introduction to Cyber Security', 'Cisco'], ['Python Essentials I and II', 'Cisco']]],
  ['Volunteering', [['Hackerz 2025', 'Social media team lead: strategy, content planning and execution.'], ['Takshashila 2025', 'Events coordinator.'], ['Green Campus Initiative', 'Planted trees around the college.']]],
];
