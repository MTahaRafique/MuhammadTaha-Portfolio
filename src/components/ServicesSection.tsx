import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe,
  Palette,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
  icon: typeof Smartphone;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Flutter Mobile App Development',
    description:
      'Cross-platform Android and iOS applications engineered with Flutter, Dart, and Firebase — featuring clean architecture, responsive screens, smooth animations, map integration, and real-time data.',
    highlights: [
      'Flutter',
      'Dart',
      'Firebase',
      'Firebase Auth',
      'Cloud Firestore',
      'Android Studio',
      'Map Integration',
      'REST APIs',
      'VS Code',
      'Git & GitHub',
    ],
    icon: Smartphone,
  },
  {
    number: '02',
    title: 'Web Development',
    description:
      'Fast, responsive web applications, dashboards, and database-backed management systems built across modern frontend, backend, relational database, and cloud deployment stacks.',
    highlights: [
      'HTML',
      'CSS',
      'JavaScript',
      'Three.js',
      'Python',
      'Flask',
      'FastAPI',
      'ASP.NET',
      'PostgreSQL',
      'MySQL',
      'Psycopg2',
      'Supabase',
      'Firebase',
      'Google Sign-In',
      'REST APIs',
      'Git & GitHub',
      'Vercel',
      'Render',
      'VS Code',
      'Visual Studio 2022',
    ],
    icon: Globe,
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'Clean, modern, user-focused interfaces designed with strong typography, balanced hierarchy, intuitive user flows, dark/light themes, and crisp interactive prototypes ready for development.',
    highlights: [
      'Figma',
      'Canva',
      'PhotoRoom',
      'Wireframing',
      'Prototyping',
      'Mobile App UI',
      'Web Interfaces',
      'Responsive Layouts',
      'Dark & Light Themes',
      'Visual Hierarchy',
    ],
    icon: Palette,
  },
  {
    number: '04',
    title: 'E-Commerce Store Management',
    description:
      'End-to-end Etsy and eBay store management covering product research, product hunting, SEO-focused listings, store branding, visual editing, advertising, order handling, and customer support.',
    highlights: [
      'Etsy',
      'eBay',
      'Product Research',
      'Product Hunting',
      'Listing Creation',
      'SEO Optimization',
      'Store Branding',
      'Digital Marketing & Ads',
      'Order Management',
      'Customer Communication',
      'Canva',
      'PhotoRoom',
    ],
    icon: ShoppingBag,
  },
];

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="services"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--text-muted)]">What I Offer</p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Services
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Practical development, design, and e-commerce store management services
              tailored to turn ideas into polished digital products.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 self-start text-sm font-semibold whitespace-nowrap transition-colors sm:self-end"
            style={{ color: 'var(--accent-text)' }}
          >
            <span>Start a conversation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Balanced 2x2 executive grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.number}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-7 hover:-translate-y-1 sm:p-8"
              >
                {/* Accent top border sweep on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  style={{
                    background:
                      'linear-gradient(90deg, var(--accent), var(--accent-text), transparent)',
                  }}
                />

                {/* Soft ambient hover corner glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition-opacity duration-400 group-hover:opacity-60"
                  style={{ backgroundColor: 'var(--accent-soft)' }}
                />

                {/* Top row: Icon + editorial index */}
                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className="flex h-13 w-13 items-center justify-center rounded-xl border transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3"
                    style={{
                      borderColor: 'var(--accent-border)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-text)',
                    }}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--accent-text)]">
                    {service.number}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="relative mt-3 max-w-[54ch] text-sm leading-[1.7] text-[var(--text-secondary)] sm:text-[15px]">
                  {service.description}
                </p>

                {/* Bottom technologies + action */}
                <div className="relative mt-auto pt-7">
                  <div className="border-t border-[var(--border-subtle)] pt-4">
                    <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                      Technologies &amp; Tools
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {service.highlights.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70 px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 group-hover:border-[var(--accent-border)]/45 group-hover:text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
