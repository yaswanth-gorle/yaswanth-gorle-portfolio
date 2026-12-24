import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true,
};

const strokeBase: SVGProps<SVGSVGElement> = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/* ---------- Social Brand Icons ---------- */
export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57v-2c-3.34.72-4.04-1.6-4.04-1.6-.55-1.4-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .3z" />
    </svg>
  );
}

export function LeetCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M13.48 0a1.37 1.37 0 0 0-.97.45L4.9 8.18a4.4 4.4 0 0 0-1.3 3.1c0 1.2.47 2.3 1.28 3.1l4.2 4.2c.8.8 1.9 1.3 3.1 1.3s2.3-.5 3.1-1.3l2.5-2.5a1.37 1.37 0 0 0-1.94-1.94l-2.5 2.5a1.6 1.6 0 0 1-2.2 0l-4.2-4.2a1.6 1.6 0 0 1 0-2.2l7.6-7.7A1.37 1.37 0 0 0 13.48 0zm4.9 8.5a1.37 1.37 0 0 0 0 2.74h4.2a1.37 1.37 0 0 0 0-2.74h-4.2z" />
    </svg>
  );
}

export const SOCIAL_ICONS = {
  LinkedIn: LinkedInIcon,
  GitHub: GitHubIcon,
  LeetCode: LeetCodeIcon,
} as const;

/* ---------- UI Affordance Icons ---------- */
export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function DownloadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

export function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

export function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3z" />
    </svg>
  );
}

export function CodeBranchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M6 8.5v7" />
      <path d="M18 8.5c0 4-4 4.5-12 4.5" />
    </svg>
  );
}

export function GraduationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <path d="M22 10 12 5 2 10l10 5 10-5z" />
      <path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5" />
    </svg>
  );
}

export function AwardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...strokeBase} {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="m8.5 13-1 8 4.5-2.5L16.5 21l-1-8" />
    </svg>
  );
}

/* ---------- Minimal Monochrome Technology Icons ---------- */
export function TechIcon({ iconKey, className }: { iconKey: string; className?: string }) {
  const props: SVGProps<SVGSVGElement> = {
    ...strokeBase,
    width: 17,
    height: 17,
    className,
  };

  switch (iconKey) {
    case "python":
      return (
        <svg {...props}>
          <path d="M12 3c-3 0-3 1.3-3 3v2h6V7c0-1.7-1.2-4-3-4z" />
          <path d="M6 8c-1.7 0-3 1.2-3 4s1.3 4 3 4h2v-3a3 3 0 0 1 3-3h4V8H6z" />
          <path d="M12 21c3 0 3-1.3 3-3v-2H9v1c0 1.7 1.2 4 3 4z" />
          <path d="M18 16c1.7 0 3-1.2 3-4s-1.3-4-3-4h-2v3a3 3 0 0 1-3 3H9v2h9z" />
        </svg>
      );
    case "java":
      return (
        <svg {...props}>
          <path d="M6 12h10v4a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4v-4z" />
          <path d="M16 13h1.5a2 2 0 0 1 0 4H16" />
          <path d="M9 4c0 1.5 1 2 1 3.5" />
          <path d="M13 4c0 1.5 1 2 1 3.5" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 10v5a2 2 0 0 1-2 2H8" />
          <path d="M16.5 11.2c-.4-.7-1-1-1.8-1-1 0-1.7.5-1.7 1.3 0 1.9 3.7 1.1 3.7 3.3 0 1-.8 1.7-2 1.7-1 0-1.8-.4-2.2-1.1" />
        </svg>
      );
    case "flask":
      return (
        <svg {...props}>
          <path d="M9 3h6" />
          <path d="M10 3v6l-5.2 8.8A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.2L14 9V3" />
          <path d="M7.5 15h9" />
        </svg>
      );
    case "sqlalchemy":
    case "database":
    case "mysql":
    case "mongodb":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
          <path d="M4.5 5.5v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V5.5" />
          <path d="M4.5 12v6.5c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V12" />
        </svg>
      );
    case "html":
      return (
        <svg {...props}>
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z" />
          <path d="m8 9 4 1.5L16 9" />
          <path d="m8.5 13 3.5 1.5 3.5-1.5" />
        </svg>
      );
    case "css":
    case "bootstrap":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 8h8" />
          <path d="M8 12h6" />
          <path d="M8 16h8" />
        </svg>
      );
    case "responsive":
      return (
        <svg {...props}>
          <rect x="2" y="4" width="14" height="11" rx="2" />
          <path d="M6 19h6" />
          <rect x="16" y="9" width="6" height="11" rx="1.5" />
        </svg>
      );
    case "git":
      return (
        <svg {...props}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="12" r="2.5" />
          <path d="M6 8.5v7" />
          <path d="M8.5 6H12a3 3 0 0 1 3 3v.5" />
        </svg>
      );
    case "github":
      return <GitHubIcon width={16} height={16} className={className} />;
    case "vscode":
      return (
        <svg {...props}>
          <path d="m16 3 5 2.5v13L16 21 3 12l13-9z" />
          <path d="M16 3v18" />
        </svg>
      );
    case "aws":
      return (
        <svg {...props}>
          <path d="M6.5 17h11a3.5 3.5 0 0 0 .5-6.95A5.5 5.5 0 0 0 7.3 9.2 4 4 0 0 0 6.5 17z" />
        </svg>
      );
    case "api":
      return (
        <svg {...props}>
          <path d="m8 7-5 5 5 5" />
          <path d="m16 7 5 5-5 5" />
          <path d="m14 5-4 14" />
        </svg>
      );
    case "oop":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="8.5" y="14" width="7" height="7" rx="1.5" />
          <path d="M6.5 10v2.5h11V10" />
          <path d="M12 12.5V14" />
        </svg>
      );
    case "dsa":
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="2.2" />
          <circle cx="6" cy="14" r="2.2" />
          <circle cx="18" cy="14" r="2.2" />
          <circle cx="12" cy="20" r="1.8" />
          <path d="m10.5 6.8-3.2 5.2" />
          <path d="m13.5 6.8 3.2 5.2" />
          <path d="m7.6 15.6 2.8 3" />
          <path d="m16.4 15.6-2.8 3" />
        </svg>
      );
    case "sdlc":
      return (
        <svg {...props}>
          <path d="M21 12a9 9 0 1 1-3-6.7" />
          <path d="M21 4v5h-5" />
        </svg>
      );
    case "debugging":
      return (
        <svg {...props}>
          <rect x="8" y="6" width="8" height="12" rx="4" />
          <path d="M4 10h4M16 10h4M4 15h4M16 15h4" />
          <path d="m9 4 1.5 2M15 4l-1.5 2" />
        </svg>
      );
    case "testing":
      return (
        <svg {...props}>
          <path d="M12 3 4 6.5v5.5c0 4.5 3.3 8 8 9 4.7-1 8-4.5 8-9V6.5L12 3z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 12h6" />
        </svg>
      );
  }
}
