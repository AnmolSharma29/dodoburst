const NAVY = "#15296b";
const BLUE = "#2563eb";

export function LogoMark({ size = 34, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="dbL">
          <rect x="0" y="0" width="100" height="200" />
        </clipPath>
        <clipPath id="dbR">
          <rect x="100" y="0" width="100" height="200" />
        </clipPath>
        <linearGradient id="dbBars" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#1c3a8a" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      {/* gabled arch frame, split into two colour halves */}
      <path
        d="M35 175 L35 60 L100 22 L165 60 L165 175 L140 175 L140 72 L100 48 L60 72 L60 175 Z"
        fill={NAVY}
        clipPath="url(#dbL)"
      />
      <path
        d="M35 175 L35 60 L100 22 L165 60 L165 175 L140 175 L140 72 L100 48 L60 72 L60 175 Z"
        fill={BLUE}
        clipPath="url(#dbR)"
      />

      {/* ascending bars — growth / "burst" */}
      <g fill="url(#dbBars)">
        <rect x="70" y="135" width="13" height="40" rx="1.5" />
        <rect x="93" y="113" width="13" height="62" rx="1.5" />
        <rect x="116" y="91" width="13" height="84" rx="1.5" />
      </g>
    </svg>
  );
}

export function Wordmark({ light = false, className = "" }) {
  return (
    <span
      className={`select-none leading-none ${className}`}
      style={{ fontWeight: 800, letterSpacing: "-0.04em" }}
    >
      <span style={{ color: light ? "#ffffff" : NAVY }}>dodo</span>
      <span style={{ color: light ? "#60a5fa" : BLUE }}>burst</span>
    </span>
  );
}

export default function Logo({ size = 32, light = false, textClassName = "text-[21px]" }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark size={size} />
      <Wordmark light={light} className={textClassName} />
    </span>
  );
}
