import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="experience"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[var(--text-muted)]">Career Timeline</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Professional Experience
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Practical experience spanning independent e-commerce management, mobile
            application development, and marketplace marketing.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12">
          {/* Timeline hairline track */}
          <div
            className="pointer-events-none absolute top-2 bottom-2 left-[15px] w-px bg-[var(--border-strong)] sm:left-[21px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-11 sm:pl-14"
              >
                {/* Node marker */}
                <span
                  className="absolute top-6 left-[8px] flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 bg-[var(--bg-canvas)] sm:left-[14px]"
                  style={{ borderColor: 'var(--accent)' }}
                  aria-hidden="true"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                </span>

                <div className="surface-card surface-card-hover rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                        {exp.title}
                      </h3>
                      <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)]">
                        <Briefcase
                          className="h-3.5 w-3.5 shrink-0"
                          style={{ color: 'var(--accent-text)' }}
                          aria-hidden="true"
                        />
                        <span>{exp.organization}</span>
                      </p>
                    </div>

                    <p className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{exp.duration}</span>
                    </p>
                  </div>

                  <p className="mt-4 max-w-[68ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                    {exp.tags.join(' · ')}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
