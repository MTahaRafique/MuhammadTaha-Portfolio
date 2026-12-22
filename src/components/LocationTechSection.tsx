import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import {
  TECH_CATEGORIES,
  TECHNOLOGIES,
  type TechCategory,
} from '../data/technologies';
import type { AccentTheme, ThemeMode } from '../hooks/useTheme';
import { EarthGlobe } from './EarthGlobe';
import { TechIcon } from './TechIcon';

interface LocationTechSectionProps {
  mode: ThemeMode;
  accent: AccentTheme;
}

const CATEGORY_HEADING_LABEL: Record<Exclude<TechCategory, 'All'>, string> = {
  Frontend: 'Frontend',
  Backend: 'Backend & Languages',
  Database: 'Database & Cloud',
  Mobile: 'Mobile Development',
  AI: 'AI & Machine Learning',
  Tools: 'Tools & Deployment',
};

export function LocationTechSection({ mode, accent }: LocationTechSectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('All');
  const [hoveredTechId, setHoveredTechId] = useState<string | null>(null);

  const filteredTechs = useMemo(() => {
    if (selectedCategory === 'All') return TECHNOLOGIES;
    return TECHNOLOGIES.filter((tech) => tech.category === selectedCategory);
  }, [selectedCategory]);

  const hoveredTech = hoveredTechId
    ? TECHNOLOGIES.find((t) => t.id === hoveredTechId)
    : null;

  return (
    <section
      id="stack"
      className="relative py-16 sm:py-24"
      aria-label="Location and Technology Stack"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Balanced row: Earth card stays naturally compact, never stretched vertically */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* LEFT CARD — LOCATION + REALISTIC 3D EARTH */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card surface-card-hover flex flex-col overflow-hidden rounded-2xl p-6 lg:col-span-5"
          >
            <div>
              <p className="text-xs font-medium text-[var(--text-muted)]">Based In</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {PERSONAL_INFO.location.label}
                </h2>
                <MapPin
                  className="h-5 w-5 shrink-0"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="my-4 flex items-center justify-center rounded-xl bg-[#040914] p-1 dark:bg-[#03060f]">
              <EarthGlobe mode={mode} accent={accent} />
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
              <span>Interactive 3D Earth</span>
              <span>Drag to rotate</span>
            </div>
          </motion.article>

          {/* RIGHT CARD — COMPACT BORDERLESS REAL ICONS WITH HOVER HIGHLIGHT */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card surface-card-hover flex flex-col rounded-2xl p-6 lg:col-span-7"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Core Stack &amp; Tools
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                  Technologies I Work With
                </h2>
              </div>

              <div className="min-h-[1.25rem] text-left sm:text-right">
                {hoveredTech ? (
                  <p
                    className="text-xs font-semibold transition-opacity"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {hoveredTech.name}
                    <span className="font-normal text-[var(--text-muted)]">
                      {' '}
                      · {CATEGORY_HEADING_LABEL[hoveredTech.category]}
                    </span>
                  </p>
                ) : (
                  <p className="text-xs tabular-nums text-[var(--text-muted)]">
                    {filteredTechs.length}{' '}
                    {filteredTechs.length === 1 ? 'technology' : 'technologies'}
                  </p>
                )}
              </div>
            </div>

            {/* Category Filter Bar */}
            <div
              className="mt-5 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/70 p-1"
              role="tablist"
              aria-label="Filter technologies by category"
            >
              {TECH_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(category);
                      setHoveredTechId(null);
                    }}
                    className={`relative min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer sm:px-3 ${
                      isActive
                        ? 'text-[var(--accent-on)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="tech-filter-pill"
                        transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                        className="absolute inset-0 rounded-lg"
                        style={{
                          backgroundColor: 'var(--accent)',
                          boxShadow: '0 6px 16px -6px var(--accent-glow)',
                        }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Compact Borderless Icon Showcase — Hover highlights selected tech cleanly */}
            <div
              className="mt-7 grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-6 md:grid-cols-8"
              onMouseLeave={() => setHoveredTechId(null)}
            >
              {filteredTechs.map((tech) => {
                const isHovered = hoveredTechId === tech.id;
                const isDimmed = hoveredTechId !== null && !isHovered;

                return (
                  <div
                    key={tech.id}
                    onMouseEnter={() => setHoveredTechId(tech.id)}
                    onFocus={() => setHoveredTechId(tech.id)}
                    onBlur={() => setHoveredTechId(null)}
                    tabIndex={0}
                    title={`${tech.name}${tech.description ? ` — ${tech.description}` : ''}`}
                    aria-label={`${tech.name}, ${CATEGORY_HEADING_LABEL[tech.category]}`}
                    className={`group relative flex flex-col items-center justify-start gap-1.5 rounded-xl py-1.5 outline-none transition-all duration-200 cursor-default ${
                      isDimmed ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    {/* Soft ambient highlight halo behind hovered icon (NO square border) */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-0 h-11 w-11 rounded-full blur-md transition-opacity duration-200 ${
                        isHovered ? 'opacity-85' : 'opacity-0'
                      }`}
                      style={{ backgroundColor: 'var(--accent-glow)' }}
                    />

                    {/* Crisp real-color brand icon */}
                    <span
                      className={`relative z-10 flex h-8 w-8 items-center justify-center transition-transform duration-200 ${
                        isHovered ? '-translate-y-1 scale-125' : ''
                      }`}
                    >
                      <TechIcon id={tech.id} className="h-6 w-6 sm:h-[26px] sm:w-[26px]" />
                    </span>

                    {/* Quiet label directly under icon, highlighted on hover */}
                    <span
                      className={`relative z-10 line-clamp-1 max-w-full px-0.5 text-center text-[10px] font-medium transition-colors duration-200 ${
                        isHovered
                          ? 'text-[var(--accent-text)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {tech.shortName || tech.name}
                    </span>

                    {/* Floating Tooltip for full name + detail */}
                    <span
                      role="tooltip"
                      className={`pointer-events-none absolute -top-9 left-1/2 z-30 -translate-x-1/2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-lg transition-all duration-150 whitespace-nowrap ${
                        isHovered
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-1 opacity-0'
                      }`}
                    >
                      {tech.name}
                      {tech.description ? (
                        <span className="text-[var(--text-muted)]">
                          {' '}
                          · {tech.description}
                        </span>
                      ) : null}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Quiet bottom hint matching Earth card rhythm */}
            <div className="mt-7 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
              <span>
                {selectedCategory === 'All'
                  ? 'Frontend · Backend · Database · Mobile · AI · Tools'
                  : CATEGORY_HEADING_LABEL[selectedCategory]}
              </span>
              <span className="hidden sm:inline">Hover to highlight</span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
