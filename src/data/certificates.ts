export type CertificateGroup =
  | 'All'
  | 'AI & Data'
  | 'Training & Academic'
  | 'Internship & E-Commerce';

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  group: Exclude<CertificateGroup, 'All'>;
  program?: string;
  completionInfo: string;
  duration?: string;
  issueDate?: string;
  grade?: string;
  trainingMode?: string;
  location?: string;
  institute?: string;
  credentialId?: string;
  verifyUrl?: string;
  imagePath: string;
  assetLabel: string;
  topics: string[];
  privacyNote?: string;
  needsDetails?: boolean;
}

export const CERTIFICATE_GROUPS: CertificateGroup[] = [
  'All',
  'AI & Data',
  'Training & Academic',
  'Internship & E-Commerce',
];

/**
 * Original certificate images and printed verification URLs/IDs.
 * Do NOT invent verification URLs for certificates without one printed.
 * Redact private CNIC / registration numbers on physical scans before publishing.
 */
export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'navttc-ai',
    title: 'Machine Learning / Deep Learning — Artificial Intelligence',
    organization: 'Government of Pakistan — NAVTTC',
    group: 'Training & Academic',
    program: "Prime Minister's Youth Skills Development Program (PMYSDP Batch III)",
    institute: 'Adan Institute of Technology',
    location: 'Gujrat',
    duration: '12 February 2026 – 20 May 2026',
    issueDate: '23 June 2026',
    grade: 'A+',
    trainingMode: 'Physical / On-site Training',
    completionInfo: 'Issued 23 June 2026 · Grade A+',
    imagePath: '/assets/aistudio/image_495fa10a.png',
    assetLabel: 'public/assets/aistudio/image_495fa10a.png',
    privacyNote:
      'Privacy reminder: The Registration No. and CNIC No. on this scan are only lightly crossed out. Replace it with a fully blurred/blackened copy before publishing publicly.',
    topics: [
      'Python Programming',
      'Supervised Machine Learning',
      'Unsupervised Machine Learning',
      'Clustering',
      'Linear Regression',
      'Logistic Regression',
      'CNN',
      'KNN',
      'Practical Machine Learning Projects',
    ],
  },
  {
    id: 'google-ai-professional',
    title: 'Google AI Professional Certificate',
    organization: 'Google / Coursera',
    group: 'AI & Data',
    issueDate: 'Sep 15, 2026',
    completionInfo: 'Issued Sep 15, 2026 · 8 Courses',
    credentialId: 'KW1CMGCH5YNS',
    verifyUrl: 'https://coursera.org/verify/professional-cert/KW1CMGCH5YNS',
    imagePath: '/assets/aistudio/image_fd49db4d.png',
    assetLabel: 'public/assets/aistudio/image_fd49db4d.png',
    topics: [
      'AI Fundamentals',
      'AI for Brainstorming and Planning',
      'AI for Research and Insights',
      'AI for Writing and Communicating',
      'AI for Content Creation',
      'AI for Data Analysis',
      'AI for App Building',
      'AI for App Deployment',
    ],
  },
  {
    id: 'google-prompting-essentials',
    title: 'Google Prompting Essentials',
    organization: 'Google / Coursera',
    group: 'AI & Data',
    issueDate: 'Jul 28, 2026',
    completionInfo: 'Issued Jul 28, 2026 · 4 Courses',
    credentialId: '99YL2LLSV56N',
    verifyUrl: 'https://coursera.org/verify/specialization/99YL2LLSV56N',
    imagePath: '/assets/aistudio/image_9f96bfb5.png',
    assetLabel: 'public/assets/aistudio/image_9f96bfb5.png',
    topics: [
      'Start Writing Prompts like a Pro',
      'Design Prompts for Everyday Work Tasks',
      'Speed Up Data Analysis and Presentation Building',
      'Use AI as a Creative or Expert Partner',
    ],
  },
  {
    id: 'google-ai-essentials',
    title: 'Google AI Essentials',
    organization: 'Google / Coursera',
    group: 'AI & Data',
    issueDate: 'Jul 14, 2026',
    completionInfo: 'Issued Jul 14, 2026 · 5 Courses',
    credentialId: 'P6TWQ3ZUQ7V5',
    verifyUrl: 'https://coursera.org/verify/specialization/P6TWQ3ZUQ7V5',
    imagePath: '/assets/aistudio/image_a2d44cc7.png',
    assetLabel: 'public/assets/aistudio/image_a2d44cc7.png',
    topics: [
      'Introduction to AI',
      'Maximize Productivity With AI Tools',
      'Discover the Art of Prompting',
      'Use AI Responsibly',
      'Stay Ahead of the AI Curve',
    ],
  },
  {
    id: 'google-business-intelligence',
    title: 'Google Business Intelligence Professional Certificate',
    organization: 'Google / Coursera',
    group: 'AI & Data',
    issueDate: 'Sep 15, 2026',
    completionInfo: 'Issued Sep 15, 2026 · 4 Courses',
    credentialId: 'XRBF974TP39O',
    verifyUrl: 'https://coursera.org/verify/professional-cert/XRBF974TP39O',
    imagePath: '/assets/aistudio/image_c07cd2eb.png',
    assetLabel: 'public/assets/aistudio/image_c07cd2eb.png',
    topics: [
      'Foundations of Business Intelligence',
      'The Path to Insights: Data Models and Pipelines',
      'Decisions, Decisions: Dashboards and Reports',
      'Accelerate Your Job Search with AI',
    ],
  },
  {
    id: 'google-advanced-data-analytics',
    title: 'Google Advanced Data Analytics Professional Certificate',
    organization: 'Google / Coursera',
    group: 'AI & Data',
    issueDate: 'Jul 23, 2026',
    completionInfo: 'Issued Jul 23, 2026 · 7 Courses',
    credentialId: 'LVYLIWSK07ZQ',
    verifyUrl: 'https://coursera.org/verify/professional-cert/LVYLIWSK07ZQ',
    imagePath: '/assets/aistudio/image_752bf9bc.png',
    assetLabel: 'public/assets/aistudio/image_752bf9bc.png',
    topics: [
      'Foundations of Data Science',
      'Go Beyond the Numbers: Translate Data into Insights',
      'The Power of Statistics',
      'Regression Analysis: Simplify Complex Data Relationships',
      'The Nuts and Bolts of Machine Learning',
      'Google Advanced Data Analytics Capstone',
      'Accelerate Your Job Search with AI',
    ],
  },
  {
    id: 'crash-course-python',
    title: 'Crash Course on Python',
    organization: 'Google / Coursera',
    group: 'Training & Academic',
    issueDate: 'Aug 17, 2026',
    completionInfo: 'Issued Aug 17, 2026 · Course Certificate',
    credentialId: '4OZPUILO68XX',
    verifyUrl: 'https://coursera.org/verify/4OZPUILO68XX',
    imagePath: '/assets/aistudio/image_460cbacf.png',
    assetLabel: 'public/assets/aistudio/image_460cbacf.png',
    topics: [
      'Authorized by Google and offered through Coursera',
      'Python programming fundamentals',
      'Automation & scripting basics',
    ],
  },
  {
    id: 'internship-certificate',
    title: 'Internship Completion Certificate — Mobile Application Development (Flutter)',
    organization: 'bVoiR Technologies',
    group: 'Internship & E-Commerce',
    program: 'Cross-Platform Mobile Application Development Internship',
    duration: '1 July 2026 – 31 August 2026 (≈360 hours)',
    issueDate: '31 August 2026',
    completionInfo: 'Issued 31 August 2026 · 2-Month Internship (360 hours)',
    imagePath: '/assets/aistudio/image_8d4fd99e.png',
    assetLabel: 'public/assets/aistudio/image_8d4fd99e.png',
    topics: [
      'Mobile Application Development using Flutter',
      'Cross-platform application development',
      'Development & implementation activities',
      'Testing & debugging workflows',
      'Signed by Imran Ullah, Chief Technology Officer',
    ],
  },
  {
    id: 'ecommerce-certificate',
    title: 'E-Commerce Excellence Program',
    organization: 'Optimizing Us',
    group: 'Internship & E-Commerce',
    program: 'Certificate of Achievement',
    issueDate: '15 September 2025',
    completionInfo: 'Issued 15 September 2025 · Certificate of Achievement',
    imagePath: '/assets/aistudio/image_fa35efde.png',
    assetLabel: 'public/assets/aistudio/image_fa35efde.png',
    topics: [
      'Product Research',
      'Store Management',
      'Listing Optimization',
      'Digital Marketing',
      'Sales Growth Strategies',
      'Signed by Suneer Yaqob, Founder & CEO',
    ],
  },
];
