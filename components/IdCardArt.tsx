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
  const words = name.trim().toUpperCase().split(/\s+/).filter(Boolean);
  const longest = Math.max(1, ...words.map((w) => w.length));
  const total = Math.max(1, words.join(" ").length);
  const byTotal = Math.floor(432 / (total * 0.46));
  const byLongest = Math.floor(432 / (longest * 0.6));
  return Math.max(42, Math.min(88, Math.min(byTotal, byLongest)));
}

function Barcode({ serial }: { serial: string }) {
  const rand = mulberry32(hashString(serial));
  const bars = Array.from({ length: 42 }, (_, i) => ({
    w: 1.6 + rand() * 2.6,
    h: 26 + rand() * 20,
    key: i,
  }));
  return (
    <div className="idc-bars" aria-hidden="true">
      {bars.map((bar) => (
        <i key={bar.key} style={{ width: `${bar.w}px`, height: `${bar.h}px` }} />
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
  const role = data.role.trim() || "Innovator";
  const team = data.team.trim() || "Independent";
  const track = data.track.trim() || "Open Innovation";
  const serial = data.serial;

  return (
    <div className={`idc-root ${className}`} style={style}>
      <div className="idc-bg" aria-hidden="true" />
      <div className="idc-beam" aria-hidden="true" />
      <div className="idc-beam2" aria-hidden="true" />
      <div className="idc-watermark" aria-hidden="true">
        LOVE
      </div>
      <div className="idc-noise" aria-hidden="true" />

      <div className="idc-frame" aria-hidden="true" />
      <div className="idc-frame-inner" aria-hidden="true" />
      <span className="idc-corner tl" aria-hidden="true" />
      <span className="idc-corner tr" aria-hidden="true" />
      <span className="idc-corner bl" aria-hidden="true" />
      <span className="idc-corner br" aria-hidden="true" />

      <div className="idc-head">
        <div>
          <div className="idc-brand">
            LOVE FOR CODE <span>2.0</span>
          </div>
          <div className="idc-sub">ZERO HOUR · SECOND EDITION</div>
        </div>
        <div className="idc-head-badge">
          <span>2027</span>
          <span className="idc-mini-mark" aria-hidden="true">
            <i />
          </span>
        </div>
      </div>
      <div className="idc-head-rule" aria-hidden="true" />

      <div className="idc-body">
        <div className="idc-photo-col">
          <div className="idc-photo">
            {data.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.photo} alt={`${name} portrait`} />
            ) : (
              <div className="idc-photo-empty">
                <svg viewBox="0 0 160 160" fill="none" aria-hidden="true">
                  <circle cx="80" cy="56" r="27" fill="currentColor" />
                  <path
                    d="M26 150c0-33 24-58 54-58s54 25 54 58"
                    fill="currentColor"
                  />
                </svg>
                <span>Add your photo</span>
              </div>
            )}
            <span className="idc-photo-corner tl" aria-hidden="true" />
            <span className="idc-photo-corner tr" aria-hidden="true" />
            <span className="idc-photo-corner bl" aria-hidden="true" />
            <span className="idc-photo-corner br" aria-hidden="true" />
          </div>
          <span className="idc-role-tag">{role}</span>
          <div className="idc-verified">
            <i aria-hidden="true" /> Verified participant · Zero Hour
          </div>
        </div>

        <div className="idc-info-col">
          <div className="idc-label">Participant</div>
          <div
            className="idc-name"
            style={{ fontSize: `${nameFontSize(name)}px` }}
          >
            {name}
          </div>
          <div className="idc-role-line">Hacker at Zero Hour</div>

          <div className="idc-meta">
            <div className="idc-meta-item">
              <span>Team</span>
              <strong>{team}</strong>
            </div>
            <div className="idc-meta-item">
              <span>Track</span>
              <strong>{track}</strong>
            </div>
          </div>

          <div className="idc-idbox">
            <span>Serial no.</span>
            <strong>{serial}</strong>
          </div>
        </div>
      </div>

      <div className="idc-foot">
        <div>
          <div className="idc-script">Zero Hour</div>
          <div className="idc-foot-club">
            Web &amp; Coding Club · NIT Patna · 12—14 Feb 2027
          </div>
        </div>
        <div className="idc-barcode">
          <Barcode serial={serial} />
          <span>Scan at the gate</span>
        </div>
      </div>

      <div className="idc-bottombar">
        <span>Non-transferable · Government ID required</span>
        <span>loveforcode.in</span>
      </div>
    </div>
  );
}
