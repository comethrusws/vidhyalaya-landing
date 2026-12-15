import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function Arrow({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} className={`arrow ${p.className ?? ""}`}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ size = 14, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={2.2}>
      <path d="M4 12.5 9 17.5 20 6.5" />
    </svg>
  );
}

export function Phone({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M6.5 3.5h-2A1.5 1.5 0 0 0 3 5.2C3 13 11 21 18.8 21a1.5 1.5 0 0 0 1.7-1.5v-2a1.2 1.2 0 0 0-1-1.2l-3-.6a1.2 1.2 0 0 0-1.2.5l-1 1.3a13.5 13.5 0 0 1-5.8-5.8l1.3-1a1.2 1.2 0 0 0 .5-1.2l-.6-3a1.2 1.2 0 0 0-1.2-1Z" />
    </svg>
  );
}

export function Mail({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3.5 7 7.2 5.1a2.2 2.2 0 0 0 2.6 0L20.5 7" />
    </svg>
  );
}

export function Pin({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function Clock({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  );
}

export function User({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function Wallet({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <rect x="2.5" y="6" width="19" height="13" rx="3" />
      <path d="M2.5 10h19M16 14.5h1.5" />
    </svg>
  );
}

export function Chart({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12.5 16V8M17 16v-6" />
    </svg>
  );
}

export function People({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 19.5a6.5 6.5 0 0 1 12.4 0" />
      <path d="M16.5 5.4a3.2 3.2 0 0 1 0 6.2M17.5 14.4a6 6 0 0 1 3.7 5" />
    </svg>
  );
}

export function Chat({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M20.5 12.4c0 4-3.8 7.2-8.5 7.2a10 10 0 0 1-2.8-.4L4 21l1.4-3.6A6.8 6.8 0 0 1 3.5 12.4C3.5 8.4 7.3 5.2 12 5.2s8.5 3.2 8.5 7.2Z" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth={2.4} />
    </svg>
  );
}

export function BookIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M12 6.8C10 5.1 7.3 4.4 4 4.6v13c3.3-.2 6 .5 8 2.2 2-1.7 4.7-2.4 8-2.2v-13c-3.3-.2-6 .5-8 2.2Z" />
      <path d="M12 6.8v13" />
    </svg>
  );
}

export function Bus({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <rect x="3.5" y="4" width="17" height="13" rx="2.5" />
      <path d="M3.5 11h17M7 17v2M17 17v2" />
      <circle cx="7.5" cy="14" r=".9" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="14" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Shield({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M12 3 4.5 6v6c0 4.4 3.2 7.7 7.5 9 4.3-1.3 7.5-4.6 7.5-9V6L12 3Z" />
      <path d="m8.8 12 2.3 2.3 4.2-4.4" />
    </svg>
  );
}

export function BoxIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M21 8.2 12 3.5 3 8.2v7.6l9 4.7 9-4.7V8.2Z" />
      <path d="M3 8.2l9 4.6 9-4.6" />
      <path d="M12 12.8V20.5" />
    </svg>
  );
}

export function BedIcon({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M3 7v11" />
      <path d="M21 18v-5.5a2.5 2.5 0 0 0-2.5-2.5H10V18" />
      <path d="M3 13h18" />
      <circle cx="6.5" cy="10" r="1.8" />
    </svg>
  );
}

export function Lock({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <rect x="4.5" y="10" width="15" height="10.5" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
      <circle cx="12" cy="15.2" r="1.1" />
    </svg>
  );
}

export function Spark({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9L5.2 10.3l4.9-1.9L12 3.5Z" />
      <path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
    </svg>
  );
}

export function Bell({ size = 16, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })}>
      <path d="M6 9a6 6 0 1 1 12 0c0 4 1.4 5.4 1.4 5.4H4.6S6 13 6 9Z" />
      <path d="M10.2 18a2 2 0 0 0 3.6 0" />
    </svg>
  );
}

export function Menu({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={1.8}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close({ size = 20, ...p }: IconProps) {
  return (
    <svg {...base({ size, ...p })} strokeWidth={1.8}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function WhatsApp({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.53 3.75 1.46 5.3L2 22l4.98-1.6a9.83 9.83 0 0 0 5.06 1.4h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm0 17.96c-1.6 0-3.1-.44-4.4-1.2l-.32-.2-3.24 1.04 1.05-3.16-.2-.33a8.13 8.13 0 0 1-1.25-4.3c0-4.5 3.66-8.16 8.17-8.16 2.18 0 4.23.85 5.77 2.4a8.1 8.1 0 0 1 2.39 5.77c0 4.5-3.66 8.16-8.16 8.16Zm4.48-6.1c-.24-.13-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06a6.65 6.65 0 0 1-1.96-1.21 7.4 7.4 0 0 1-1.36-1.69c-.14-.24-.02-.37.1-.49.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.57.25 1.02.4 1.37.5.58.19 1.1.16 1.52.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.29Z" />
    </svg>
  );
}

export function Facebook({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.24-1.46 1.5-1.46h1.6V4.36c-.28-.04-1.23-.12-2.33-.12-2.3 0-3.88 1.4-3.88 3.98v2.2H7.7v3h2.3V21h3.5Z" />
    </svg>
  );
}

export function Instagram({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.42.55.21.95.47 1.37.88.42.42.68.82.9 1.38.17.42.37 1.06.42 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.42 2.23-.22.55-.48.95-.9 1.37-.42.42-.82.68-1.37.9-.42.17-1.06.37-2.23.42-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.42a3.8 3.8 0 0 1-1.37-.9 3.8 3.8 0 0 1-.9-1.37c-.17-.42-.37-1.06-.42-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.42-2.23.22-.55.48-.95.9-1.37.42-.42.82-.68 1.37-.9.42-.17 1.06-.37 2.23-.42C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.14 0-3.5.01-4.73.07-1.14.05-1.76.24-2.17.4-.54.21-.93.47-1.34.88-.41.41-.67.8-.88 1.34-.16.41-.35 1.03-.4 2.17C2.42 8.5 2.41 8.86 2.41 12s.01 3.5.07 4.73c.05 1.14.24 1.76.4 2.17.21.54.47.94.88 1.34.41.41.8.67 1.34.88.41.16 1.03.35 2.17.4 1.23.06 1.59.07 4.73.07s3.5-.01 4.73-.07c1.14-.05 1.76-.24 2.17-.4.54-.21.94-.47 1.34-.88.41-.41.67-.8.88-1.34.16-.41.35-1.03.4-2.17.06-1.23.07-1.59.07-4.73s-.01-3.5-.07-4.73c-.05-1.14-.24-1.76-.4-2.17a3.7 3.7 0 0 0-.88-1.34 3.7 3.7 0 0 0-1.34-.88c-.41-.16-1.03-.35-2.17-.4C15.5 4.01 15.14 4 12 4Zm0 3.06a4.94 4.94 0 1 1 0 9.88 4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.14-2.7a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
    </svg>
  );
}

export function TikTok({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
  );
}

export function YouTube({ size = 18, ...p }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M21.4 7.9a2.6 2.6 0 0 0-1.83-1.84C17.96 5.6 12 5.6 12 5.6s-5.96 0-7.57.46A2.6 2.6 0 0 0 2.6 7.9C2.15 9.5 2.15 12 2.15 12s0 2.5.45 4.1a2.6 2.6 0 0 0 1.83 1.84c1.61.46 7.57.46 7.57.46s5.96 0 7.57-.46a2.6 2.6 0 0 0 1.83-1.84c.45-1.6.45-4.1.45-4.1s0-2.5-.45-4.1ZM10.1 15.2V8.8L15.6 12l-5.5 3.2Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Logo                                                              */
/* ------------------------------------------------------------------ */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 34"
      className={className}
      fill="currentColor"
      role="img"
      aria-label="Vidhyalaya"
    >
      {/* open book */}
      <path d="M20 17.6C15.4 12.2 8.6 10.6 3 11.2v14.9c5.4-.4 12.2 1.1 17 6.2V17.6Z" />
      <path d="M20 17.6c4.6-5.4 11.4-7 17-6.4v14.9c-5.4-.4-12.2 1.1-17 6.2V17.6Z" />
      {/* mortarboard */}
      <path d="M20 1.6 35.4 7.9 20 14.2 4.6 7.9 20 1.6Z" />
      <path d="M12.9 10.9v4.6c0 2 3.2 3.6 7.1 3.6s7.1-1.6 7.1-3.6v-4.6L20 14.2l-7.1-3.3Z" opacity="0.92" />
      {/* tassel */}
      <path d="M30.4 9.1v5.2a1.9 1.9 0 0 1-3.8 0V11" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="28.5" cy="16.6" r="1.7" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Certification seals                                               */
/* ------------------------------------------------------------------ */
export function Seal({ kind }: { kind: "iso" | "dpa" | "ird" }) {
  return (
    <svg viewBox="0 0 100 100" className="seal__mark" role="img" aria-label={`${kind} certification mark`}>
      <defs>
        <linearGradient id={`seal-grad-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f9264" />
          <stop offset="100%" stopColor="#0f3d2c" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="47" fill={`url(#seal-grad-${kind})`} />
      <circle cx="50" cy="50" r="41" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
      <circle
        cx="50"
        cy="50"
        r="36"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1"
        strokeDasharray="2 3.2"
      />
      <g fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {kind === "iso" && (
          <>
            <path d="M50 30l13 5v10c0 8.8-5.5 15.4-13 18-7.5-2.6-13-9.2-13-18V35l13-5Z" />
            <path d="M44.4 48.6l3.9 4 7.6-8" />
          </>
        )}
        {kind === "dpa" && (
          <>
            <rect x="38" y="44" width="24" height="19" rx="4" />
            <path d="M43.4 44v-6a6.6 6.6 0 0 1 13.2 0v6" />
            <circle cx="50" cy="52.5" r="2.2" />
            <path d="M50 54.6v3.6" />
          </>
        )}
        {kind === "ird" && (
          <>
            <path d="M38 32h18l7 7v28H38V32Z" />
            <path d="M56 32v8h7" />
            <path d="M44.5 48h11M44.5 55h8" />
            <path d="m44.5 61 3 3 5.5-6" />
          </>
        )}
      </g>
      <circle cx="50" cy="86" r="2" fill="#d9f0b0" />
    </svg>
  );
}
