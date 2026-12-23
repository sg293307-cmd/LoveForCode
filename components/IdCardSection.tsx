"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { TRACKS } from "@/lib/data";
import { IdCardArt, computeSerial } from "./IdCardArt";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

const CARD_W = 1080;
const CARD_H = 1500;

const DEFAULTS = {
  name: "Aarav Sharma",
  role: "Team Lead",
  team: "Night Owls",
  track: "AI/ML",
};

function slugify(value: string) {
  return (
    value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "participant"
  );
}

export function IdCardSection() {
  const [name, setName] = useState(DEFAULTS.name);
  const [role, setRole] = useState(DEFAULTS.role);
  const [team, setTeam] = useState(DEFAULTS.team);
  const [track, setTrack] = useState(DEFAULTS.track);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [scale, setScale] = useState(0.37);

  const wrapRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const cardData = useMemo(
    () => ({
      name,
      role,
      team,
      track,
      serial: computeSerial({ name, role, team, track }),
      photo,
    }),
    [name, role, team, track, photo]
  );

  useEffect(() => {
    const updateScale = () => {
      if (!wrapRef.current) return;
      const w = wrapRef.current.getBoundingClientRect().width;
      if (w > 0) setScale(w / CARD_W);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const onTiltMove = (e: PointerEvent<HTMLDivElement>) => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 11;
    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const onTiltLeave = () => {
    const el = wrapRef.current;
    if (!el) return;
    el.style.transition = "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)";
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    window.setTimeout(() => {
      if (el) el.style.transition = "";
    }, 560);
  };

  const onPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoError(null);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setPhotoError("Keep the photo under 10 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhoto(reader.result);
        setPhotoName(file.name);
      }
    };
    reader.onerror = () => setPhotoError("Could not read that file. Try another one.");
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setName(DEFAULTS.name);
    setRole(DEFAULTS.role);
    setTeam(DEFAULTS.team);
    setTrack(DEFAULTS.track);
    setPhoto(null);
    setPhotoName(null);
    setPhotoError(null);
    setExportError(null);
    setShareNote(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const shareOnLinkedIn = async () => {
    const cleanName = name.trim() || "a builder";
    const cleanTeam = team.trim() || "my squad";
    const cleanTrack = track.trim() || "Open Innovation";
    const postText = [
      `Excited to join Love For Code 2.0 — Zero Hour at NIT Patna!`,
      `I'm ${cleanName}, building with ${cleanTeam} in the ${cleanTrack} track (Pass #${cardData.serial}).`,
      `36 hours · 12–14 Feb 2027 · Web & Coding Club, NIT Patna.`,
      `#LoveForCode #ZeroHour #NITPatna #Hackathon`,
    ].join("\n\n");

    try {
      await navigator.clipboard?.writeText(postText);
      setShareNote("Caption copied! Download your PNG to attach it on LinkedIn.");
    } catch {
      setShareNote("Download your PNG first to attach it on LinkedIn.");
    }

    const shareUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
      postText
    )}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const download = async () => {
    if (exporting) return;
    setExportError(null);
    setExporting(true);
    try {
      if (typeof document !== "undefined" && "fonts" in document) {
        await document.fonts.ready;
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      const node = exportRef.current;
      if (!node) throw new Error("Export stage not ready");
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(node, {
        width: CARD_W,
        height: CARD_H,
        pixelRatio: 1,
        cacheBust: true,
        backgroundColor: "#f0e8dc",
      });
      const link = document.createElement("a");
      link.download = `love-for-code-id-${slugify(name)}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(error);
      setExportError("The render failed. Please try again in a moment.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <section className="band band-dark" id="id-card">
      <div className="wrap">
        <div className="idcard-grid">
          <div className="idcard-copy">
            <Reveal>
              <span className="label">
                <span className="label-dot" /> 05 — Your Pass
              </span>
              <h2 className="h2" style={{ marginTop: 18 }}>
                Your pass{" "}
                <span className="kw accent-dark">for zero hour.</span>
              </h2>
              <p className="body-copy" style={{ marginTop: 16 }}>
                Customize your hackathon badge, export a crisp PNG, and share it
                with your network.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="idcard-panel">
                <div className="idcard-form">
                  <div className="field">
                    <label htmlFor="idc-name">Full name</label>
                    <input
                      id="idc-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      maxLength={34}
                      autoComplete="off"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="idc-role">Role / title</label>
                    <input
                      id="idc-role"
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Team Lead"
                      maxLength={24}
                      autoComplete="off"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="idc-team">Team name</label>
                    <input
                      id="idc-team"
                      type="text"
                      value={team}
                      onChange={(e) => setTeam(e.target.value)}
                      placeholder="Night Owls"
                      maxLength={26}
                      autoComplete="off"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="idc-track">Track</label>
                    <select
                      id="idc-track"
                      value={track}
                      onChange={(e) => setTrack(e.target.value)}
                    >
                      {TRACKS.map((t) => (
                        <option key={t.index} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field full">
                    <label htmlFor="idc-photo">Portrait photo (optional)</label>
                    <label className="idcard-upload" htmlFor="idc-photo">
                      <Upload size={16} />
                      <span>{photoName ?? "Choose an image (JPG, PNG, WebP)"}</span>
                      <input
                        ref={fileRef}
                        id="idc-photo"
                        type="file"
                        accept="image/*"
                        onChange={onPhoto}
                        className="idcard-file-hidden"
                      />
                    </label>
                    {photoError ? (
                      <span className="field-error">{photoError}</span>
                    ) : null}
                  </div>
                </div>

                <div className="idcard-actions">
                  <MagneticButton
                    variant="primary"
                    onClick={download}
                    disabled={exporting}
                    arrow={false}
                  >
                    <span className="idcard-btn-inner">
                      {exporting ? "Rendering…" : "Download PNG"}
                      {exporting ? null : <Download size={15} />}
                    </span>
                  </MagneticButton>

                  <MagneticButton
                    variant="outline-dark"
                    onClick={shareOnLinkedIn}
                    arrow={false}
                  >
                    <span className="idcard-btn-inner">
                      Share on LinkedIn
                      <svg
                        width={14}
                        height={14}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                    </span>
                  </MagneticButton>

                  <button
                    type="button"
                    className="circle-btn idcard-reset-btn"
                    onClick={reset}
                    aria-label="Reset card fields"
                    title="Reset"
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>

                {exportError ? (
                  <p className="field-error" style={{ marginTop: 12 }}>
                    {exportError}
                  </p>
                ) : null}
                {shareNote ? (
                  <p className="idcard-hint" style={{ marginTop: 12 }}>
                    {shareNote}
                  </p>
                ) : null}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="idcard-preview-wrap">
            <div
              className="idcard-stage-wrap"
              ref={wrapRef}
              onPointerMove={onTiltMove}
              onPointerLeave={onTiltLeave}
            >
              <div className="idcard-scaler">
                <IdCardArt
                  data={cardData}
                  style={{
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                  }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {exporting ? (
        <div className="idcard-export-stage" aria-hidden="true">
          <div ref={exportRef}>
            <IdCardArt data={cardData} />
          </div>
        </div>
      ) : null}
    </section>
  );
}
