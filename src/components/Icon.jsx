const paths = {
  sparkle: (
    <>
      <path d="M12 3.5c.6 4.3 2.2 5.9 6.5 6.5-4.3.6-5.9 2.2-6.5 6.5-.6-4.3-2.2-5.9-6.5-6.5 4.3-.6 5.9-2.2 6.5-6.5Z" />
      <path d="M18.5 15.5c.3 1.9 1 2.6 2.9 2.9-1.9.3-2.6 1-2.9 2.9-.3-1.9-1-2.6-2.9-2.9 1.9-.3 2.6-1 2.9-2.9Z" />
    </>
  ),
  code: (
    <>
      <path d="m8.5 7.5-5 4.5 5 4.5" />
      <path d="m15.5 7.5 5 4.5-5 4.5" />
      <path d="m13.5 4.5-3 15" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
      <path d="m3 17.5 9 5 9-5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>
  ),
  server: (
    <>
      <rect x="3.5" y="4" width="17" height="7" rx="1.6" />
      <rect x="3.5" y="13" width="17" height="7" rx="1.6" />
      <path d="M7 7.5h.01M7 16.5h.01" />
      <path d="M11 7.5h5M11 16.5h5" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4.5" width="18" height="12" rx="1.6" />
      <path d="M9 20h6M12 16.5V20" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.5 6.5a4 4 0 1 0 4.2 3.9l-3.2 3.2-4.4 4.4a2.3 2.3 0 0 1-3.2-3.2l4.4-4.4Z" />
      <path d="m6.5 17.5.8.8" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18.5h10.5a3.5 3.5 0 0 0 .4-7 5.5 5.5 0 0 0-10.6-1.3A4.4 4.4 0 0 0 7 18.5Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.4c0 4.3-2.8 7.6-7 9.4-4.2-1.8-7-5.1-7-9.4V6l7-2.8Z" />
      <path d="m9 12 2.1 2.1L15.4 10" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M6 20h12" />
      <path d="M4 7h16M7.5 7 4.5 13h6L7.5 7ZM16.5 7l-3 6h6l-3-6Z" />
    </>
  ),
  arrowRight: <path d="M4 12h15m-5.5-5.5L19 12l-5.5 5.5" />,
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5" />
      <path d="M5 19.5h14" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.8" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2.2" />
      <path d="M7.5 10v7M7.5 7.2v.01M11.5 17v-4a2.4 2.4 0 0 1 4.8 0v4" />
    </>
  ),
  github: (
    <>
      <path d="M9 20c-4 1.2-4-2.1-5.5-2.6M15 21v-3.4c0-1 .1-1.4-.5-2 2.2-.2 4.5-1.1 4.5-5a3.9 3.9 0 0 0-1-2.8 3.6 3.6 0 0 0-.1-2.7s-.9-.3-3 1.1a10 10 0 0 0-5.4 0C6 4.7 5 5 5 5a3.6 3.6 0 0 0-.1 2.7 3.9 3.9 0 0 0-1 2.8c0 3.9 2.3 4.8 4.5 5-.6.6-.6 1.2-.5 2V21" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2Z" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  trophy: (
    <>
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5.5H4.5V7A3.5 3.5 0 0 0 8 10.5M16 5.5h3.5V7A3.5 3.5 0 0 1 16 10.5M12 12.5V17M8.5 20.5h7l-.8-3h-5.4l-.8 3Z" />
    </>
  ),
  bookOpen: (
    <>
      <path d="M12 6.5c-1.8-1.5-4.2-2-7-2v13c2.8 0 5.2.5 7 2 1.8-1.5 4.2-2 7-2v-13c-2.8 0-5.2.5-7 2Z" />
      <path d="M12 6.5v13" />
    </>
  ),
  certificate: (
    <>
      <rect x="4" y="3.5" width="16" height="12" rx="1.6" />
      <path d="M8 7.5h8M8 11h5" />
      <path d="m12 15.5 1.4 4.5h-2.8l1.4-4.5Z" />
    </>
  ),
  star: <path d="M12 3.5c.5 4.7 2.3 6.5 7 7-4.7.5-6.5 2.3-7 7-.5-4.7-2.3-6.5-7-7 4.7-.5 6.5-2.3 7-7Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
      <path d="M9 17.5h6M10 21h4" />
    </>
  ),
  barChart: <path d="M6.5 19v-5M12 19V5M17.5 19v-9" />,
  trendingUp: (
    <>
      <path d="m3.5 16.5 5.5-5.5 4 4 7.5-7.5" />
      <path d="M15.5 7.5h5v5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
};

export default function Icon({ name, size = 20, className = '', strokeWidth = 1.5 }) {
  const content = paths[name];
  if (!content) return null;
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  );
}
