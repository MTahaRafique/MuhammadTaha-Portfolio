import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Download,
  ExternalLink,
  Github,
  Smartphone,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { BlueprintPreview } from './BlueprintPreview';
import { ProjectModal } from './ProjectModal';

function ProjectCard({
  project,
  onSelect,
  index,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hasLive = Boolean(project.liveUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());
  const hasApk = Boolean(project.apkUrl?.trim());

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
    >
      <div
        onClick={() => onSelect(project)}
        className="cursor-pointer"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Inspect details for ${project.title}`}
      >
        <BlueprintPreview project={project} aspectClass="aspect-[16/10]" />
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          {project.category}
          {project.status && project.status !== 'Completed'
            ? ` · ${project.status}`
            : ''}
        </p>

        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>

        {project.timeline && (
          <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
            <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{project.timeline}</span>
          </p>
        )}

        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        {project.qrTypes && project.qrTypes.length > 0 && (
          <p className="mt-3 text-xs text-[var(--text-muted)]">
            {project.qrTypes.length} formats: URL · Text · Email · Phone · Wi-Fi · SMS · vCard · Location · File
          </p>
        )}

        <p className="mt-4 text-xs text-[var(--text-muted)]">
          {project.technologies.join(' · ')}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="accent-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {hasLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {hasApk && (
            <a
              href={project.apkUrl}
              download
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>APK</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function MobileAppCard({
  project,
  onSelect,
  index,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
  index: number;
}) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hasApk = Boolean(project.apkUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.56,
        delay: Math.min(index * 0.08, 0.28),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="surface-card surface-card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 hover:-translate-y-1.5"
    >
      {/* Accent top border sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        style={{
          background:
            'linear-gradient(90deg, var(--accent), var(--accent-text), transparent)',
        }}
      />

      {/* Flagship Mobile Device Frame Stage */}
      <div className="relative flex justify-center pt-1 pb-2">
        {/* Ambient radial glow halo expanding behind the phone on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-6 bottom-2 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-65"
          style={{
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, transparent 72%)',
          }}
        />

        <div
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelect(project);
            }
          }}
          aria-label={`Open mobile app showcase for ${project.title}`}
          className="relative z-10 w-full max-w-[214px] cursor-pointer rounded-[2.15rem] border-[2px] border-[var(--border-strong)] bg-gradient-to-b from-[#1a2232] via-[#0d1422] to-[#080d18] p-[7px] shadow-[0_18px_42px_-20px_rgba(0,0,0,0.65)] transition-all duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:scale-[1.03] group-hover:border-[var(--accent-border)] group-hover:shadow-[0_28px_54px_-18px_var(--accent-glow)]"
        >
          {/* Side hardware buttons hint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-[3px] top-14 h-6 w-[2px] rounded-full bg-[var(--border-strong)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-[3px] top-16 h-9 w-[2px] rounded-full bg-[var(--border-strong)]"
          />

          {/* Inner Screen Container */}
          <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0a101d] p-2">
            {/* Dynamic Island */}
            <div
              className="mx-auto mb-2.5 flex h-3.5 w-14 items-center justify-end rounded-full bg-black/90 px-1.5 ring-1 ring-white/10"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-slate-700/90" />
            </div>

            {/* App Preview Screen */}
            <div className="relative overflow-hidden rounded-xl">
              <BlueprintPreview project={project} aspectClass="aspect-square" />

              {/* Subtle diagonal glass sheen sweep on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[180%]"
              />

              {/* Hover quick-inspect label gliding up */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/75 via-black/35 to-transparent pt-6 pb-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm">
                  <span>Inspect App</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </div>

            {/* Home Indicator */}
            <div
              className="mx-auto mt-2.5 h-1 w-14 rounded-full bg-white/25 transition-colors duration-300 group-hover:bg-[var(--accent-text)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* App Meta & Actions */}
      <div className="relative mt-5 flex flex-1 flex-col">
        <p className="text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
          Flutter Mobile App
          {project.status === 'In Progress' ? ' · In Progress' : ''}
        </p>

        <h3 className="mt-1 font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          {project.title}
        </h3>

        {project.timeline && (
          <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
            <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{project.timeline}</span>
          </p>
        )}

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.description}
        </p>

        <p className="mt-3 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
          {project.technologies.join(' · ')}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="accent-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>

          {hasApk && (
            <a
              href={project.apkUrl}
              download
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download APK</span>
            </a>
          )}

          {hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredFyp = PROJECTS.find((p) => p.id === 'smartlearn-ai');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.category === activeCategory ||
        p.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const webAndAiProjects = useMemo(
    () =>
      filteredProjects.filter(
        (p) => !p.isMobile && !(activeCategory === 'All' && p.id === 'smartlearn-ai')
      ),
    [filteredProjects, activeCategory]
  );

  const mobileProjects = useMemo(
    () => filteredProjects.filter((p) => p.isMobile),
    [filteredProjects]
  );

  const dataAndMlProjects = useMemo(
    () =>
      activeCategory === 'All'
        ? PROJECTS.filter(
            (p) =>
              p.id === 'gtsrb' ||
              p.id === 'titanic-analysis' ||
              p.id === 'usa-housing'
          )
        : [],
    [activeCategory]
  );

  const standardGridProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return PROJECTS.filter(
        (p) =>
          !p.isMobile &&
          p.id !== 'smartlearn-ai' &&
          p.id !== 'gtsrb' &&
          p.id !== 'titanic-analysis' &&
          p.id !== 'usa-housing'
      );
    }
    return webAndAiProjects;
  }, [activeCategory, webAndAiProjects]);

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              Selected Engineering Work
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Web platforms, Flutter mobile applications, AI-powered learning tools,
              and exploratory machine learning &amp; data analytics projects.
            </p>
          </div>

          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Showing {filteredProjects.length} of {PROJECTS.length} projects
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[38px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'text-[var(--accent-on)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 6px 18px -6px var(--accent-glow)',
                    }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* FEATURED FINAL YEAR PROJECT SPOTLIGHT (shown on All view) */}
        {activeCategory === 'All' && featuredFyp && (
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card surface-card-hover group mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
          >
            <div
              className="cursor-pointer lg:col-span-6"
              onClick={() => setSelectedProject(featuredFyp)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(featuredFyp);
                }
              }}
            >
              <BlueprintPreview project={featuredFyp} aspectClass="aspect-[16/10]" />
            </div>

            <div className="lg:col-span-6">
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-text)' }}
              >
                Featured Final Year Project · AI-Powered Education
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {featuredFyp.title}
              </h3>
              {featuredFyp.timeline && (
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{featuredFyp.timeline}</span>
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {featuredFyp.longDescription || featuredFyp.description}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
                {featuredFyp.features.slice(0, 6).map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredFyp)}
                  className="accent-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* WEB / GENERAL PROJECT GRID */}
        {standardGridProjects.length > 0 && (
          <div className="mt-12">
            {activeCategory === 'All' && (
              <div className="mb-6 flex items-baseline justify-between border-b border-[var(--border-subtle)] pb-3">
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Web Development
                </h3>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {standardGridProjects.length} projects
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {standardGridProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* DEDICATED MOBILE APPLICATIONS SHOWCASE */}
        {mobileProjects.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <Smartphone
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-text)' }}
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  Mobile Applications
                </h3>
              </div>
              <span className="text-xs text-[var(--text-muted)]">
                Flutter · Dart · Firebase
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {mobileProjects.map((project, idx) => (
                <MobileAppCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* MACHINE LEARNING & DATA ANALYTICS SHOWCASE (distinct visual band on All view) */}
        {dataAndMlProjects.length > 0 && (
          <div className="mt-16">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Machine Learning &amp; Data Analytics
              </h3>
              <span className="text-xs text-[var(--text-muted)]">
                Python · Exploratory Analysis · Deep Learning
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {dataAndMlProjects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  index={idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* Modal Details View */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
