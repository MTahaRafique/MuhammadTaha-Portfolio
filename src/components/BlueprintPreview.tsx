import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Briefcase,
  CloudSun,
  FileText,
  Gamepad2,
  Home,
  QrCode,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  TrafficCone,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface BlueprintPreviewProps {
  project: ProjectItem;
  aspectClass?: string;
}

const MOTIF_ICON: Record<ProjectItem['blueprintMotif'], typeof QrCode> = {
  qr: QrCode,
  weather: CloudSun,
  library: BookOpen,
  games: Gamepad2,
  people: Users,
  smartlearn: Sparkles,
  notes: FileText,
  medicore: Stethoscope,
  career: Briefcase,
  grocery: ShoppingBag,
  titanic: BarChart3,
  traffic: TrafficCone,
  housing: Home,
};

/**
 * Displays the real project image/logo when provided.
 * Uses smart fit/background framing so square logos never get cropped.
 * Falls back gracefully to a project-titled placeholder slot if missing.
 */
export function BlueprintPreview({
  project,
  aspectClass = 'aspect-[16/10]',
}: BlueprintPreviewProps) {
  const [imgError, setImgError] = useState(false);
  const Icon = MOTIF_ICON[project.blueprintMotif];

  const fit = project.previewFit || 'cover';
  const useBlurBackdrop = project.previewBg === 'blur';
  const bgClass =
    project.previewBg === 'light'
      ? 'bg-white'
      : project.previewBg === 'dark'
      ? 'bg-[#0c1322]'
      : 'bg-[var(--bg-surface-elevated)]';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] [contain:paint] ${bgClass} ${aspectClass}`}
    >
      {!imgError && project.thumbnail ? (
        <>
          {useBlurBackdrop && (
            <img
              src={project.thumbnail}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-60 blur-md"
            />
          )}
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`relative h-full w-full transition-transform duration-350 ease-out group-hover:scale-[1.03] ${
              fit === 'contain'
                ? useBlurBackdrop
                  ? 'object-contain'
                  : 'object-contain p-2'
                : 'object-cover'
            }`}
          />
        </>
      ) : null}

      {(imgError || !project.thumbnail) && (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface-elevated)] p-6 text-center">
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, var(--border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--border-subtle) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, var(--accent-soft) 0%, transparent 68%)',
            }}
          />

          <div className="relative flex flex-col items-center gap-3">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--accent-text)',
              }}
            >
              <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
            </div>

            <div className="space-y-1">
              <p className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                {project.title}
              </p>
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Screenshot slot ready
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
