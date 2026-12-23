"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export type HelixTimelineEvent = {
  id?: string;
  phase: string;
  date: string;
  title: string;
  desc: string;
  image?: string;
};

/* ── Tweakable Constants ─────────────────────────────────── */
const HELIX_CONFIG = {
  radiusDesktop: 3.35,
  radiusMobile: 2.55,
  panelHeightDesktop: 1.22,
  panelHeightMobile: 0.98,
  thetaLengthDesktop: 0.86, // radians (~49° curved arc per panel)
  thetaLengthMobile: 0.93,
  angleStep: 0.94,           // radians (~57° orbit step between panels)
  helixPitch: 1.48,         // vertical drop per panel in world units
  fov: 38,
  cameraZDesktop: 10.6,
  cameraZMobile: 11.6,
  damping: 0.085,           // lerp factor (lower = smoother/heavier)
  idleDriftAmp: 0.032,      // gentle breathing yaw when idle
  idleDriftSpeed: 0.55,
  mouseParallaxX: 0.45,
  mouseParallaxY: 0.25,
  activeScale: 1.06,
  inactiveOpacity: 0.48,
  backOpacity: 0.18,
  colors: {
    canvasBg: "#0B0305",
    panelBase: "#160509",
    crimson: "#C1122C",
    crimsonBright: "#E82342",
    gold: "#F2CD7C",
    cream: "#F6EEE4",
    muted: "rgba(246, 238, 228, 0.58)",
  },
} as const;

type PanelRecord = {
  mesh: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshBasicMaterial>;
  material: THREE.MeshBasicMaterial;
  texture: THREE.CanvasTexture;
  eventIndex: number; // maps back to props.events index
  slotIndex: number;
  baseAngle: number;
  baseY: number;
};

function canUseWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Generates a high-DPI editorial CanvasTexture for a curved cylinder panel.
 * If an optional image URL is provided, it draws the cover-cropped photo
 * tinted softly into the Love For Code dark palette, with crisp registration marks.
 */
function paintPanelCanvas(
  canvas: HTMLCanvasElement,
  event: HelixTimelineEvent,
  displayNumber: string,
  img?: HTMLImageElement | null
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, w, h);

  // Dark editorial base gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#21070E");
  bg.addColorStop(0.55, "#120307");
  bg.addColorStop(1, "#0B0305");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Cover-cropped background photo (if loaded)
  if (img && img.naturalWidth > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    if (imgRatio > canvasRatio) {
      sw = img.naturalHeight * canvasRatio;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / canvasRatio;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.save();
    ctx.globalAlpha = 0.72;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    ctx.restore();

    // Soft crimson / dark vignette grade matching LFC dark palette
    const tint = ctx.createLinearGradient(0, 0, w, h);
    tint.addColorStop(0, "rgba(11, 3, 5, 0.78)");
    tint.addColorStop(0.45, "rgba(193, 18, 44, 0.22)");
    tint.addColorStop(1, "rgba(11, 3, 5, 0.88)");
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, w, h);
  } else {
    // Subtle diagonal light glow when no image is passed
    const rad = ctx.createRadialGradient(w * 0.78, h * 0.2, 20, w * 0.78, h * 0.2, w * 0.55);
    rad.addColorStop(0, "rgba(232, 35, 66, 0.32)");
    rad.addColorStop(1, "rgba(11, 3, 5, 0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }

  // Subtle architectural grid lines inside the panel
  ctx.strokeStyle = "rgba(246, 238, 228, 0.06)";
  ctx.lineWidth = 1;
  for (let x = 128; x < w; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Crisp top & bottom hairline accents
  ctx.strokeStyle = "rgba(242, 205, 124, 0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  // Small crimson accent bar top-left
  ctx.fillStyle = HELIX_CONFIG.colors.crimsonBright;
  ctx.fillRect(36, 36, 44, 4);

  const uiFont =
    getComputedStyle(document.body).fontFamily || "Archivo, sans-serif";

  // Subtle index + date watermark inside canvas (primary crisp copy lives in 2D HTML overlay)
  ctx.fillStyle = HELIX_CONFIG.colors.gold;
  ctx.font = `600 21px ${uiFont}`;
  ctx.textBaseline = "top";
  ctx.fillText(`${displayNumber}  ·  ${event.date.toUpperCase()}`, 96, 28);

  // Large muted editorial title along bottom edge
  ctx.fillStyle = "rgba(246, 238, 228, 0.94)";
  ctx.font = `800 62px ${uiFont}`;
  ctx.textBaseline = "bottom";
  ctx.fillText(event.title.toUpperCase(), 36, h - 34, w - 72);

  // Top-right corner phase label
  ctx.fillStyle = "rgba(246, 238, 228, 0.56)";
  ctx.font = `600 18px ${uiFont}`;
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(event.phase.toUpperCase(), w - 36, 30);
  ctx.textAlign = "left";
}

function createFallbackVerticalList(events: HelixTimelineEvent[]) {
  return (
    <div className="helix-fallback">
      {events.map((event, idx) => (
        <article key={`${event.phase}-${idx}`} className="helix-fallback-row">
          <span className="helix-fallback-index">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <div className="helix-fallback-meta">
            <span className="helix-fallback-phase">{event.phase}</span>
            <span className="helix-fallback-date">{event.date}</span>
          </div>
          <div className="helix-fallback-copy">
            <h3>{event.title}</h3>
            <p>{event.desc}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HelixTimeline({
  events,
  className = "",
}: {
  events: HelixTimelineEvent[];
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  const [webglOk, setWebglOk] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Imperative target progress ref so buttons, clicks, touch drag, and ScrollTrigger stay in sync
  const targetProgressRef = useRef(0);
  const activeIndexRef = useRef(0);
  const panelCountRef = useRef(events.length);

  // Render each timeline event strictly once in chronological order
  const slots = useMemo(() => {
    return events.map((event, i) => ({
      slotIndex: i,
      eventIndex: i,
      event,
    }));
  }, [events]);

  useEffect(() => {
    setWebglOk(canUseWebGL());
    const mq = window.matchMedia("(max-width: 900px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    panelCountRef.current = slots.length;
  }, [slots.length]);

  useEffect(() => {
    if (!webglOk || !slots.length) return;
    const host = canvasHostRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!host || !stage || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileView = window.matchMedia("(max-width: 900px)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lowPower = mobileView || coarsePointer;
    // Ambient drift and pointer parallax are costly and less useful on touch devices
    const enableAmbient = !reduced && !coarsePointer;
    const enableParallax = !reduced && !coarsePointer;

    const radius = mobileView ? HELIX_CONFIG.radiusMobile : HELIX_CONFIG.radiusDesktop;
    const panelHeight = mobileView
      ? HELIX_CONFIG.panelHeightMobile
      : HELIX_CONFIG.panelHeightDesktop;
    const thetaLength = mobileView
      ? HELIX_CONFIG.thetaLengthMobile
      : HELIX_CONFIG.thetaLengthDesktop;
    const radialSegments = mobileView ? 22 : 40;
    const camZ = mobileView ? HELIX_CONFIG.cameraZMobile : HELIX_CONFIG.cameraZDesktop;

    // Renderer
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !coarsePointer,
        alpha: true,
        powerPreference: coarsePointer ? "default" : "high-performance",
      });
    } catch {
      setWebglOk(false);
      return;
    }

    // Cap DPR lower on phones/coarse pointers to save fill rate and battery
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
    renderer.setSize(host.clientWidth || 1, host.clientHeight || 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      HELIX_CONFIG.fov,
      (host.clientWidth || 1) / Math.max(host.clientHeight || 1, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, camZ);

    // Helix Group
    const helixGroup = new THREE.Group();
    scene.add(helixGroup);

    // Subtle central hairline cylindrical rail (quiet architectural anchor)
    const railHeight = (slots.length + 2) * HELIX_CONFIG.helixPitch;
    const railGeo = new THREE.CylinderGeometry(0.018, 0.018, railHeight, 12);
    const railMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#F2CD7C"),
      transparent: true,
      opacity: 0.14,
    });
    const railMesh = new THREE.Mesh(railGeo, railMat);
    railMesh.position.y = -((slots.length - 1) * HELIX_CONFIG.helixPitch) / 2;
    helixGroup.add(railMesh);

    // Shared curved cylinder segment geometry (thetaStart centered on +Z face)
    const panelGeo = new THREE.CylinderGeometry(
      radius,
      radius,
      panelHeight,
      radialSegments,
      1,
      true,
      -thetaLength / 2,
      thetaLength
    );

    const imageCache = new Map<string, HTMLImageElement>();
    const panels: PanelRecord[] = [];
    const pickables: THREE.Mesh[] = [];

    slots.forEach((slot) => {
      const canvas = document.createElement("canvas");
      canvas.width = mobileView ? 768 : 1024;
      canvas.height = mobileView ? 288 : 384;
      const numLabel = String(slot.eventIndex + 1).padStart(2, "0");

      paintPanelCanvas(canvas, slot.event, numLabel, null);

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(
        mobileView ? 2 : 4,
        renderer.capabilities.getMaxAnisotropy()
      );

      // Lazy-load optional photo and repaint texture cleanly
      if (slot.event.image) {
        const src = slot.event.image;
        const existing = imageCache.get(src);
        if (existing && existing.complete) {
          paintPanelCanvas(canvas, slot.event, numLabel, existing);
          texture.needsUpdate = true;
        } else {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => {
            imageCache.set(src, img);
            paintPanelCanvas(canvas, slot.event, numLabel, img);
            texture.needsUpdate = true;
          };
          img.src = src;
        }
      }

      const material = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(panelGeo, material);
      const baseAngle = slot.slotIndex * HELIX_CONFIG.angleStep;
      const baseY = -slot.slotIndex * HELIX_CONFIG.helixPitch;
      mesh.rotation.y = baseAngle;
      mesh.position.y = baseY;
      mesh.userData = { slotIndex: slot.slotIndex, eventIndex: slot.eventIndex };

      helixGroup.add(mesh);
      pickables.push(mesh);
      panels.push({
        mesh,
        material,
        texture,
        eventIndex: slot.eventIndex,
        slotIndex: slot.slotIndex,
        baseAngle,
        baseY,
      });
    });

    // Interaction State
    let currentProgress = targetProgressRef.current;
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    // Desktop ScrollTrigger scrub (smoothly integrated with Lenis)
    let st: ScrollTrigger | null = null;
    if (!mobileView) {
      st = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.15,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
        },
      });
    }

    // Raycaster click-to-focus
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let dragStartX = 0;
    let dragMoved = false;
    let dragging = false;
    let dragProgressStart = 0;

    const focusSlot = (slotIdx: number) => {
      const denom = Math.max(1, slots.length - 1);
      const nextP = THREE.MathUtils.clamp(slotIdx / denom, 0, 1);
      targetProgressRef.current = nextP;

      if (!mobileView && st) {
        const scrollDest = st.start + nextP * (st.end - st.start);
        if (window.__lfcLenis) {
          window.__lfcLenis.scrollTo(scrollDest, { duration: 0.9 });
        } else {
          window.scrollTo({ top: scrollDest, behavior: "smooth" });
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = mobileView;
      dragStartX = e.clientX;
      dragMoved = false;
      dragProgressStart = targetProgressRef.current;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      if (enableParallax && rect.width > 0 && rect.height > 0) {
        mouseTargetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseTargetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (Math.abs(e.clientX - dragStartX) > 6) dragMoved = true;

      if (dragging && mobileView) {
        const delta = (dragStartX - e.clientX) / Math.max(rect.width * 1.15, 260);
        targetProgressRef.current = THREE.MathUtils.clamp(
          dragProgressStart + delta,
          0,
          1
        );
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      if (dragMoved) return;
      const rect = host.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(pickables, false);
      if (hits.length > 0) {
        const hitSlot = hits[0].object.userData?.slotIndex;
        if (typeof hitSlot === "number") focusSlot(hitSlot);
      }
    };

    const onPointerLeave = () => {
      dragging = false;
      mouseTargetX = 0;
      mouseTargetY = 0;
    };

    // Resize handling
    const ro = new ResizeObserver(() => {
      const width = host.clientWidth || 1;
      const height = host.clientHeight || 1;
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });
    ro.observe(host);

    // Render loop
    const totalRot = (slots.length - 1) * HELIX_CONFIG.angleStep;
    const totalY = (slots.length - 1) * HELIX_CONFIG.helixPitch;

    const renderFrame = (now: number) => {
      rafId = requestAnimationFrame(renderFrame);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const lerpFactor = reduced ? 0.35 : HELIX_CONFIG.damping;
      currentProgress += (targetProgressRef.current - currentProgress) * lerpFactor;

      const driftYaw = enableAmbient
        ? Math.sin(elapsed * HELIX_CONFIG.idleDriftSpeed) * HELIX_CONFIG.idleDriftAmp
        : 0;
      const driftY = enableAmbient
        ? Math.cos(elapsed * HELIX_CONFIG.idleDriftSpeed * 0.7) * 0.04
        : 0;

      // Rotate and lift the entire helix so active panel sits dead-center in front of camera
      const groupRotY = -currentProgress * totalRot + driftYaw;
      const groupPosY = currentProgress * totalY + driftY;
      helixGroup.rotation.y = groupRotY;
      helixGroup.position.y = groupPosY;

      // Mouse parallax (desktop fine pointers only)
      if (enableParallax) {
        mouseX += (mouseTargetX - mouseX) * 0.06;
        mouseY += (mouseTargetY - mouseY) * 0.06;
      }
      camera.position.x = enableParallax ? mouseX * HELIX_CONFIG.mouseParallaxX : 0;
      camera.position.y = enableParallax ? -mouseY * HELIX_CONFIG.mouseParallaxY : 0;
      camera.lookAt(0, 0, 0);

      // Determine nearest front-facing panel & modulate opacity/scale
      let bestSlot = 0;
      let bestScore = -Infinity;

      for (const p of panels) {
        const worldAngle = p.baseAngle + groupRotY;
        const facing = Math.cos(worldAngle); // 1 = front center, -1 = directly behind
        const worldY = p.baseY + groupPosY;
        const yDist = Math.abs(worldY);
        const closeness = Math.max(0, 1 - yDist / (HELIX_CONFIG.helixPitch * 2.1));

        // Combine facing + vertical proximity so only the center hero panel lights up
        const score = facing * 0.6 + closeness * 0.85;
        if (score > bestScore) {
          bestScore = score;
          bestSlot = p.slotIndex;
        }

        const isFront = facing > 0.1;
        const targetOpacity = isFront
          ? THREE.MathUtils.lerp(HELIX_CONFIG.inactiveOpacity, 1, Math.pow(closeness, 1.4))
          : HELIX_CONFIG.backOpacity * Math.max(0.35, closeness);
        const targetScale = 1 + (HELIX_CONFIG.activeScale - 1) * Math.pow(closeness, 2.2) * Math.max(0, facing);

        p.material.opacity += (targetOpacity - p.material.opacity) * 0.12;
        const s = p.mesh.scale.x + (targetScale - p.mesh.scale.x) * 0.12;
        p.mesh.scale.set(s, s, s);
      }

      const nextEventIdx = slots[bestSlot]?.eventIndex ?? 0;
      if (nextEventIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextEventIdx;
        setActiveIndex(nextEventIdx);
      }

      renderer.render(scene, camera);
    };

    const startLoop = () => {
      if (rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    };
    const stopLoop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    // Stop the render loop entirely while the timeline is off-screen
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) startLoop();
        else stopLoop();
      },
      { threshold: 0.02 }
    );
    io.observe(stage);
    startLoop();

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointerleave", onPointerLeave);

    return () => {
      stopLoop();
      st?.kill();
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", onPointerUp);
      host.removeEventListener("pointerleave", onPointerLeave);

      panels.forEach((p) => {
        p.texture.dispose();
        p.material.dispose();
      });
      panelGeo.dispose();
      railGeo.dispose();
      railMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [slots, webglOk]);

  const stepBy = (dir: -1 | 1) => {
    const count = Math.max(1, panelCountRef.current);
    const nextRaw = Math.round(targetProgressRef.current * (count - 1)) + dir;
    const clamped = THREE.MathUtils.clamp(nextRaw, 0, count - 1);
    const nextP = clamped / Math.max(1, count - 1);
    targetProgressRef.current = nextP;

    if (!isMobile && trackRef.current) {
      const rect = trackRef.current.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const trackScrollable = Math.max(0, trackRef.current.offsetHeight - window.innerHeight);
      const dest = trackTop + nextP * trackScrollable;
      if (window.__lfcLenis) {
        window.__lfcLenis.scrollTo(dest, { duration: 0.75 });
      } else {
        window.scrollTo({ top: dest, behavior: "smooth" });
      }
    }
  };

  if (!events.length) return null;
  if (!webglOk) return createFallbackVerticalList(events);

  const activeEvent = events[activeIndex] ?? events[0];
  const progressLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    events.length
  ).padStart(2, "0")}`;

  return (
    <div
      ref={trackRef}
      className={`helix-track ${isMobile ? "is-mobile" : ""} ${className}`.trim()}
    >
      <div ref={stageRef} className="helix-stage">
        {/* Quiet dark architectural dot-grid + radial vignette */}
        <div className="helix-bg-grid" aria-hidden="true" />
        <div className="helix-vignette" aria-hidden="true" />

        {/* Three.js Canvas Mount */}
        <div
          ref={canvasHostRef}
          className="helix-canvas-host"
          aria-label="Interactive 3D cylindrical timeline ribbon"
        />

        {/* Crisp 2D HTML Overlay for Active Event Details */}
        <div className="helix-overlay">
          <div className="helix-overlay-card" aria-live="polite">
            <div className="helix-overlay-top">
              <span className="helix-pill">{activeEvent.phase}</span>
              <span className="helix-date">{activeEvent.date}</span>
            </div>
            <h3 className="helix-title">{activeEvent.title}</h3>
            <p className="helix-desc">{activeEvent.desc}</p>
          </div>

          <div className="helix-controls">
            <span className="helix-progress tabular">{progressLabel}</span>
            <div className="helix-nav-btns">
              <button
                type="button"
                className="circle-btn"
                aria-label="Previous timeline phase"
                onClick={() => stepBy(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="circle-btn"
                aria-label="Next timeline phase"
                onClick={() => stepBy(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="helix-hint" aria-hidden="true">
          {isMobile ? "Swipe to orbit" : "Scroll to orbit"}
        </div>
      </div>
    </div>
  );
}
