export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'etsy-seller',
    title: 'Freelance E-Commerce Seller & Etsy Shop Owner',
    organization: 'Independent / Self-Employed',
    duration: 'March 2026 – Present',
    summary:
      'Independently operating an Etsy storefront from product sourcing through branding, optimization, and customer communication. The shop has started generating sales.',
    responsibilities: [
      'Independently managing an Etsy shop.',
      'Product research and product hunting.',
      'Product image editing and visual presentation.',
      'Product listing creation.',
      'SEO optimization.',
      'Store branding and management.',
      'Marketing and advertisements.',
      'Order management and customer interaction.',
    ],
    tags: ['Etsy', 'Product Research', 'SEO', 'Canva', 'PhotoRoom', 'Digital Marketing'],
  },
  {
    id: 'bvior-intern',
    title: 'App Development Intern',
    organization: 'Bvior Technologies',
    duration: '1 July 2026 – 1 September 2026',
    summary:
      'Focused on practical mobile application development using Flutter, Dart, and Firebase integration.',
    responsibilities: [
      'Mobile application development.',
      'Flutter and Dart.',
      'Firebase integration.',
      'Application development and practical implementation.',
    ],
    tags: ['Flutter', 'Dart', 'Firebase', 'Android Studio'],
  },
  {
    id: 'novaplex-intern',
    title: 'E-Commerce Marketing Intern',
    organization: 'Novaplex',
    duration: '15 June 2025 – 15 September 2025',
    summary:
      'Supported store setup, listing strategy, creative editing, and marketing workflows across eBay and Etsy marketplaces.',
    responsibilities: [
      'Creating and managing eBay and Etsy stores.',
      'Product hunting and research.',
      'Product listing creation.',
      'SEO optimization.',
      'Advertising and digital marketing.',
      'Product image editing using Canva and PhotoRoom.',
      'Store management.',
    ],
    tags: ['eBay', 'Etsy', 'SEO', 'Canva', 'PhotoRoom', 'Store Management'],
  },
];
