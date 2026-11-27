// Central content source for the portfolio. Aligned with Nandini Upadhyay's resume.

export const site = {
  name: 'Nandini Upadhyay',
  role: 'HR Operations Specialist',
  tagline: 'Global Onboarding · Background Verification · I-9 Compliance · HR Analytics',
  location: 'Mumbai, Maharashtra',
  email: 'nandiniupadhyayknw2@gmail.com',
  // Resume fallback in /public — used for local dev and as the seed uploaded to the Worker.
  // In production the live resume is served by the Worker ("/resume"), so it can be
  // re-uploaded from the admin panel without a redeploy.
  resumeUrl: 'resume.pdf',
  // Filename used when the resume is downloaded. Mirrors the Worker's
  // RESUME_FILENAME (wrangler.toml) so the static fallback and the Worker agree.
  resumeDownloadName: 'Nandini_Upadhyay_HR_Operations.pdf',
  // Cloudflare Worker backend (analytics + secure admin + resume storage).
  // TODO: set to Nandini's deployed Worker URL after `wrangler deploy`.
  // While it still contains "CHANGE-ME" the site keeps working: the resume link
  // falls back to /public and analytics beacons are skipped.
  workerUrl: 'https://CHANGE-ME.workers.dev',
  // TODO: set to https://<nandini-github-username>.github.io/<repo-name>
  url: 'https://CHANGE-ME.github.io/nandini-portfolio',
  description:
    'Detail-oriented HR Operations Specialist with 3.5+ years supporting global onboarding, background verification, and I-9/E-Verify compliance across the US & India — with strong HR analytics in Power BI and Excel.',
  socials: {
    email: 'mailto:nandiniupadhyayknw2@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nandini-upadhyay-5708771b8',
  },
  // "Developed by" credit shown in the footer. `url` is the PUBLIC LinkedIn
  // company page (not the admin dashboard link). TODO: set `name` to the studio's
  // display name.
  developer: {
    name: 'SoneWave Tech Lab',
    url: 'https://www.linkedin.com/company/sonewave-tech-lab',
  },
};

// Resolve the resume link. This ALWAYS returns the static copy in /public so the
// download works even if the Worker is down or removed (and with JS disabled).
// When the Worker is reachable, a small runtime script in Layout.astro upgrades
// these links to the Worker's /resume endpoint (the latest admin-uploaded PDF).
// That keeps the portfolio fully functional independent of the backend.
export function resumeHref(base: string): string {
  return `${base}/${site.resumeUrl}`;
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Initiatives', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const metrics = [
  { target: 200, suffix: '+', label: 'Form I-9 verifications monthly' },
  { target: 100, suffix: '%', label: 'USCIS & DHS compliance maintained' },
  { target: 3, suffix: '.5+', label: 'Years in HR operations' },
  { target: 5, suffix: '+', label: 'HRMS & screening platforms' },
];

export const whatIBuild = [
  {
    icon: 'user-check',
    title: 'Onboarding & Verification',
    body: 'End-to-end global onboarding — background checks, work authorization, and I-9 / E-Verify processing handled accurately and on time.',
  },
  {
    icon: 'shield-check',
    title: 'Compliance & Audit Readiness',
    body: 'USCIS, DHS, and HIPAA-aligned processes with airtight documentation that holds up to internal and external audits.',
  },
  {
    icon: 'bar-chart-3',
    title: 'HR Analytics & Reporting',
    body: 'Power BI dashboards and Excel reporting that turn HR data into clear KPIs, SLA tracking, and better decisions.',
  },
  {
    icon: 'workflow',
    title: 'HR Process Automation',
    body: 'Streamlined HR and TA workflows using Google Workspace, Zapier / Make, and AI tools to cut manual effort and errors.',
  },
];

export const skillGroups = [
  {
    icon: 'clipboard-check',
    title: 'HR Operations & Compliance',
    items: [
      'I-9 & E-Verify',
      'Background Verification (HireRight)',
      'Work Authorization (EMEA/APAC)',
      'Onboarding & Offboarding',
      'HR Documentation',
      'Data Accuracy & Confidentiality',
    ],
  },
  {
    icon: 'bar-chart-3',
    title: 'HR Analytics & Reporting',
    items: ['Power BI', 'MS Excel (Pivot, Validation)', 'HR Dashboards', 'KPI & SLA Tracking', 'Data Visualization'],
  },
  {
    icon: 'bot',
    title: 'AI & Automation',
    items: ['NotebookLM', 'Google Apps Script', 'ChatGPT / Gemini / Copilot', 'Zapier / Make', 'Workflow Automation'],
  },
  {
    icon: 'monitor',
    title: 'Systems & Platforms',
    items: ['Workday', 'SAP SuccessFactors', 'ATS', 'SharePoint', 'MS Office Suite', 'Google Workspace'],
  },
  {
    icon: 'users',
    title: 'Communication & Coordination',
    items: [
      'Cross-Functional (TA, Finance, Legal)',
      'Stakeholder Communication',
      'Escalation Handling',
      'Candidate Query Resolution',
      'Global HR Coordination',
    ],
  },
  {
    icon: 'sparkles',
    title: 'Strengths',
    items: [
      'Attention to Detail',
      'Process Improvement',
      'Confidentiality & Ethics',
      'Time Management',
      'Data-Driven Decisions',
      'Adaptability',
    ],
  },
];

export const experience = [
  {
    role: 'HR Operations Associate — I-9 & Employment Verification',
    company: 'Tata Consultancy Services (TCS)',
    link: 'https://www.tcs.com',
    period: 'Dec 2025 – Present',
    location: 'Mumbai, India',
    summary:
      'Processing US employment-eligibility verification at scale (on payroll with Tekskills Inc.), maintaining full federal compliance across a high-volume caseload.',
    points: [
      'Process 200+ Form I-9 verifications monthly in Workday for new hires and rehires at 100% USCIS/DHS compliance.',
      'Create, monitor, and resolve E-Verify cases — handling TNCs and FANs within federal timelines.',
      'Review and validate List A/B/C employment-eligibility documents for accuracy and authenticity.',
      'Process remote-hire I-9 verifications via authorized representatives across multi-state workforces.',
      'Support I-9 audit readiness, contributing to zero non-compliance findings in internal/external audits.',
    ],
  },
  {
    role: 'Human Resource Coordinator',
    company: 'The Shams Group',
    link: '#',
    period: 'Jun 2024 – Nov 2025',
    location: 'Remote',
    summary:
      'Owned global onboarding and background verification for US and India new hires and contractors, tightening SLA adherence and candidate experience.',
    points: [
      'Managed global onboarding, ensuring documentation and background checks were complete and compliant.',
      'Administered background verification via HireRight, reviewing reports and escalating complex cases.',
      'Coordinated work-authorization documentation, maintaining 100% accuracy for audit readiness.',
      'Monitored onboarding cases through HR systems and trackers to ensure SLA adherence.',
      'Partnered with Talent Acquisition and HR Services to resolve discrepancies and improve onboarding.',
    ],
  },
  {
    role: 'Human Resource Executive',
    company: 'Huntsmen & Barons',
    link: '#',
    period: 'Feb 2023 – Feb 2024',
    location: 'Pune, India',
    summary: 'Ran end-to-end onboarding, HR documentation, and compliance verification for new hires.',
    points: [
      'Oversaw end-to-end onboarding, HR documentation, and compliance verification.',
      'Ensured accuracy and completeness of employee data within HR systems and audit files.',
      'Processed HR transactions for attendance, timesheets, and exits with strict data-quality standards.',
      'Coordinated background checks and joining formalities with internal teams.',
      'Assisted engagement programs and performance documentation to improve retention.',
    ],
  },
  {
    role: 'Talent Specialist',
    company: 'Collabera',
    link: 'https://www.collabera.com',
    period: 'Oct 2022 – Feb 2023',
    location: 'Vadodara, India',
    summary: 'Supported recruitment operations and onboarding documentation across multiple regions.',
    points: [
      'Supported recruitment operations and onboarding documentation across regions.',
      'Managed candidate screening and background-validation workflows through the ATS.',
      'Built Excel trackers to monitor hiring and verification progress.',
    ],
  },
  {
    role: 'Human Resource Intern',
    company: 'Mars Exploration Aeronautical Ltd',
    link: '#',
    period: 'Mar 2022 – Apr 2022',
    location: 'Remote',
    summary: 'Supported recruitment, onboarding, and employee communications.',
    points: [
      'Supported recruitment, onboarding, and employee communications.',
      'Generated HR reports and dashboards; scheduled interviews and maintained candidate records.',
    ],
  },
];

// "Initiatives" — reframed from software projects to HR programs Nandini has led.
export const projects = [
  {
    image: 'i9-compliance',
    title: 'I-9 & E-Verify Compliance Program',
    domain: 'Employment Verification',
    role: 'HR Operations Associate',
    outcome: '200+ monthly verifications at 100% compliance',
    featured: true,
    summary:
      'Built and ran a high-volume US employment-eligibility verification workflow in Workday — from document validation to E-Verify case resolution — kept fully aligned with USCIS and DHS rules.',
    stats: [
      { value: '200+', label: 'I-9s per month' },
      { value: '100%', label: 'USCIS/DHS compliance' },
      { value: '0', label: 'audit findings' },
    ],
    highlights: [
      'Workday I-9 processing for new hires & rehires',
      'E-Verify TNC/FAN resolution within federal timelines',
      'List A/B/C document validation',
      'Multi-state remote-hire verification',
    ],
    tools: ['Workday', 'E-Verify', 'USCIS/DHS', 'I-9'],
  },
  {
    image: 'global-onboarding',
    title: 'Global Onboarding & Background Verification',
    domain: 'HR Operations',
    role: 'HR Coordinator',
    outcome: '100% audit-ready documentation',
    summary:
      'Standardized onboarding and background verification for US and India hires and contractors, tightening SLA adherence and the candidate experience.',
    highlights: [
      'End-to-end global onboarding',
      'HireRight background verification',
      'Work-authorization documentation',
      'SLA tracking across HR systems',
    ],
    tools: ['HireRight', 'HRMS', 'Trackers', 'Excel'],
  },
  {
    image: 'hr-analytics',
    title: 'HR Analytics & Reporting Dashboards',
    domain: 'HR Analytics',
    role: 'HR Analyst',
    outcome: 'Faster, data-driven HR decisions',
    summary:
      'Designed Power BI and Excel dashboards to track engagement, SLAs, and verification KPIs — turning raw HR data into clear, actionable reporting.',
    highlights: [
      'Power BI HR dashboards',
      'Pivot-table reporting & data validation',
      'KPI & SLA monitoring',
      'Data visualization for stakeholders',
    ],
    tools: ['Power BI', 'Excel', 'KPI Tracking'],
  },
  {
    image: 'hr-automation',
    title: 'HR Workflow Automation',
    domain: 'Process Improvement',
    role: 'HR Operations',
    outcome: 'Reduced manual effort and errors',
    summary:
      'Automated repetitive HR and TA tasks using Google Apps Script, Zapier / Make, and AI tools — streamlining reporting and case documentation.',
    highlights: [
      'Google Workspace / Apps Script automation',
      'Zapier / Make integrations',
      'AI-assisted case documentation (NotebookLM)',
      'Automated reporting',
    ],
    tools: ['Google Apps Script', 'Zapier', 'Make', 'NotebookLM'],
  },
  {
    image: 'employee-records',
    title: 'Employee Data & Records Management',
    domain: 'HR Compliance',
    role: 'HR Executive',
    outcome: 'Audit-grade data accuracy',
    summary:
      'Maintained accurate, confidential employee records and processed HR transactions — attendance, timesheets, and exits — to strict data-quality standards.',
    highlights: [
      'Employee data accuracy & confidentiality',
      'HR transactions (attendance, exits)',
      'Audit file maintenance',
      'Joining & exit formalities',
    ],
    tools: ['HRMS', 'MS Office', 'SharePoint'],
  },
];

export const education = {
  degree: 'B.Sc in Biotechnology',
  school: 'Sarojini Naidu Govt. Girls PG Autonomous College',
  period: '2019 – 2021',
  location: 'India',
};

// Repurposed as professional certifications (rendered under "Certifications").
export const awards = [
  { title: 'Advanced Certification in Strategic HR & Analytics', org: 'Expertrons · IIT Guwahati', date: '2023' },
  { title: 'SuccessFactors Employee Central — Complete Course', org: 'Udemy', date: '2023' },
  { title: 'HIPAA Business Associate Certification', org: 'HIPAA', date: '2023' },
  { title: 'Diploma in Computer Application', org: 'MCU', date: '2020' },
];

// TODO: adjust to Nandini's actual spoken languages if different.
export const languages = ['English', 'Hindi'];

export const services = [
  {
    icon: 'user-check',
    title: 'Onboarding & Verification',
    body: 'End-to-end onboarding with background checks, work authorization, and I-9 / E-Verify handled accurately and compliantly.',
    includes: ['Global onboarding (US & India)', 'Background verification (HireRight)', 'I-9 & E-Verify processing'],
  },
  {
    icon: 'shield-check',
    title: 'HR Compliance & Audit',
    body: 'Audit-ready HR processes and documentation aligned with USCIS, DHS, and HIPAA standards.',
    includes: ['Work-authorization management', 'Audit readiness & record-keeping', 'Confidential data handling'],
  },
  {
    icon: 'bar-chart-3',
    title: 'HR Analytics & Reporting',
    body: 'Dashboards and reporting that turn HR data into clear KPIs, SLA tracking, and better decisions.',
    includes: ['Power BI dashboards', 'Excel reporting & validation', 'KPI & SLA monitoring'],
  },
  {
    icon: 'workflow',
    title: 'HR Automation',
    body: 'Streamlined HR and TA workflows using automation and AI tools to cut manual effort and errors.',
    includes: ['Google Apps Script automation', 'Zapier / Make integrations', 'AI-assisted documentation'],
  },
];

// Work availability, surfaced in the Services CTA.
export const availability = 'Open to HR Operations, compliance, and people-analytics roles — full-time or contract.';
