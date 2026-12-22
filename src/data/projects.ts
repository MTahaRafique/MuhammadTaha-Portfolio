export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'Mobile Applications'
  | 'AI & Machine Learning'
  | 'Data Analytics';

export interface RoleBreakdown {
  role: string;
  capabilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  category: Exclude<ProjectCategory, 'All'>;
  secondaryCategories?: Exclude<ProjectCategory, 'All'>[];
  description: string;
  longDescription?: string;
  technologies: string[];
  /**
   * Main image path (supports local /assets/aistudio/... or /assets/projects/...).
   * When the image file is missing, an intentional placeholder card is shown.
   */
  thumbnail: string;
  screenshots: string[];
  previewFit?: 'cover' | 'contain';
  previewBg?: 'light' | 'dark' | 'auto' | 'blur';
  assetFolderLabel: string;
  timeline?: string;
  liveUrl?: string;
  githubUrl?: string;
  apkUrl?: string;
  videoUrl?: string;
  status?: 'Completed' | 'In Progress' | 'Final Year Project';
  featured?: boolean;
  isMobile?: boolean;
  features: string[];
  qrTypes?: string[];
  roleBreakdowns?: RoleBreakdown[];
  notes?: string;
  blueprintMotif:
    | 'qr'
    | 'weather'
    | 'library'
    | 'games'
    | 'people'
    | 'smartlearn'
    | 'notes'
    | 'medicore'
    | 'career'
    | 'grocery'
    | 'titanic'
    | 'traffic'
    | 'housing';
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'Mobile Applications',
  'AI & Machine Learning',
  'Data Analytics',
];

/**
 * Centralized project registry — strictly sorted newest to oldest by completion/latest date.
 * To add a GitHub repo link, paste the URL into githubUrl below.
 * Empty URLs automatically hide their corresponding action buttons (no dead links).
 */
export const PROJECTS: ProjectItem[] = [
  // 1. Sep 2026 – Mar 2027 (Expected)
  {
    id: 'smartlearn-ai',
    title: 'SmartLearn AI',
    subtitle: 'Final Year Project — AI-Powered Personalized Learning Platform',
    category: 'AI & Machine Learning',
    secondaryCategories: ['Web Development'],
    description:
      'An AI-powered personalized learning platform that helps users study from their own uploaded documents and PDFs, keeping answers strictly grounded in the provided material.',
    longDescription:
      'SmartLearn AI is a Final Year Project designed around focused, document-grounded studying. Users upload their own educational documents and PDFs, ask questions answered strictly from that uploaded content, generate topic-based quizzes, and track weak points for revision and further preparation.',
    technologies: ['Document Processing', 'AI Q&A (Grounded)', 'PDF Analysis'],
    thumbnail: '/assets/aistudio/image_8fc3ce29.png',
    screenshots: ['/assets/aistudio/image_8fc3ce29.png'],
    previewFit: 'cover',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_8fc3ce29.png',
    timeline: '10 Sep 2026 – Mar 2027 (Expected)',
    liveUrl: '',
    githubUrl: '',
    videoUrl: '',
    status: 'Final Year Project',
    featured: true,
    features: [
      'Upload learning documents and PDFs.',
      'Ask questions about uploaded documents.',
      'AI answers grounded strictly in uploaded material only.',
      'AI-generated quizzes and topic-based quizzes.',
      'Personalized learning roadmaps.',
      'Weak-point analysis based on quiz mistakes.',
      'Suggestions for revision and further preparation.',
      'Learning progress reports.',
      'Certificate generation.',
      'User profile management.',
    ],
    notes:
      'Currently in active development (no live demo yet — expected completion March 2027). The question-answering workflow stays strictly grounded in uploaded learning content.',
    blueprintMotif: 'smartlearn',
  },

  // 2. 4 Sep 2026 – 4 Nov 2026
  {
    id: 'grocery-app',
    title: 'Grocery Store App',
    subtitle: 'Online Shopping & Delivery Application',
    category: 'Mobile Applications',
    description:
      'A Flutter grocery shopping and delivery app with separate Admin and Customer dashboards, live location sharing for delivery, order tracking, and product reviews.',
    technologies: ['Flutter', 'Dart', 'Firebase', 'Map Integration'],
    thumbnail: '/assets/aistudio/image_97ef0499.png',
    screenshots: ['/assets/aistudio/image_97ef0499.png'],
    previewFit: 'contain',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_97ef0499.png',
    timeline: '4 Sep 2026 – 4 Nov 2026',
    apkUrl: '',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    isMobile: true,
    features: [
      'Separate Admin and Customer dashboards.',
      'Live location sharing with the shop owner for delivery.',
      'Order acceptance check and status tracking.',
      'Product browsing, ordering, and customer reviews.',
    ],
    roleBreakdowns: [
      {
        role: 'Admin Dashboard',
        capabilities: [
          'Add and manage products',
          'View and manage orders',
          'View customer reviews',
          'View customer profiles and information',
        ],
      },
      {
        role: 'Customer Dashboard',
        capabilities: [
          'Browse products and place orders',
          'Share live location for delivery',
          'Check order acceptance and track order status',
          'Submit product reviews',
          'Edit personal profile',
        ],
      },
    ],
    blueprintMotif: 'grocery',
  },

  // 3. 12 Aug 2026 – 1 Sep 2026
  {
    id: 'career-app',
    title: 'Career App',
    subtitle: 'AI Career Development Application',
    category: 'Mobile Applications',
    secondaryCategories: ['AI & Machine Learning'],
    description:
      'A Flutter career development application featuring an AI chatbot, CV analysis, jobs section, daily improvement tasks, ATS score guidance, and interview practice.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    thumbnail: '/assets/aistudio/image_7b9a84ad.png',
    screenshots: ['/assets/aistudio/image_7b9a84ad.png'],
    previewFit: 'contain',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_7b9a84ad.png',
    timeline: '12 Aug 2026 – 1 Sep 2026',
    apkUrl: '',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    isMobile: true,
    features: [
      'Home dashboard.',
      'AI chatbot.',
      'CV analysis.',
      'Jobs section.',
      'User profile.',
      'Daily improvement tasks.',
      'ATS score improvement guidance.',
      'Interview practice tasks.',
    ],
    notes: 'Specific AI model/API integration details can be added once confirmed.',
    blueprintMotif: 'career',
  },

  // 4. 27 Jul 2026 – 10 Aug 2026
  {
    id: 'medicore',
    title: 'MediCore',
    subtitle: 'Medical Appointment & Healthcare Management App',
    category: 'Mobile Applications',
    description:
      'A Flutter healthcare management mobile app connecting Admin, Doctor, and Patient interfaces for appointments, doctor timings, availability, and fee information.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    thumbnail: '/assets/aistudio/image_94742653.png',
    screenshots: ['/assets/aistudio/image_94742653.png'],
    previewFit: 'contain',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_94742653.png',
    timeline: '27 Jul 2026 – 10 Aug 2026',
    apkUrl: '',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    featured: true,
    isMobile: true,
    features: [
      'Appointment management.',
      'Doctor schedule and timing management.',
      'Doctor availability viewing.',
      'Doctor fee information.',
      'Patient and doctor management.',
      'Dedicated Admin management interface.',
    ],
    roleBreakdowns: [
      {
        role: 'Admin',
        capabilities: ['Patient management', 'Doctor management', 'Admin management interface'],
      },
      {
        role: 'Doctor',
        capabilities: ['Schedule & timing management', 'Availability updates', 'Fee information'],
      },
      {
        role: 'Patient',
        capabilities: ['View doctor availability & fees', 'Manage appointments'],
      },
    ],
    blueprintMotif: 'medicore',
  },

  // 5. 20 Jul 2026 – 25 Jul 2026
  {
    id: 'notes-app',
    title: 'Notes App',
    subtitle: 'My Notes Pad — Mobile Notes Application',
    category: 'Mobile Applications',
    description:
      'A mobile notes application developed with Flutter, Dart, and Firebase.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    thumbnail: '/assets/aistudio/image_fcd66172.png',
    screenshots: ['/assets/aistudio/image_fcd66172.png'],
    previewFit: 'contain',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_fcd66172.png',
    timeline: '20 Jul 2026 – 25 Jul 2026',
    apkUrl: '',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    isMobile: true,
    features: [
      'Built with Flutter and Dart.',
      'Integrated with Firebase.',
      'Additional screenshots and feature notes can be expanded when provided.',
    ],
    blueprintMotif: 'notes',
  },

  // 6. 7 Jun 2024 – 3 Jul 2026
  {
    id: 'weather-app',
    title: 'Weather Application',
    subtitle: 'API-Driven Live Forecast Web App',
    category: 'Web Development',
    description:
      'A web-based weather application built with Python and Flask that retrieves weather data through an API and presents it in a clean, user-friendly interface.',
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'Weather API'],
    thumbnail: '/assets/aistudio/image_bd662d03.png',
    screenshots: ['/assets/aistudio/image_bd662d03.png'],
    previewFit: 'contain',
    previewBg: 'light',
    assetFolderLabel: 'public/assets/aistudio/image_bd662d03.png',
    timeline: '7 Jun 2024 – 3 Jul 2026',
    liveUrl: 'https://weather-1-i5f2.onrender.com',
    githubUrl: 'https://github.com/MTahaRafique/weather-',
    videoUrl: '',
    status: 'Completed',
    features: [
      'Retrieves weather information dynamically through a weather API.',
      'Clean Flask-rendered frontend built with HTML and CSS.',
      'Deployed live on Render.',
    ],
    blueprintMotif: 'weather',
  },

  // 7. 12 Aug 2025 – 12 Nov 2025
  {
    id: 'vantage-people',
    title: 'Vantage People',
    subtitle: 'Employee Management System',
    category: 'Web Development',
    description:
      'A comprehensive employee management platform with separate Admin, HR Manager, and Employee roles featuring attendance, leave tracking, payroll calculations, and analytics.',
    longDescription:
      'Vantage People streamlines workforce management across three role-based portals backed by Firebase Authentication, Google Sign-In, and Cloud Firestore. It combines daily operational workflows with department analytics, salary slips, and Excel/PDF reporting.',
    technologies: ['Firebase Authentication', 'Google Sign-In', 'Cloud Firestore'],
    thumbnail: '/assets/aistudio/image_cbbbafb7.png',
    screenshots: ['/assets/aistudio/image_cbbbafb7.png'],
    previewFit: 'contain',
    previewBg: 'blur',
    assetFolderLabel: 'public/assets/aistudio/image_cbbbafb7.png',
    timeline: '12 Aug 2025 – 12 Nov 2025',
    liveUrl: 'https://employee-management-system-ten-teal.vercel.app',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    featured: true,
    features: [
      'Dashboard with total, active, and inactive employees, departments, attendance, pending leaves, and monthly payroll.',
      'Employee growth charts, department distribution charts, attendance analytics, and recent activities.',
      'Employee CRUD with profile photo upload and compression, search, and filters.',
      'Automatic working-hour and leave day calculation with annual leave balances.',
      'Payroll calculations and PDF salary slip generation.',
      'Reports for employees, departments, attendance, leaves, and payroll with Excel and PDF exports.',
      'Real-time notifications, global search, dark/light theme, and responsive desktop/mobile layout.',
    ],
    roleBreakdowns: [
      {
        role: 'Admin',
        capabilities: [
          'Full system access',
          'User role management',
          'Employee management',
          'Payroll overrides',
          'System settings',
          'Sample data initialization',
        ],
      },
      {
        role: 'HR Manager',
        capabilities: [
          'Employee management',
          'Department management',
          'Attendance management',
          'Leave approval and rejection',
          'Payroll processing',
          'Reports and analytics',
        ],
      },
      {
        role: 'Employee',
        capabilities: [
          'Personal profile',
          'Attendance check-in and check-out',
          'Leave applications',
          'Leave balance tracking',
          'Personal PDF salary slips',
        ],
      },
    ],
    notes: 'Additional confirmed frontend technologies can be added to the project data file.',
    blueprintMotif: 'people',
  },

  // 8. 4 Feb 2025 – 11 May 2025
  {
    id: 'gameverse',
    title: 'GameVerse',
    subtitle: 'Interactive Mini Games Platform',
    category: 'Web Development',
    description:
      'A responsive interactive mini-games hub featuring a game selection dashboard, score tracking, dark/light themes, and smooth gameplay transitions.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    thumbnail: '/assets/aistudio/image_ea29c7a3.png',
    screenshots: ['/assets/aistudio/image_ea29c7a3.png'],
    previewFit: 'contain',
    previewBg: 'light',
    assetFolderLabel: 'public/assets/aistudio/image_ea29c7a3.png',
    timeline: '4 Feb 2025 – 11 May 2025',
    liveUrl: 'https://games-cyan-eta.vercel.app',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    features: [
      'Game selection dashboard.',
      'Rock Paper Scissors, Snake, Number Guessing, Tic Tac Toe, plus one additional mini-game slot.',
      'Responsive user interface.',
      'Game logic and interactive gameplay with score tracking.',
      'Dark and light themes.',
      'Smooth animations and transitions.',
    ],
    blueprintMotif: 'games',
  },

  // 9. 4 Oct 2024 – 19 Dec 2024
  {
    id: 'library-system',
    title: 'Library Management System',
    subtitle: 'Database-Backed Web Platform',
    category: 'Web Development',
    description:
      'A Flask and PostgreSQL library management system covering admin authentication, book and member management, book issuing/returning, due dates, and fine tracking.',
    technologies: ['Python', 'Flask', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript', 'Psycopg2'],
    thumbnail: '/assets/aistudio/image_b7e410eb.png',
    screenshots: ['/assets/aistudio/image_b7e410eb.png'],
    previewFit: 'cover',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_b7e410eb.png',
    timeline: '4 Oct 2024 – 19 Dec 2024',
    liveUrl: 'https://librarypros-1.onrender.com',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    features: [
      'Admin login and database-backed user authentication.',
      'Book management and member management.',
      'Book issuing and returning workflows.',
      'Issue, due, and return date tracking.',
      'Fine management.',
      'Relational PostgreSQL database tables via Psycopg2.',
      'Environment-based database configuration.',
      'Deployed live on Render.',
    ],
    blueprintMotif: 'library',
  },

  // 10. 25 Jan 2024 – 25 Mar 2024
  {
    id: 'qr-generator',
    title: 'QR Code Generator',
    subtitle: 'QR Scan — Multi-Purpose QR Code Utility',
    category: 'Web Development',
    description:
      'A multi-purpose QR Code Generator supporting nine different QR code types, including file sharing through QR codes.',
    technologies: ['Web Application', 'QR Encoding', 'File Sharing'],
    thumbnail: '/assets/aistudio/image_bd45ff4e.png',
    screenshots: ['/assets/aistudio/image_bd45ff4e.png'],
    previewFit: 'contain',
    previewBg: 'light',
    assetFolderLabel: 'public/assets/aistudio/image_bd45ff4e.png',
    timeline: '25 Jan 2024 – 25 Mar 2024',
    liveUrl: 'https://qrcode-pro-cuqr.onrender.com',
    githubUrl: '',
    videoUrl: '',
    status: 'Completed',
    features: [
      'Supports nine distinct QR code formats from a unified interface.',
      'Includes File QR Code support for sharing files via QR codes.',
      'Completed in 2 months (25 Jan 2024 – 25 Mar 2024).',
    ],
    qrTypes: [
      'URL QR Code',
      'Text QR Code',
      'Email QR Code',
      'Phone QR Code',
      'Wi-Fi QR Code',
      'SMS QR Code',
      'Contact / vCard QR Code',
      'Location QR Code',
      'File QR Code',
    ],
    blueprintMotif: 'qr',
  },

  // AI & MACHINE LEARNING / DATA ANALYTICS (no dates provided yet)
  {
    id: 'gtsrb',
    title: 'German Traffic Sign Recognition',
    subtitle: 'GTSRB Deep Learning Project',
    category: 'AI & Machine Learning',
    description:
      'A deep learning project trained on the German Traffic Sign Recognition Benchmark (GTSRB) dataset using MobileNetV3, covering dataset preparation, training, and evaluation.',
    technologies: ['Python', 'MobileNetV3', 'Deep Learning'],
    thumbnail: '/assets/aistudio/image_01ccb4a0.png',
    screenshots: ['/assets/aistudio/image_01ccb4a0.png'],
    previewFit: 'cover',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_01ccb4a0.png',
    githubUrl: '',
    status: 'Completed',
    featured: true,
    features: [
      'Dataset preparation using the German Traffic Sign Recognition Benchmark (GTSRB).',
      'Model training with MobileNetV3.',
      'Performance evaluation and accuracy comparison before and after training.',
      'Improved model accuracy observed after training.',
    ],
    notes:
      'Exact accuracy percentages are intentionally omitted until verified notebook evaluation charts are added.',
    blueprintMotif: 'traffic',
  },
  {
    id: 'titanic-analysis',
    title: 'Titanic Dataset Analysis',
    subtitle: 'Exploratory Data Analysis',
    category: 'Data Analytics',
    secondaryCategories: ['AI & Machine Learning'],
    description:
      'Exploratory analysis of the Titanic dataset examining dataset structure, patterns, and visualizations.',
    technologies: ['Python', 'Data Analysis'],
    thumbnail: '/assets/aistudio/image_adde7606.png',
    screenshots: ['/assets/aistudio/image_adde7606.png'],
    previewFit: 'cover',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_adde7606.png',
    githubUrl: '',
    status: 'Completed',
    features: [
      'Dataset overview and structured inspection.',
      'Exploratory data analysis.',
      'Prepared space for verified charts and notebook visualizations.',
    ],
    notes:
      'Specific libraries, algorithms, and evaluation metrics will be listed once confirmed from the notebook.',
    blueprintMotif: 'titanic',
  },
  {
    id: 'usa-housing',
    title: 'USA Housing Dataset Analysis',
    subtitle: 'Exploratory Data Analysis',
    category: 'Data Analytics',
    description:
      'Exploratory analysis of the USA Housing dataset studying housing prices, patterns, and feature relationships.',
    technologies: ['Python', 'Data Analysis'],
    thumbnail: '/assets/aistudio/image_df7082b2.png',
    screenshots: ['/assets/aistudio/image_df7082b2.png'],
    previewFit: 'cover',
    previewBg: 'dark',
    assetFolderLabel: 'public/assets/aistudio/image_df7082b2.png',
    githubUrl: '',
    status: 'Completed',
    features: [
      'Exploration of housing prices and patterns across the dataset.',
      'Study of relationships between dataset features.',
      'Structured slots for actual notebook visualizations and insights.',
    ],
    notes: 'No unconfirmed prediction model or algorithm is claimed.',
    blueprintMotif: 'housing',
  },
];
