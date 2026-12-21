"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, RotateCcw, Upload } from "lucide-react";
import { TRACKS } from "@/lib/data";
import { Reveal } from "./Reveal";
import { IdCardArt, computeSerial } from "./IdCardArt";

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
    <section className="section section-idcard" id="id-card">
      <div className="container-x">
        <div className="idcard-grid">
          <div className="idcard-copy">
            <Reveal>
              <span className="section-eyebrow">
                <span className="num">05</span> — Your Pass
              </span>
              <h2 className="section-title">
                THE ID CARD
                <span className="script-gold">of the night.</span>
              </h2>
              <p className="section-lede">
                Every legend needs a face. Type in your details, upload a photo
                and walk away with a Zero Hour participant pass — straight out of
                the poster, ready for your feed.
              </p>
            </Reveal>

            <Reveal delay={120}>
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
                  {photoError ? (
                    <span className="field-error">{photoError}</span>
                  ) : null}
                </div>

                <div className="idcard-actions">
                  <button
                    type="button"
                    className="btn btn-gold"
                    onClick={download}
                    disabled={exporting}
                  >
                    {exporting ? "Rendering…" : "Download ID Card"}
                    {exporting ? null : <Download size={15} />}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={reset}>
                    Reset <RotateCcw size={14} />
                  </button>
                </div>
                {exportError ? (
                  <span className="field-error">{exportError}</span>
                ) : null}
                <span className="idcard-hint">
                  <Upload size={11} style={{ display: "inline", verticalAlign: "-1px", marginRight: 6 }} />
                  Exports as a 1080 × 1500 high-resolution PNG. Portrait or square
                  photos look best.
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140} className="idcard-preview-wrap">
            <div className="idcard-spotlight" aria-hidden="true" />
            <div className="idcard-stage-wrap" ref={wrapRef}>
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
            <div className="idcard-preview-caption">
              Live preview · 1080 × 1500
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
