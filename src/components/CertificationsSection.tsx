import { type PointerEvent, type WheelEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  RotateCcw,
  ShieldAlert,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  CERTIFICATE_GROUPS,
  CERTIFICATES,
  type CertificateGroup,
  type CertificateItem,
} from '../data/certificates';

function CertificateImageFrame({
  certificate,
  aspectClass = 'aspect-[4/3]',
  prominent = false,
}: {
  certificate: CertificateItem;
  aspectClass?: string;
  prominent?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white dark:bg-[#111620] ${aspectClass}`}
    >
      {!imgError && (
        <img
          src={certificate.imagePath}
          alt={`Original certificate: ${certificate.title} issued by ${certificate.organization}`}
          loading={prominent ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-contain p-1 transition-transform duration-350 ease-out group-hover:scale-[1.02]"
        />
      )}

      {imgError && (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[var(--bg-surface-elevated)] p-6 text-center">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 42%, var(--accent-soft) 0%, transparent 72%)',
            }}
          />
          <div
            className="relative flex h-12 w-12 items-center justify-center rounded-xl border"
            style={{
              borderColor: 'var(--accent-border)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-text)',
            }}
          >
            <Award className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="relative mt-3 font-display text-sm font-semibold text-[var(--text-primary)]">
            {certificate.organization}
          </p>
          <p className="relative mt-1 max-w-[260px] text-xs text-[var(--text-secondary)]">
            Original scanned image slot ready
          </p>
          <p className="relative mt-1.5 font-mono text-[10px] text-[var(--text-muted)] break-all">
            {certificate.assetLabel}
          </p>
        </div>
      )}
    </div>
  );
}

function VerifyUrlBar({ certificate }: { certificate: CertificateItem }) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  if (!certificate.verifyUrl && !certificate.credentialId) return null;

  const copyText = async (value: string, type: 'id' | 'url') => {
    try {
      await navigator.clipboard.writeText(value);
      if (type === 'id') {
        setCopiedId(true);
        window.setTimeout(() => setCopiedId(false), 1800);
      } else {
        setCopiedUrl(true);
        window.setTimeout(() => setCopiedUrl(false), 1800);
      }
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1 space-y-1">
          {certificate.credentialId && (
            <p className="text-xs text-[var(--text-secondary)]">
              Credential ID:{' '}
              <span className="font-mono font-semibold text-[var(--text-primary)]">
                {certificate.credentialId}
              </span>
            </p>
          )}
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate font-mono text-xs font-medium underline decoration-[var(--accent-border)] underline-offset-4 transition-colors hover:decoration-[var(--accent)]"
              style={{ color: 'var(--accent-text)' }}
              title={certificate.verifyUrl}
            >
              {certificate.verifyUrl}
            </a>
          )}
        </div>

        <div className="flex flex-wrap shrink-0 items-center gap-2">
          {certificate.credentialId && (
            <button
              type="button"
              onClick={() => copyText(certificate.credentialId!, 'id')}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] cursor-pointer whitespace-nowrap"
            >
              {copiedId ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  <span>ID Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy ID</span>
                </>
              )}
            </button>
          )}

          {certificate.verifyUrl && (
            <button
              type="button"
              onClick={() => copyText(certificate.verifyUrl!, 'url')}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] cursor-pointer whitespace-nowrap"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  <span>URL Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy URL</span>
                </>
              )}
            </button>
          )}

          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-btn inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Link</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ZoomableCertificateViewer({ certificate }: { certificate: CertificateItem }) {
  const [imgError, setImgError] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setImgError(false);
  }, [certificate.id]);

  const zoomIn = () => setZoom((z) => Math.min(3.5, Number((z + 0.35).toFixed(2))));
  const zoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.35).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };
  const resetZoom = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (imgError) return;
    e.preventDefault();
    if (e.deltaY < 0) zoomIn();
    else zoomOut();
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1 || imgError) return;
    setDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging || zoom <= 1) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div className="space-y-3">
      {/* Zoom Control Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] px-3 py-2">
        <span className="font-mono text-xs tabular-nums text-[var(--text-secondary)]">
          Zoom: {Math.round(zoom * 100)}%
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= 1 || imgError}
            aria-label="Zoom out certificate"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] disabled:opacity-40 cursor-pointer"
          >
            <ZoomOut className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= 3.5 || imgError}
            aria-label="Zoom in certificate"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] disabled:opacity-40 cursor-pointer"
          >
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={resetZoom}
            disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
            aria-label="Reset certificate zoom"
            className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] disabled:opacity-40 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* High-Resolution Certificate Viewport */}
      <div
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex min-h-[280px] max-h-[60vh] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white p-2 select-none dark:bg-[#0a0d12] sm:min-h-[420px] ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
      >
        {!imgError ? (
          <img
            src={certificate.imagePath}
            alt={`Original high-resolution certificate: ${certificate.title}`}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setImgError(true)}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              transition: dragging
                ? 'none'
                : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="max-h-[58vh] w-auto max-w-full object-contain"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl border"
              style={{
                borderColor: 'var(--accent-border)',
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent-text)',
              }}
            >
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-base font-semibold text-[var(--text-primary)]">
              Original Certificate Image Pending
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--text-secondary)]">
              Place your scanned original certificate image at{' '}
              <code className="font-mono text-[var(--text-primary)]">
                {certificate.assetLabel}
              </code>
              .
            </p>
          </div>
        )}
      </div>
      {!imgError && zoom > 1 && (
        <p className="text-center text-[11px] text-[var(--text-muted)]">
          Drag to pan across the certificate · Scroll to adjust zoom
        </p>
      )}
    </div>
  );
}

function CertificateCard({
  cert,
  index,
  prefersReducedMotion,
  onSelect,
  className = '',
}: {
  cert: CertificateItem;
  index: number;
  prefersReducedMotion: boolean;
  onSelect: (cert: CertificateItem) => void;
  className?: string;
}) {
  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-5 hover:-translate-y-0.5 ${className}`}
    >
      <div
        onClick={() => onSelect(cert)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(cert);
          }
        }}
        className="cursor-pointer"
        aria-label={`Open high-resolution view for ${cert.title}`}
      >
        <CertificateImageFrame certificate={cert} />
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <p className="text-xs font-medium text-[var(--text-muted)]">
          {cert.organization}
          {cert.grade ? ` · ${cert.grade}` : ''}
        </p>

        <h3 className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-[var(--text-primary)]">
          {cert.title}
        </h3>

        <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
          {cert.completionInfo}
        </p>

        {cert.credentialId && (
          <p className="mt-2 font-mono text-[11px] text-[var(--text-muted)]">
            ID: <span className="text-[var(--text-primary)]">{cert.credentialId}</span>
          </p>
        )}

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
          {cert.topics.slice(0, 4).join(' · ')}
          {cert.topics.length > 4 ? ` · +${cert.topics.length - 4} more` : ''}
        </p>

        {/* Actions: View Original Certificate + Verify ID link */}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <button
            type="button"
            onClick={() => onSelect(cert)}
            className="accent-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Original Certificate</span>
          </button>

          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ghost-btn inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap"
              title={cert.verifyUrl}
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Verify ID</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function CourseraSlider({
  certificates,
  prefersReducedMotion,
  isModalOpen,
  onSelect,
}: {
  certificates: CertificateItem[];
  prefersReducedMotion: boolean;
  isModalOpen: boolean;
  onSelect: (cert: CertificateItem) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [certificates.length]);

  const getStepWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 360;
    const firstCard = track.querySelector<HTMLElement>('[data-slide-card]');
    return firstCard ? firstCard.offsetWidth + 24 : 360;
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || certificates.length === 0) return;
      const wrapped = ((index % certificates.length) + certificates.length) % certificates.length;
      const targetLeft =
        wrapped === 0
          ? 0
          : Math.min(wrapped * getStepWidth(), Math.max(0, track.scrollWidth - track.clientWidth));
      track.scrollTo({
        left: targetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(wrapped);
    },
    [certificates.length, getStepWidth, prefersReducedMotion]
  );

  const handleSlideBy = useCallback(
    (dir: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      if (dir === 1 && track.scrollLeft >= maxScroll - 8) {
        scrollToIndex(0);
        return;
      }
      if (dir === -1 && track.scrollLeft <= 8) {
        scrollToIndex(certificates.length - 1);
        return;
      }
      scrollToIndex(activeIndex + dir);
    },
    [activeIndex, certificates.length, scrollToIndex]
  );

  // Track active dot based on manual scroll/swipe
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const step = getStepWidth();
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (maxScroll > 0 && track.scrollLeft >= maxScroll - 10) {
          setActiveIndex(certificates.length - 1);
        } else {
          const idx = Math.round(track.scrollLeft / step);
          setActiveIndex(Math.min(Math.max(0, idx), certificates.length - 1));
        }
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [certificates.length, getStepWidth]);

  // Pause auto-slide when offscreen
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.15 }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  // Gentle left-to-right auto-slide when visible and not interacted with
  useEffect(() => {
    if (
      prefersReducedMotion ||
      isPaused ||
      isModalOpen ||
      !inView ||
      certificates.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      handleSlideBy(1);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, isModalOpen, inView, certificates.length, handleSlideBy]);

  return (
    <div
      className="mt-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Header row with Left / Right slider controls */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
            Google / Coursera
          </p>
          <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
            Coursera Professional Certificates
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {certificates.length}{' '}
            {certificates.length === 1 ? 'certificate' : 'certificates'} · Slide left to right
          </p>
        </div>

        {certificates.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleSlideBy(-1)}
              aria-label="Slide Coursera certificates left"
              className="ghost-btn flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-transform duration-200 hover:-translate-x-0.5"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleSlideBy(1)}
              aria-label="Slide Coursera certificates right"
              className="accent-btn flex h-10 w-10 items-center justify-center rounded-full cursor-pointer transition-transform duration-200 hover:translate-x-0.5"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Single-line Horizontal Slider Track */}
      <div className="relative">
        <div
          ref={trackRef}
          className="no-scrollbar flex flex-nowrap gap-6 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          role="region"
          aria-label="Coursera certificates carousel"
        >
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              data-slide-card
              className="w-[86%] shrink-0 snap-start sm:w-[47%] lg:w-[calc((100%-3rem)/3)]"
            >
              <CertificateCard
                cert={cert}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
                onSelect={onSelect}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Compact interactive progress dots */}
      {certificates.length > 1 && (
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-label="Coursera carousel progress"
        >
          {certificates.map((cert, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cert.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to ${cert.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-7'
                    : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                }`}
                style={isActive ? { backgroundColor: 'var(--accent)' } : undefined}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CertificationsSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [activeGroup, setActiveGroup] = useState<CertificateGroup>('All');

  const filteredCerts =
    activeGroup === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.group === activeGroup);

  const navttcCert =
    activeGroup === 'All' || activeGroup === 'Training & Academic'
      ? filteredCerts.find((c) => c.id === 'navttc-ai')
      : undefined;

  const internshipAndEcomCerts = filteredCerts.filter(
    (c) => c.group === 'Internship & E-Commerce'
  );

  const courseraCerts = filteredCerts.filter(
    (c) => c.organization.toLowerCase().includes('coursera')
  );

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      className="relative border-t border-[var(--border-subtle)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--text-muted)]">
              Original Credentials &amp; Training
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Certifications &amp; Achievements
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Original scanned certificates displayed alongside their printed
              credential IDs and official verification URLs where provided.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            Showing {filteredCerts.length} of {CERTIFICATES.length} certificates
          </p>
        </div>

        {/* Certificate Group Filter Tabs */}
        <div
          className="mt-8 inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
          role="tablist"
          aria-label="Filter certificates by category"
        >
          {CERTIFICATE_GROUPS.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveGroup(group)}
                className={`relative min-h-[38px] rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-180 cursor-pointer sm:text-sm ${
                  isActive
                    ? 'text-[var(--accent-on)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    transition={{ type: 'spring', stiffness: 430, damping: 34 }}
                    className="absolute inset-0 rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent)',
                      boxShadow: '0 6px 18px -6px var(--accent-glow)',
                    }}
                  />
                )}
                <span className="relative z-10">{group}</span>
              </button>
            );
          })}
        </div>

        {/* PROMINENTLY FEATURED: Government of Pakistan — NAVTTC Certificate */}
        {navttcCert && (
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card surface-card-hover group mt-10 grid grid-cols-1 items-center gap-8 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
          >
            <div
              onClick={() => setSelectedCert(navttcCert)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedCert(navttcCert);
                }
              }}
              className="cursor-pointer lg:col-span-6"
              aria-label={`Open high-resolution view for ${navttcCert.title}`}
            >
              <CertificateImageFrame
                certificate={navttcCert}
                aspectClass="aspect-[4/3]"
                prominent
              />
            </div>

            <div className="lg:col-span-6">
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--accent-text)' }}
              >
                {navttcCert.organization} · Grade {navttcCert.grade}
              </p>

              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {navttcCert.title}
              </h3>

              {navttcCert.program && (
                <p className="mt-2 text-sm font-medium text-[var(--text-secondary)]">
                  {navttcCert.program}
                </p>
              )}

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
                <div>
                  <dt className="text-[var(--text-muted)]">Institute</dt>
                  <dd className="font-medium text-[var(--text-primary)]">
                    {navttcCert.institute}, {navttcCert.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Training Mode</dt>
                  <dd className="font-medium text-[var(--text-primary)]">
                    {navttcCert.trainingMode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Duration</dt>
                  <dd className="font-mono tabular-nums text-[var(--text-primary)]">
                    {navttcCert.duration}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--text-muted)]">Issue Date</dt>
                  <dd className="font-mono tabular-nums text-[var(--text-primary)]">
                    {navttcCert.issueDate}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {navttcCert.topics.join(' · ')}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(navttcCert)}
                  className="accent-btn inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap cursor-pointer"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>View Original Certificate</span>
                </button>
              </div>
            </div>
          </motion.article>
        )}

        {/* 2. RIGHT BELOW NAVTTC: Internship & E-Commerce Certificates (Clean 2-col grid) */}
        {internshipAndEcomCerts.length > 0 && (
          <div className="mt-12">
            <div className="mb-5">
              <p className="text-xs font-semibold" style={{ color: 'var(--accent-text)' }}>
                Hands-On Experience
              </p>
              <h3 className="mt-0.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                Internship &amp; E-Commerce Certificates
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {internshipAndEcomCerts.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  cert={cert}
                  index={index}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelect={setSelectedCert}
                />
              ))}
            </div>
          </div>
        )}

        {/* 3. BELOW INTERNSHIP & E-COMMERCE: Coursera Certificates Single-Line Left-to-Right Slider */}
        {courseraCerts.length > 0 && (
          <CourseraSlider
            certificates={courseraCerts}
            prefersReducedMotion={prefersReducedMotion}
            isModalOpen={Boolean(selectedCert)}
            onSelect={setSelectedCert}
          />
        )}

        {/* High-Resolution Certificate Modal: TOP = ID & URL, MIDDLE = Image, BOTTOM = Details */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              key="cert-modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
            >
              <motion.div
                key="cert-modal-panel"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-2xl sm:p-7"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      {selectedCert.organization}
                      {selectedCert.grade ? ` · ${selectedCert.grade}` : ''}
                    </p>
                    <h3
                      id="cert-modal-title"
                      className="mt-1 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                    >
                      {selectedCert.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* TOP: Credential ID & Verification URL */}
                {(selectedCert.verifyUrl || selectedCert.credentialId) && (
                  <div className="mt-5">
                    <VerifyUrlBar certificate={selectedCert} />
                  </div>
                )}

                {/* MIDDLE: High-Resolution Zoomable Original Image */}
                <div className="mt-5">
                  <ZoomableCertificateViewer certificate={selectedCert} />
                </div>

                {selectedCert.privacyNote && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    />
                    <span>{selectedCert.privacyNote}</span>
                  </div>
                )}

                {/* BOTTOM: Details */}
                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[var(--border-subtle)] pt-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[var(--text-muted)]">
                      Issuing Organization
                    </dt>
                    <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {selectedCert.organization}
                    </dd>
                  </div>
                  {selectedCert.issueDate && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Issue Date</dt>
                      <dd className="mt-0.5 font-mono text-xs tabular-nums text-[var(--text-primary)]">
                        {selectedCert.issueDate}
                      </dd>
                    </div>
                  )}
                  {selectedCert.credentialId && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">
                        Credential ID
                      </dt>
                      <dd className="mt-0.5 font-mono text-xs text-[var(--text-primary)]">
                        {selectedCert.credentialId}
                      </dd>
                    </div>
                  )}
                  {selectedCert.program && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Program</dt>
                      <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                        {selectedCert.program}
                      </dd>
                    </div>
                  )}
                  {selectedCert.institute && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">
                        Training Institute
                      </dt>
                      <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                        {selectedCert.institute}
                        {selectedCert.location ? `, ${selectedCert.location}` : ''}
                      </dd>
                    </div>
                  )}
                  {!selectedCert.institute && selectedCert.location && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Location</dt>
                      <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                        {selectedCert.location}
                      </dd>
                    </div>
                  )}
                  {selectedCert.duration && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Duration</dt>
                      <dd className="mt-0.5 font-mono text-xs tabular-nums text-[var(--text-primary)]">
                        {selectedCert.duration}
                      </dd>
                    </div>
                  )}
                  {selectedCert.grade && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Grade</dt>
                      <dd
                        className="mt-0.5 font-semibold"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {selectedCert.grade}
                      </dd>
                    </div>
                  )}
                  {selectedCert.trainingMode && (
                    <div>
                      <dt className="text-xs text-[var(--text-muted)]">Mode</dt>
                      <dd className="mt-0.5 font-medium text-[var(--text-primary)]">
                        {selectedCert.trainingMode}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Topics Covered */}
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <h4 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Topics Covered
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                    {selectedCert.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
