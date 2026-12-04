export default function Sparkle({ className = '', size = 18, style }) {
  return (
    <svg
      className={`sparkle ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 0c.9 8.7 3.3 11.1 12 12-8.7.9-11.1 3.3-12 12-.9-8.7-3.3-11.1-12-12C8.7 11.1 11.1 8.7 12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}
