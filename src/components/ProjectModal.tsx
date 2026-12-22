import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Download,
  ExternalLink,
  Github,
  PlayCircle,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import { BlueprintPreview } from './BlueprintPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const hasLive = Boolean(project?.liveUrl?.trim());
  const hasGithub = Boolean(project?.githubUrl?.trim());
  const hasApk = Boolean(project?.apkUrl?.trim());
  const hasVideo = Boolean(project?.videoUrl?.trim());

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  {project.category}
                  {project.status ? ` · ${project.status}` : ''}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>
                )}
                {project.timeline && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.timeline}</span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Preview / Gallery */}
            <div className="mt-6">
              {project.isMobile ? (
                <div className="mx-auto max-w-[260px] rounded-[2rem] border-4 border-[var(--border-strong)] bg-[#0c1322] p-3 shadow-lg">
                  <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
                  <BlueprintPreview
                    project={{
                      ...project,
                      thumbnail:
                        project.screenshots[activeShotIndex] || project.thumbnail,
                    }}
                    aspectClass="aspect-square"
                  />
                  <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-white/15" />
                </div>
              ) : (
                <BlueprintPreview
                  project={{
                    ...project,
                    thumbnail:
                      project.screenshots[activeShotIndex] || project.thumbnail,
                  }}
                  aspectClass="aspect-[16/10]"
                />
              )}

              {project.screenshots.length > 1 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.screenshots.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveShotIndex(idx)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        activeShotIndex === idx
                          ? 'accent-btn'
                          : 'bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
                      }`}
                    >
                      View {idx + 1}
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
                Asset slot: {project.assetFolderLabel}
              </p>
            </div>

            {/* Action Buttons (only shown when real URLs exist) */}
            {(hasLive || hasGithub || hasApk || hasVideo) && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {hasLive && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                )}
                {hasGithub && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ghost-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
                {hasApk && (
                  <a
                    href={project.apkUrl}
                    download
                    className="accent-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download APK</span>
                  </a>
                )}
                {hasVideo && (
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ghost-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Demo Video</span>
                  </a>
                )}
              </div>
            )}

            {/* Description */}
            <div className="mt-6 space-y-2 border-t border-[var(--border-subtle)] pt-6">
              <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Overview
              </h4>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Technologies */}
            <div className="mt-5">
              <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Technologies
              </h4>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            {/* Supported QR Types (QR Code Generator) */}
            {project.qrTypes && project.qrTypes.length > 0 && (
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Supported QR Code Types ({project.qrTypes.length})
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {project.qrTypes.map((qr) => (
                    <div
                      key={qr}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {qr}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Role Breakdowns */}
            {project.roleBreakdowns && project.roleBreakdowns.length > 0 && (
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  Role Interfaces
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {project.roleBreakdowns.map((rb) => (
                    <div
                      key={rb.role}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-4"
                    >
                      <p
                        className="font-display text-sm font-semibold"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {rb.role}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                        {rb.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full"
                              style={{ backgroundColor: 'var(--accent)' }}
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
              <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                Key Features &amp; Scope
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Notes */}
            {project.notes && (
              <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.notes}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
