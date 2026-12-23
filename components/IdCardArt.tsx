import type { CSSProperties } from "react";

export type IdCardData = {
  name: string;
  role: string;
  team: string;
  track: string;
  serial: string;
  photo: string | null;
};

function hashString(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function computeSerial(data: Pick<IdCardData, "name" | "role" | "team" | "track">) {
  const base = [data.name, data.role, data.team, data.track]
    .join("|")
    .trim()
    .toLowerCase();
  const seed = hashString(base || "love-for-code");
  return `LFC-ZH27-${String(seed % 10000).padStart(4, "0")}`;
}

function nameFontSize(name: string) {
  const cleaned = name.trim() || "Your Name";
  const longest = Math.max(1, ...cleaned.split(/\s+/).map((w) => w.length));
  const total = cleaned.length;
  const byTotal = Math.floor(920 / (total * 0.56));
  const byLongest = Math.floor(920 / (longest * 0.72));
  return Math.max(54, Math.min(104, Math.min(byTotal, byLongest)));
}

function Barcode({ serial }: { serial: string }) {
  const rand = mulberry32(hashString(serial));
  const bars = Array.from({ length: 44 }, (_, i) => ({
    w: 2 + rand() * 5,
    key: i,
  }));
  return (
    <div className="idc-bars" aria-hidden="true">
      {bars.map((bar) => (
        <i key={bar.key} style={{ width: `${bar.w}px` }} />
      ))}
    </div>
  );
}

export function IdCardArt({
  data,
  className = "",
  style,
}: {
  data: IdCardData;
  className?: string;
  style?: CSSProperties;
}) {
  const name = data.name.trim() || "Your Name";
  const role = data.role.trim() || "Builder";
  const team = data.team.trim() || "Independent";
  const track = data.track.trim() || "Open Innovation";
  const serial = data.serial;

  return (
    <div className={`idc-root ${className}`} style={style}>
      {/* Subtle tactile grain */}
      <div className="idc-noise" aria-hidden="true" />

      {/* Top lanyard slot cutout */}
      <div className="idc-slot" aria-hidden="true" />

      {/* Upper paper body */}
      <div className="idc-paper">
        <header className="idc-head">
          <div className="idc-brand-group">
            <span className="idc-dot" aria-hidden="true" />
            <span className="idc-brand">LOVE FOR CODE 2.0</span>
          </div>
          <span className="idc-edition">ZERO HOUR · 2027</span>
        </header>

        <div className="idc-head-rule" aria-hidden="true" />

        {/* Editorial Portrait Frame */}
        <div className="idc-portrait-wrap">
          {data.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.photo} alt={`${name} portrait`} className="idc-portrait-img" />
          ) : (
            <div className="idc-portrait-empty">
              <svg viewBox="0 0 180 180" fill="none" aria-hidden="true">
                <circle cx="90" cy="64" r="30" stroke="currentColor" strokeWidth="4" />
                <path
                  d="M32 162c0-34 26-58 58-58s58 24 58 58"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <span>Upload Portrait</span>
            </div>
          )}
          <span className="idc-role-pill">{role}</span>
        </div>

        {/* Name & Hairline Metadata Grid */}
        <div className="idc-identity">
          <span className="idc-kicker">PASS HOLDER</span>
          <div
            className="idc-name"
            style={{ fontSize: `${nameFontSize(name)}px` }}
          >
            {name}
          </div>

          <div className="idc-meta-grid">
            <div className="idc-meta-cell">
              <span className="idc-meta-label">TEAM</span>
              <strong className="idc-meta-value">{team}</strong>
            </div>
            <div className="idc-meta-cell">
              <span className="idc-meta-label">TRACK</span>
              <strong className="idc-meta-value">{track}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket perforation strip */}
      <div className="idc-perf" aria-hidden="true">
        <span className="idc-notch left" />
        <span className="idc-perf-line" />
        <span className="idc-notch right" />
      </div>

      {/* Dark matte footer stub */}
      <footer className="idc-stub">
        <div className="idc-stub-left">
          <Barcode serial={serial} />
          <span className="idc-serial">{serial}</span>
        </div>
        <div className="idc-stub-right">
          <strong className="idc-dates">12—14 FEB 2027</strong>
          <span className="idc-venue">WEB &amp; CODING CLUB · NIT PATNA</span>
        </div>
      </footer>
    </div>
  );
}
