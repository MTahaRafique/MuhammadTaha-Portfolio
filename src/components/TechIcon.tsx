import {
  siAndroidstudio,
  siClaude,
  siCplusplus,
  siCss,
  siCursor,
  siDart,
  siDeepseek,
  siDotnet,
  siFastapi,
  siFigma,
  siFirebase,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siGooglecolab,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMysql,
  siPostgresql,
  siPython,
  siRender,
  siSupabase,
  siThreedotjs,
  siVercel,
  type SimpleIcon,
} from 'simple-icons';

interface TechIconProps {
  id: string;
  className?: string;
}

const SIMPLE_ICON_MAP: Record<
  string,
  { icon: SimpleIcon; monochrome?: boolean }
> = {
  python: { icon: siPython },
  javascript: { icon: siJavascript },
  cpp: { icon: siCplusplus },
  dart: { icon: siDart },
  html: { icon: siHtml5 },
  css: { icon: siCss },
  aspnet: { icon: siDotnet },
  threejs: { icon: siThreedotjs, monochrome: true },
  flask: { icon: siFlask, monochrome: true },
  fastapi: { icon: siFastapi },
  mysql: { icon: siMysql },
  postgresql: { icon: siPostgresql },
  firebase: { icon: siFirebase },
  supabase: { icon: siSupabase },
  flutter: { icon: siFlutter },
  gemini: { icon: siGooglegemini },
  deepseek: { icon: siDeepseek },
  claude: { icon: siClaude },
  cursor: { icon: siCursor, monochrome: true },
  'android-studio': { icon: siAndroidstudio },
  git: { icon: siGit },
  github: { icon: siGithub, monochrome: true },
  'google-colab': { icon: siGooglecolab },
  figma: { icon: siFigma },
  vercel: { icon: siVercel, monochrome: true },
  render: { icon: siRender, monochrome: true },
};

/**
 * Renders genuine official brand icons with real brand colors.
 * Monochrome marks automatically adapt to dark/light mode for crisp readability.
 */
export function TechIcon({ id, className = 'h-6 w-6' }: TechIconProps) {
  const entry = SIMPLE_ICON_MAP[id];

  if (entry) {
    const { icon, monochrome } = entry;
    return (
      <svg
        viewBox="0 0 24 24"
        className={`${className} ${monochrome ? 'text-[#0f172a] dark:text-[#f8fafc]' : ''}`}
        fill={monochrome ? 'currentColor' : `#${icon.hex}`}
        role="img"
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  // Authentic official brand SVGs for technologies not in simple-icons
  switch (id) {
    case 'openai':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} text-[#0f172a] dark:text-[#f8fafc]`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.583 2.133a1.25 1.25 0 0 0-.898.268L7.96 10.32 3.85 7.218a.83.83 0 0 0-1.064.05L1.31 8.613a.833.833 0 0 0 0 1.233L4.918 12l-3.608 2.154a.833.833 0 0 0 0 1.233l1.476 1.345a.83.83 0 0 0 1.064.05l4.11-3.102 8.725 7.919a1.25 1.25 0 0 0 1.454.17l3.524-1.694a1.25 1.25 0 0 0 .707-1.126V5.051a1.25 1.25 0 0 0-.707-1.126l-3.524-1.694a1.25 1.25 0 0 0-.556-.098Z"
            fill="#007ACC"
          />
          <path
            d="M17.583 2.133a1.25 1.25 0 0 1 .556.098l3.524 1.694a1.25 1.25 0 0 1 .707 1.126v13.898a1.25 1.25 0 0 1-.707 1.126l-3.524 1.694a1.25 1.25 0 0 1-1.454-.17V2.401a1.25 1.25 0 0 1 .898-.268Z"
            fill="#1F9CF0"
          />
          <path
            d="M16.685 16.597 10.74 12l5.945-4.597v9.194Z"
            fill="#0065A9"
          />
        </svg>
      );

    case 'visual-studio':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.2 2.2 8.3 10.3 3.7 6.8 1.5 8.1v7.8l2.2 1.3 4.6-3.5 8.9 8.1 5.3-2.4V4.6L17.2 2.2Z"
            fill="#8661C5"
          />
          <path d="M17.2 2.2v19.6l5.3-2.4V4.6l-5.3-2.4Z" fill="#5C2D91" />
          <path d="M17.2 7.7 11.4 12l5.8 4.3V7.7Z" fill="#C29DF1" />
        </svg>
      );

    case 'canva':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="canva-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="55%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#canva-grad)" />
          <path
            d="M15.6 14.5c-.65 1.15-2.05 2.05-3.65 2.05-2.3 0-3.75-1.65-3.75-4.1 0-2.95 2-5.15 4.5-5.15 1.5 0 2.55.75 2.55 1.85 0 .8-.55 1.35-1.25 1.35-.65 0-1.05-.4-1.05-.95 0-.35.2-.65.4-.85-.2-.15-.45-.2-.75-.2-1.45 0-2.55 1.55-2.55 3.65 0 1.75.95 2.85 2.35 2.85 1.15 0 2.15-.65 2.7-1.45l.5.95Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'photoroom':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#4C2EFF" />
          <path
            d="M8.5 17.5V7h4.3c2.3 0 3.7 1.25 3.7 3.35 0 2.1-1.4 3.4-3.7 3.4H11v3.75H8.5Zm2.5-5.85h1.65c1.02 0 1.6-.48 1.6-1.3s-.58-1.27-1.6-1.27H11v2.57Z"
            fill="#FFFFFF"
          />
          <circle cx="17.2" cy="17.2" r="1.4" fill="#FFD166" />
        </svg>
      );

    case 'google-antigravity':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ag-grad" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="45%" stopColor="#34A853" />
              <stop offset="75%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#EA4335" />
            </linearGradient>
          </defs>
          <path
            d="M4.5 19.5c2.2-6.8 5-15 7.5-15s5.3 8.2 7.5 15c-1.8-1.1-3.2-2.7-4.4-5.1L12 8.2l-3.1 6.2c-1.2 2.4-2.6 4-4.4 5.1Z"
            fill="url(#ag-grad)"
          />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          className={className}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M9 12h6M12 9v6" strokeLinecap="round" />
        </svg>
      );
  }
}
