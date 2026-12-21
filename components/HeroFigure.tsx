export function HeroFigure({ className = "" }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 240 520" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lfc-fig-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#060102" />
            <stop offset="0.7" stopColor="#0a0204" />
            <stop offset="1" stopColor="#240810" />
          </linearGradient>
          <linearGradient id="lfc-fig-rim" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ff9eb4" stopOpacity="0" />
            <stop offset="0.68" stopColor="#ff9eb4" stopOpacity="0" />
            <stop offset="0.88" stopColor="#ffc4d2" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffe6ec" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="lfc-fig-rim-soft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffd9e2" stopOpacity="0" />
            <stop offset="0.78" stopColor="#ffd9e2" stopOpacity="0" />
            <stop offset="1" stopColor="#ffd9e2" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path
          d="M120 22 C101 22 88 36 88 56 C88 72 96 86 106 92 L106 104 C86 110 68 120 60 142 L46 226 C43 242 54 252 68 246 L80 240 L72 316 L62 332 L48 482 C46 498 58 506 74 506 C90 506 102 500 104 486 L117 352 L120 338 L123 352 L136 486 C138 500 150 506 166 506 C182 506 194 498 192 482 L178 332 L168 316 L160 240 L172 246 C186 252 197 242 194 226 L180 142 C172 120 154 110 134 104 L134 92 C144 86 152 72 152 56 C152 36 139 22 120 22 Z"
          fill="url(#lfc-fig-body)"
          stroke="url(#lfc-fig-rim)"
          strokeWidth="1.6"
        />
        <path
          d="M150 60 C154 74 150 88 143 95"
          stroke="url(#lfc-fig-rim-soft)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M179 141 C187 168 191 203 194 228"
          stroke="url(#lfc-fig-rim-soft)"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M169 320 L186 490"
          stroke="url(#lfc-fig-rim-soft)"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.32"
        />
      </svg>
    </div>
  );
}
