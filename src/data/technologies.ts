export type TechCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Mobile'
  | 'AI'
  | 'Tools';

export interface TechItem {
  id: string;
  name: string;
  shortName?: string;
  category: Exclude<TechCategory, 'All'>;
  description?: string;
}

export const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Mobile',
  'AI',
  'Tools',
];

/**
 * Exact confirmed technology categorization (32 total items, zero duplicates).
 * Intentionally excludes MongoDB, Node.js, and Express.js.
 */
export const TECHNOLOGIES: TechItem[] = [
  // 1. Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Frontend',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
  },
  {
    id: 'threejs',
    name: 'Three.js',
    category: 'Frontend',
    description: '3D graphics library',
  },

  // 2. Backend & Programming Languages
  {
    id: 'python',
    name: 'Python',
    category: 'Backend',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Backend',
  },
  {
    id: 'aspnet',
    name: 'ASP.NET',
    category: 'Backend',
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Backend',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend',
  },

  // 3. Database & Cloud Storage
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Database',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Database',
  },

  // 4. Mobile App Development
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile',
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Mobile',
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    category: 'Mobile',
  },

  // 5. AI & Machine Learning
  {
    id: 'openai',
    name: 'OpenAI',
    category: 'AI',
  },
  {
    id: 'gemini',
    name: 'Google Gemini',
    category: 'AI',
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'AI',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI',
  },
  {
    id: 'google-colab',
    name: 'Google Colab',
    category: 'AI',
    description: 'AI/ML coding & training',
  },

  // 6. Tools, IDEs, Design & Deployment
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
  },
  {
    id: 'visual-studio',
    name: 'Visual Studio 2022',
    shortName: 'VS 2022',
    category: 'Tools',
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'Tools',
    description: 'AI Code Editor',
  },
  {
    id: 'google-antigravity',
    name: 'Google Antigravity / IDX',
    shortName: 'Antigravity',
    category: 'Tools',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Tools',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Tools',
  },
  {
    id: 'photoroom',
    name: 'PhotoRoom',
    category: 'Tools',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Tools',
  },
  {
    id: 'render',
    name: 'Render',
    category: 'Tools',
  },
];
