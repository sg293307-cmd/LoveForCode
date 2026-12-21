const ANTON_L = "M792 0L78 0L78-1760L430-1760L430-300L792-300Z";
const ANTON_V =
  "M2530 0L2050 0L1833-1761L2168-1761L2297-563L2412-1761L2747-1761Z";
const ANTON_E =
  "M3576 0L2849 0L2849-1760L3553-1760L3553-1420L3207-1420L3207-1077L3539-1077L3539-746L3207-746L3207-343L3576-343Z";

const O_OUTER =
  "M1250 0H1382C1610 0 1754 140 1754 380V1412C1754 1652 1610 1792 1382 1792H1250C1022 1792 878 1652 878 1412V380C878 140 1022 0 1250 0Z";
const O_DOOR = "M1110 1730V352A202 202 0 0 1 1514 352V1730Z";

export function ClubMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g stroke="#f1c33d" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M28 12C17 13 20 32 10 46C20 60 17 79 28 80" />
        <path d="M104 12C115 13 112 32 122 46C112 60 115 79 104 80" />
      </g>
      <g stroke="#f8f1ea" fill="none">
        <circle cx="66" cy="46" r="31" strokeWidth="3.6" />
        <ellipse cx="66" cy="46" rx="14.5" ry="31" strokeWidth="2.5" />
        <path d="M36 36H96M35 46H97M37 56H95" strokeWidth="2.3" />
        <path d="M47 21C54 30 54 62 47 71M85 21C78 30 78 62 85 71" strokeWidth="1.9" opacity="0.8" />
      </g>
      <g stroke="#f8f1ea" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M59 39L52 46L59 53" />
        <path d="M73 39L80 46L73 53" />
      </g>
      <path d="M68.5 36L63.5 56" stroke="#f8f1ea" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const PETAL_ANGLES = [-84, -70, -56, -42, -28, -14, 0, 14, 28, 42, 56, 70, 84];
const PETAL_COLORS = [
  "#e8621b",
  "#f07f1c",
  "#f59a22",
  "#f9b32c",
  "#fbc53c",
  "#f6a623",
  "#f28c1e",
];

export function NitPatnaMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 124 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {PETAL_ANGLES.map((angle, i) => (
        <path
          key={`outer-${angle}`}
          d="M62 62C52 49 52 27 62 7C72 27 72 49 62 62Z"
          transform={`rotate(${angle} 62 62)`}
          fill={PETAL_COLORS[i % PETAL_COLORS.length]}
        />
      ))}
      {PETAL_ANGLES.filter((_, i) => i % 2 === 1).map((angle, i) => (
        <path
          key={`inner-${angle}`}
          d="M62 66C56 57 56 44 62 33C68 44 68 57 62 66Z"
          transform={`rotate(${angle * 0.86} 62 64)`}
          fill={i % 2 === 0 ? "#d92d2f" : "#f6a623"}
          opacity="0.9"
        />
      ))}
      <circle cx="62" cy="65" r="15.5" fill="#8f1224" />
      <circle cx="62" cy="65" r="11.5" fill="#5e0815" />
      <g
        stroke="#ffd257"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M57.5 60.5L53 65L57.5 69.5" />
        <path d="M66.5 60.5L71 65L66.5 69.5" />
        <path d="M64 59L60 71" />
      </g>
    </svg>
  );
}

export function LoveWordmark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 3614 1792"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="lfc-door"
          x1="1110"
          y1="150"
          x2="1520"
          y2="1730"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.3" stopColor="#fff4f7" />
          <stop offset="0.58" stopColor="#ffd0de" />
          <stop offset="0.82" stopColor="#ff9fba" />
          <stop offset="1" stopColor="#f4769a" />
        </linearGradient>
        <radialGradient id="lfc-bloom" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe1ea" stopOpacity="0.9" />
          <stop offset="0.45" stopColor="#ff8fb0" stopOpacity="0.42" />
          <stop offset="1" stopColor="#ff6f97" stopOpacity="0" />
        </radialGradient>
        <filter
          id="lfc-blur-bloom"
          x="-70%"
          y="-70%"
          width="240%"
          height="240%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="64" />
        </filter>
        <filter
          id="lfc-blur-soft"
          x="-60%"
          y="-30%"
          width="220%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="30" />
        </filter>
        <filter
          id="lfc-blur-tight"
          x="-40%"
          y="-20%"
          width="180%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <clipPath id="lfc-door-clip">
          <path d={O_DOOR} />
        </clipPath>
      </defs>

      {/* pink bloom behind the doorway */}
      <ellipse
        cx="1312"
        cy="960"
        rx="660"
        ry="930"
        fill="url(#lfc-bloom)"
        filter="url(#lfc-blur-bloom)"
      />

      {/* LOVE — L, V, E from Anton; O rebuilt as a doorway */}
      <g transform="translate(0 1776)" fill="#080103">
        <path d={ANTON_L} />
        <path d={ANTON_V} />
        <path d={ANTON_E} />
      </g>

      {/* soft pink rim around the O so the dark letter separates from the wine */}
      <path
        d={O_OUTER}
        stroke="#ffb9cb"
        strokeOpacity="0.32"
        strokeWidth="7"
        filter="url(#lfc-blur-tight)"
      />

      <path d={`${O_OUTER} ${O_DOOR}`} fill="#080103" fillRule="evenodd" />

      {/* glowing doorway + seated silhouette */}
      <g clipPath="url(#lfc-door-clip)">
        <rect x="1080" y="120" width="470" height="1640" fill="url(#lfc-door)" />

        {/* over-exposed white core on the left of the doorway */}
        <ellipse
          cx="1196"
          cy="560"
          rx="160"
          ry="560"
          fill="#ffffff"
          opacity="0.92"
          filter="url(#lfc-blur-soft)"
        />

        {/* rosy falloff along the left jamb */}
        <rect
          x="1092"
          y="150"
          width="46"
          height="1600"
          fill="#c3456b"
          opacity="0.32"
          filter="url(#lfc-blur-tight)"
        />

        {/* diagonal light cutting through the lower right of the doorway */}
        <polygon
          points="1310,150 1610,150 1610,1790 1330,1790"
          fill="#ffffff"
          opacity="0.34"
          filter="url(#lfc-blur-soft)"
        />
        <polygon
          points="1240,420 1480,240 1560,1760 1290,1760"
          fill="#ffd5e1"
          opacity="0.45"
          filter="url(#lfc-blur-tight)"
        />

        {/* light pool at the threshold */}
        <ellipse
          cx="1330"
          cy="1716"
          rx="280"
          ry="70"
          fill="#ffd2df"
          opacity="0.7"
          filter="url(#lfc-blur-soft)"
        />

        {/* seated figure resting against the left edge of the doorway */}
        <g transform="translate(1122 1290) scale(3.02)">
          <g fill="#0a0204">
            {/* torso, leaning back against the jamb */}
            <path d="M52 72 L40 116" stroke="#0a0204" strokeWidth="29" strokeLinecap="round" />
            {/* raised knee */}
            <path
              d="M43 115 L83 76 L81 128"
              stroke="#0a0204"
              strokeWidth="19"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* shoe */}
            <path d="M72 130H108C114 130 118 133 118 138H72Z" />
            {/* arm resting on the knee */}
            <path
              d="M47 77 L64 93 L84 81"
              stroke="#0a0204"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            {/* neck */}
            <path d="M44 54H56V74H44Z" />
            {/* head */}
            <circle cx="47" cy="46" r="13.5" />
            {/* cap */}
            <path d="M33 43C33 29 40 22 49 22C58 22 63 29 63 43Z" />
            <path d="M52 35H77C81 36 81 40 77 40H52Z" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export function StandingFigure({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <span className="hero-pool" />
      <svg
        className="hero-stand-svg"
        viewBox="0 0 420 380"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="lfc-shadow-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#080103" stopOpacity="0.92" />
            <stop offset="0.7" stopColor="#0d0206" stopOpacity="0.6" />
            <stop offset="1" stopColor="#16030a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lfc-stand-rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffe6ee" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#ffb9cc" stopOpacity="0.5" />
            <stop offset="1" stopColor="#ff8fae" stopOpacity="0.25" />
          </linearGradient>
          <filter id="lfc-shadow-blur" x="-20%" y="-60%" width="140%" height="220%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
        </defs>

        {/* long cast shadow stretching to the right across the pool of light */}
        <g filter="url(#lfc-shadow-blur)">
          <path
            d="M62 352 L150 344 L404 366 L398 376 L268 376 L132 366 L66 360Z"
            fill="url(#lfc-shadow-grad)"
          />
        </g>

        <g fill="#080103">
          {/* cap — crown and brim facing left */}
          <path d="M72 34C73 19 83 11 96 11C110 11 120 20 121 36L122 44H72Z" />
          <path d="M74 36H54C48 37 48 44 54 45H82Z" />

          {/* head in profile, tilted slightly up toward the portal */}
          <path d="M83 40H116V56C116 67 108 75 98 75C90 75 84 69 82 61L77 56L83 52Z" />
          <path d="M92 70H110V86H92Z" />

          {/* jacket — back curve and chest */}
          <path d="M100 80C84 80 72 88 66 104C62 114 62 126 64 140L70 176C72 188 74 202 74 214H144C145 200 146 184 148 168L152 132C155 114 150 98 138 88C128 81 114 80 100 80Z" />
          {/* collar */}
          <path d="M85 80L101 92L112 80Z" />

          {/* arm hanging into pocket */}
          <path d="M80 92C72 108 70 126 74 146C76 158 82 170 88 180L100 172C96 162 92 150 92 140C92 124 96 110 102 98Z" />

          {/* trousers — loose fit, front leg slightly forward */}
          <path d="M74 208H148L150 248L148 300C148 320 150 338 152 350H112C110 334 106 314 104 296L100 256L92 294C88 314 84 334 82 350H42C48 334 56 312 62 292L70 246Z" />

          {/* shoes */}
          <path d="M42 346H82C86 352 84 360 78 360H34C30 356 34 350 42 346Z" />
          <path d="M112 346H152C158 352 156 360 150 360H106C102 356 106 350 112 346Z" />
        </g>

        {/* warm rim light from the doorway on the left-facing edges */}
        <g
          stroke="url(#lfc-stand-rim)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M54 40H74" />
          <path d="M82 46L78 56L84 60" opacity="0.9" />
          <path d="M84 83C74 90 68 98 65 110C63 120 64 130 66 142" />
          <path d="M74 208C68 240 62 274 54 310L44 342" opacity="0.8" />
          <path d="M76 218C74 228 73 236 73 246" opacity="0.55" />
        </g>
      </svg>
    </div>
  );
}

export function HeroGrunge({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter id="lfc-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.026 0.041"
            numOctaves="2"
            seed="9"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="26"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <filter id="lfc-rough-2" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.085 0.11"
            numOctaves="2"
            seed="4"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="13"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
        <linearGradient id="lfc-frame-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe8ee" />
          <stop offset="0.5" stopColor="#ffc3d3" />
          <stop offset="1" stopColor="#ffe9ef" />
        </linearGradient>
      </defs>

      {/* scuffed double frame */}
      <g filter="url(#lfc-rough)" stroke="url(#lfc-frame-grad)">
        <rect
          x="12"
          y="12"
          width="1416"
          height="876"
          strokeWidth="9"
          strokeOpacity="0.6"
        />
        <rect
          x="27"
          y="27"
          width="1386"
          height="846"
          strokeWidth="2"
          strokeOpacity="0.4"
        />
      </g>

      {/* distressed ticks along the edges */}
      <g
        filter="url(#lfc-rough-2)"
        stroke="#ffe3ea"
        strokeLinecap="round"
      >
        <path
          d="M8 66L38 96M3 116L44 152M6 310L30 338M4 468L36 500M6 740L40 770M2 838L42 870M62 8L86 34M142 5L166 28M330 7L350 24M560 4L580 22M820 6L842 24M1080 5L1100 22M1210 6L1236 30M1330 4L1352 26M1432 62L1404 88M1436 240L1408 264M1434 636L1406 660M1428 820L1400 846M220 894L246 868M460 893L480 872M700 895L724 870M940 893L964 870M1260 892L1284 868"
          strokeWidth="4"
          strokeOpacity="0.42"
        />
        <path
          d="M10 190L23 203M1430 390L1417 403M300 6L313 19M1200 892L1213 879M1380 470L1394 484M60 560L72 572M980 6L992 18"
          strokeWidth="7"
          strokeOpacity="0.3"
        />
      </g>

      {/* long scratches like cracked glass */}
      <g stroke="#ffe5ec" strokeWidth="1.1" strokeOpacity="0.16">
        <path d="M0 0L430 340L518 252L960 560" />
        <path d="M1440 0L1010 330" />
        <path d="M1440 900L982 540" />
        <path d="M0 900L470 556" />
        <path d="M420 0L700 262" />
        <path d="M1440 420L1082 620" />
        <path d="M0 470L280 660" />
        <path d="M384 304L470 556" strokeOpacity="0.1" />
        <path d="M430 340L700 262" strokeOpacity="0.1" />
        <path d="M1010 330L1082 620" strokeOpacity="0.1" />
        <path d="M240 228L280 660" strokeOpacity="0.09" />
      </g>
    </svg>
  );
}
