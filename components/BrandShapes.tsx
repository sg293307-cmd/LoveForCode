import type { CSSProperties } from "react";

export function Starburst({
  size = 24,
  className = "",
  style,
}: {
  size?: number | string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M32 2l5.6 18.2L54 10l-7.2 16.4L62 32l-15.2 5.6L54 54l-16.4-10.2L32 62l-5.6-18.2L10 54l7.2-16.4L2 32l15.2-5.6L10 10l16.4 10.2L32 2z" />
    </svg>
  );
}

export type BadgeVariant =
  | "ai"
  | "web"
  | "cyber"
  | "fintech"
  | "health"
  | "open"
  | "app"
  | "blockchain";

const BADGE_COLOR: Record<BadgeVariant, string> = {
  ai: "#FF9EB4",      // petal-rose
  web: "#F2CD7C",     // petal-gold
  cyber: "#F4B6A8",   // petal-coral
  fintech: "#C9A4C4", // petal-plum
  health: "#8ED19A",  // soft sage
  open: "#E82342",    // crimson bright
  app: "#8ED19A",     // soft sage
  blockchain: "#C9A4C4", // petal-plum
};

export function TrackBadge({
  variant,
  size = 40,
  className = "",
}: {
  variant: BadgeVariant;
  size?: number;
  className?: string;
}) {
  const fill = BADGE_COLOR[variant];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {variant === "ai" && (
        /* 8-point rounded starburst */
        <path
          d="M24 3c3 6 7 7 13 4 1 6 4 9 9 11-4 5-4 9 0 14-5 2-8 5-9 11-6-3-10-2-13 4-3-6-7-7-13-4-1-6-4-9-9-11 4-5 4-9 0-14 5-2 8-5 9-11 6 3 10 2 13-4Z"
          fill={fill}
        />
      )}
      {variant === "web" && (
        /* 4-leaf geometric clover */
        <g fill={fill}>
          <circle cx="17" cy="17" r="10.5" />
          <circle cx="31" cy="17" r="10.5" />
          <circle cx="17" cy="31" r="10.5" />
          <circle cx="31" cy="31" r="10.5" />
        </g>
      )}
      {variant === "cyber" && (
        /* Soft scalloped shield seal */
        <path
          d="M24 3c4.6 0 7.4 3.4 11.4 5.4s8.2 3.1 9.6 7.5-.7 8.4-.7 13 2.1 8.6.7 13-5.6 5.5-9.6 7.5-6.8-3.4-11.4-3.4-7.4 5.4-11.4 3.4-8.2-3.1-9.6-7.5.7-8.4.7-13-2.1-8.6-.7-13 5.6-5.5 9.6-7.5S19.4 3 24 3Z"
          fill={fill}
        />
      )}
      {variant === "fintech" && (
        /* 6-petal blossom */
        <g fill={fill}>
          <circle cx="24" cy="12" r="8.2" />
          <circle cx="34.4" cy="18" r="8.2" />
          <circle cx="34.4" cy="30" r="8.2" />
          <circle cx="24" cy="36" r="8.2" />
          <circle cx="13.6" cy="30" r="8.2" />
          <circle cx="13.6" cy="18" r="8.2" />
        </g>
      )}
      {variant === "health" && (
        /* Soft rounded cross */
        <path
          d="M17 6a7 7 0 0 1 14 0v11h11a7 7 0 0 1 0 14H31v11a7 7 0 0 1-14 0V31H6a7 7 0 0 1 0-14h11V6Z"
          fill={fill}
        />
      )}
      {variant === "open" && (
        /* Four-point diamond spark */
        <path
          d="M24 2C25.8 14.5 33.5 22.2 46 24 33.5 25.8 25.8 33.5 24 46 22.2 33.5 14.5 25.8 2 24 14.5 22.2 22.2 14.5 24 2Z"
          fill={fill}
        />
      )}
      {variant === "app" && (
        /* Rounded app icon tile */
        <rect x="11" y="5" width="26" height="38" rx="8" fill={fill} />
      )}
      {variant === "blockchain" && (
        /* Linked hex block */
        <path d="M24 4l17 10v20L24 44 7 34V14z" fill={fill} />
      )}
      <circle cx="24" cy="24" r="4.2" fill="#0B0305" fillOpacity="0.88" />
    </svg>
  );
}
