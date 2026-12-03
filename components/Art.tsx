/* Hand-drawn artwork used across the page. Everything is inline SVG so it
   stays crisp and matches the ink colour of whatever section holds it. */

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={`squiggle ${className ?? ""}`}
      viewBox="0 0 240 14"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M2 9.5c22-6.4 44-7.6 66-4.2 22 3.4 44 5 66 1.4 22-3.6 44-4.4 66 .6 12 2.6 24 3.6 38 2.2"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowDoodle({ className }: { className?: string }) {
  return (
    <svg
      className={`doodle-arrow ${className ?? ""}`}
      viewBox="0 0 120 70"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 8c26 4 44 18 52 40 2 6 3 12 2 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 7"
      />
      <path d="m50 56 10 12 12-8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stamp({ id = "stamp" }: { id?: string }) {
  return (
    <svg className="stamp" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <path id={`${id}-ring`} d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
      </defs>
      <circle cx="60" cy="60" r="58" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" opacity="0.55" />
      <text fill="currentColor" fontSize="9.4" letterSpacing="3.1" fontWeight="600">
        <textPath href={`#${id}-ring`} startOffset="2%">
          MADE IN NEPAL · SINCE 2012 ·
        </textPath>
      </text>
      <path
        d="M60 48l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3-9.3-4.9-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5L60 48z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="none"
      />
    </svg>
  );
}

export function HillScene({ className }: { className?: string }) {
  return (
    <svg
      className={`art ${className ?? ""}`}
      viewBox="0 0 440 240"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {/* sun */}
      <circle cx="352" cy="58" r="24" fill="currentColor" fillOpacity="0.09" strokeWidth="1.3" />
      <g strokeWidth="1.1" strokeLinecap="round" opacity="0.7">
        <path d="M352 22v-8M352 102v-8M388 58h8M308 58h8M377 33l6-6M321 89l6-6M377 83l6 6M321 27l6 6" />
      </g>

      {/* birds */}
      <g strokeWidth="1.3" strokeLinecap="round">
        <path d="M232 44c4-5 8-5 11 0 3-5 7-5 11 0" />
        <path d="M270 62c3-4 6-4 8 0 2-4 5-4 8 0" />
      </g>

      {/* mountains */}
      <g strokeWidth="1.5" strokeLinejoin="round">
        <path d="M8 150l58-62 34 36 26-22 48 48" />
        <path d="M132 150l52-46 36 34 28-24 40 36" />
        <path d="M36 123l14 15 10-10" strokeWidth="1.1" opacity="0.65" />
        <path d="M148 138l12 12 10-9" strokeWidth="1.1" opacity="0.65" />
      </g>

      {/* ground */}
      <path d="M4 190c58-10 106 6 156 0 52-6 92 8 138 2 42-5 76 2 138-2" strokeWidth="1.4" strokeLinecap="round" />

      {/* school */}
      <g strokeWidth="1.5" strokeLinejoin="round">
        <path d="M170 190v-42h96v42" />
        <path d="M162 148l56-30 56 30" />
        <path d="M218 118v-10" />
        <path d="M218 108l18 6-18 6z" fill="currentColor" fillOpacity="0.12" />
        <rect x="186" y="162" width="15" height="14" rx="1.5" />
        <rect x="235" y="162" width="15" height="14" rx="1.5" />
        <path d="M207 190v-16h22v16" />
      </g>

      {/* trees */}
      <g strokeWidth="1.3" strokeLinejoin="round">
        <path d="M128 190v-14M118 176l10-18 10 18h-20zM121 164l7-11 7 11" />
        <path d="M312 190v-16M302 174l10-19 10 19h-20zM305 160l7-10 7 10" />
      </g>
    </svg>
  );
}

export function BusScene({ className }: { className?: string }) {
  return (
    <svg
      className={`art ${className ?? ""}`}
      viewBox="0 0 440 240"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path d="M4 196c64-8 104 6 168 0 62-6 104 6 168 0 34-3 62 2 96 0" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />

      {/* bus */}
      <g strokeWidth="1.6" strokeLinejoin="round">
        <rect x="86" y="86" width="228" height="86" rx="14" />
        <path d="M86 128h228" />
        <path d="M132 86v42M186 86v42M100 128v44M300 128v44" />
        <rect x="200" y="150" width="46" height="22" rx="2" />
        <circle cx="124" cy="176" r="14" />
        <circle cx="274" cy="176" r="14" />
        <circle cx="124" cy="176" r="5" />
        <circle cx="274" cy="176" r="5" />
      </g>

      {/* motion */}
      <g strokeWidth="1.3" strokeLinecap="round" opacity="0.55">
        <path d="M46 108h24M34 126h34M50 144h20" />
      </g>

      {/* pin above */}
      <g strokeWidth="1.5" strokeLinejoin="round">
        <path d="M334 46c0 14-14 24-14 24s-14-10-14-24a14 14 0 0 1 28 0Z" />
        <circle cx="320" cy="45" r="4.4" />
      </g>
      <path d="M320 74v10" strokeWidth="1.2" strokeDasharray="2 4" />

      {/* trees */}
      <g strokeWidth="1.2" strokeLinejoin="round" opacity="0.8">
        <path d="M382 196v-16M372 180l10-20 10 20h-20z" />
      </g>
    </svg>
  );
}

export function ReceiptArt({ className }: { className?: string }) {
  return (
    <svg
      className={`art ${className ?? ""}`}
      viewBox="0 0 440 240"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g strokeWidth="1.5" strokeLinejoin="round">
        <path d="M150 40h140v150l-17-10-18 10-17-10-18 10-17-10-18 10-18-10-17 10V40z" />
        <path d="M176 74h88M176 96h88M176 118h54" />
        <path d="M176 150h88" strokeDasharray="3 5" />
        <path d="M176 168h46" />
      </g>
      <circle cx="292" cy="164" r="30" strokeWidth="1.4" strokeDasharray="3 4" opacity="0.75" />
      <path d="M280 164l8 8 16-17" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <g strokeWidth="1.1" opacity="0.5" strokeLinecap="round">
        <path d="M60 70h44M48 92h56M60 114h38" />
      </g>
    </svg>
  );
}
