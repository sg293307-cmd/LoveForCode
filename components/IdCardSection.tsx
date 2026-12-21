"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { toPng } from "html-to-image";
import { Download, RotateCcw, Upload } from "lucide-react";
import { TRACKS } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { IdCardArt, computeSerial } from "./IdCardArt";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

const CARD_W = 1080;
const CARD_H = 1500;

const DEFAULTS = {
  name: "Aarav Sharma",
  role: "Team Lead",
  team: "Night Owls",
  track: TRACKS[0].name,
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
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [scale, setScale] = useState(0.37);

  const wrapRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const serial = useMemo(
    () => computeSerial({ name, role, team, track }),
    [name, role, team, track]
  );

  const cardData = { name, role, team, track, serial, photo };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth;
      if (width > 0) setScale(width / CARD_W);
    };
    update();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onTiltMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${(nx * 10).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const onTiltLeave = () => {
    if (!wrapRef.current) return;
    wrapRef.current.style.transition = "transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)";
    wrapRef.current.style.transform = "";
    window.setTimeout(() => {
      if (wrapRef.current) wrapRef.current.style.transition = "";
    }, 660);
  };

  const onPhoto = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError("Please choose an image file (JPG, PNG or WEBP).");
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setPhotoError("That image is over 6 MB. Choose a smaller photo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(typeof reader.result === "string" ? reader.result : null);
      setPhotoError(null);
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
    setPhotoError(null);
    setExportError(null);
    if (fileRef.current) fileRef.current.value = "";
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
      const dataUrl = await toPng(node, {
        width: CARD_W,
        height: CARD_H,
        pixelRatio: 1,
        cacheBust: true,
        backgroundColor: "#0c0205",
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
    <section
      className="band band-paper sheet-top sheet-overlap"
      id="id-card"
      data-surface="paper"
    >
      <div className="wrap">
        <div className="idcard-grid">
          <div className="idcard-copy">
            <Reveal>
              <span className="label">
                <span className="label-dot" /> 05 — Your Pass
              </span>
              <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
                The ID card{" "}
                <span className="kw accent-paper">of the night.</span>{" "}
                <span className="star-mark">
                  <Starburst size={28} />
                </span>
              </h2>
              <p className="body-copy" style={{ marginTop: 18 }}>
                Every legend needs a face. Type in your details, upload a photo
                and walk away with a Zero Hour participant pass — ready for your
                feed.
              </p>
            </Reveal>

            <Reveal delay={100}>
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
                  <label htmlFor="idc-photo">Photo (optional)</label>
                  <input
                    ref={fileRef}
                    id="idc-photo"
                    type="file"
                    accept="image/*"
                    onChange={onPhoto}
                  />
                  {photoError ? <span className="field-error">{photoError}</span> : null}
                </div>

                <div className="idcard-actions">
                  <MagneticButton
                    variant="primary"
                    onClick={download}
                    disabled={exporting}
                    arrow={false}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      {exporting ? "Rendering…" : "Download ID Card"}
                      {exporting ? null : <Download size={16} />}
                    </span>
                  </MagneticButton>
                  <MagneticButton variant="outline-dark" onClick={reset} arrow={false}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      Reset <RotateCcw size={15} />
                    </span>
                  </MagneticButton>
                </div>
                {exportError ? <span className="field-error">{exportError}</span> : null}
                <span className="idcard-hint">
                  <Upload
                    size={12}
                    style={{ display: "inline", verticalAlign: "-2px", marginRight: 6 }}
                  />
                  Exports as a 1080 × 1500 PNG. Portrait or square photos look best.
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="idcard-preview-wrap">
            <div
              className="idcard-stage-wrap"
              ref={wrapRef}
              onPointerMove={onTiltMove}
              onPointerLeave={onTiltLeave}
              data-cursor="Tilt"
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
            <div className="idcard-preview-caption">Live preview · 1080 × 1500</div>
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
