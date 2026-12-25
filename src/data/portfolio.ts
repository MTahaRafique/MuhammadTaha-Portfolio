export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  url: string;
  displayValue: string;
  isPlaceholder?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PERSONAL_INFO = {
  greeting: 'Assalam-o-Alaikum!',
  name: 'Muhammad Taha',
  initials: 'MT',
  title: 'Software Engineer | AI & Automation Enthusiast',
  location: {
    city: 'Jhelum',
    country: 'Pakistan',
    label: 'Jhelum, Pakistan',
    lat: 32.9425,
    lng: 73.7257,
    coordinatesText: '32.9425° N, 73.7257° E',
  },
  typewriterRoles: [
    'Software Engineer',
    'Flutter Developer',
    'AI & Automation Enthusiast',
    'Software Developer',
    'UI/UX Designer',
    'Web Developer',
  ],
  heroDescription:
    'I am a Software Engineering student passionate about Artificial Intelligence, Machine Learning, automation, and software development. I enjoy building practical digital solutions, intelligent applications, and modern software products while continuously learning emerging technologies.',
  aboutParagraphs: [
    'I am currently pursuing a Bachelor of Science in Software Engineering at the University of Gujrat (2023 – 2027). My work sits at the intersection of software engineering, artificial intelligence, mobile development, and practical digital problem-solving.',
    'Across web platforms, Flutter mobile apps, and Python-based machine learning projects, I focus on turning real requirements into clean, usable products. I enjoy experimenting with AI agents, document-grounded workflows, and automation while strengthening my foundations in relational databases, APIs, and modern interfaces.',
    'Alongside software development, I independently run a freelance e-commerce store on Etsy — handling product research, visual presentation, listing optimization, and customer communication. That hands-on experience shapes how I think about user needs, clarity, and shipping work people actually use.',
  ],
  education: {
    degree: 'Bachelor of Science in Software Engineering',
    institution: 'University of Gujrat (UOG)',
    duration: '2023 – 2027',
    location: 'Gujrat, Pakistan',
  },
  interests: [
    'Artificial Intelligence',
    'AI Agents and Automation',
    'Machine Learning',
    'Software Development',
    'Mobile Applications',
    'Data Analytics',
    'E-Commerce',
  ],
  assets: {
    profilePrimary: '/assets/aistudio/image_f40842f7.png',
    profileSecondary: '/assets/aistudio/image_c6128193.png',
    aboutPrimary: '/assets/aistudio/image_f40842f7.png',
    aboutSecondary: '/assets/aistudio/image_c6128193.png',
    /**
     * Attached real CV PDF served from public/assets/aistudio/.
     */
    cvUrl: '/assets/aistudio/MuhammadTaha_CV__1__6c7361b1.pdf',
    cvFileName: 'Muhammad-Taha-CV.pdf',
  },
  contact: {
    heading: "Let's Work Together",
    description:
      "Have an idea, project, or opportunity? I'd love to connect and explore how we can build something meaningful together.",
    /**
     * Direct contact email address & WhatsApp number (from CV: 0331-5634467).
     */
    email: 'muhammad.taha1402@gmail.com',
    whatsappNumber: '923315634467',
    whatsappDisplay: '+92 331 5634467',
    isEmailPlaceholder: false,
    /**
     * Sends form submissions directly to Muhammad Taha's Gmail via FormSubmit AJAX.
     * Can be overridden with VITE_CONTACT_FORM_ENDPOINT (e.g. Formspree) in .env.
     */
    formEndpoint:
      import.meta.env.VITE_CONTACT_FORM_ENDPOINT ||
      'https://formsubmit.co/ajax/muhammad.taha1402@gmail.com',
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/MTahaRafique',
      displayValue: 'github.com/MTahaRafique',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/muhammad-taha-8152733a8/',
      displayValue: 'linkedin.com/in/muhammad-taha-8152733a8',
      isPlaceholder: false,
    },
    {
      id: 'email',
      label: 'Email',
      url: 'https://mail.google.com/mail/?view=cm&fs=1&to=muhammad.taha1402@gmail.com',
      displayValue: 'muhammad.taha1402@gmail.com',
      isPlaceholder: false,
    },
  ] as SocialLink[],
};
