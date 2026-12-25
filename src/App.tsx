import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LocationTechSection } from './components/LocationTechSection';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ProjectsSection } from './components/ProjectsSection';
import { ScrollProgress } from './components/ScrollProgress';
import { ServicesSection } from './components/ServicesSection';
import { useTheme } from './hooks/useTheme';

function MarqueeDivider() {
  const items = [
    'Software Engineering',
    'AI & Automation',
    'Machine Learning',
    'Flutter Mobile Apps',
    'Data Analytics',
    'E-Commerce',
  ];

  const row = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item) => (
        <span key={item} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-xs font-medium tracking-wider text-[var(--text-muted)]">
            {item}
          </span>
          <span
            className="h-1 w-1 rounded-full"
            style={{ backgroundColor: 'var(--accent)' }}
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      className="relative overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]/40 py-3.5"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max">
        {row}
        {row}
        {row}
        {row}
      </div>
    </div>
  );
}

export default function App() {
  const { mode, accent, toggleMode, cycleAccent } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <ScrollProgress />
        <Preloader />

        <Navbar
          mode={mode}
          accent={accent}
          onToggleMode={toggleMode}
          onCycleAccent={cycleAccent}
        />

        <main id="main-content">
          <HeroSection />
          <MarqueeDivider />
          <LocationTechSection mode={mode} accent={accent} />
          <AboutSection />
          <ExperienceSection />
          <ServicesSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
