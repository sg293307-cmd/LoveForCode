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
  canvas: HTMLCanvasElement;
  eventIndex: number; // maps back to props.events index
  slotIndex: number;
  baseAngle: number;
  baseY: number;
};

function hashString(value: string) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededRandom(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawGrain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  rand: () => number,
  count: number,
  light: number,
  dark: number
) {
  for (let i = 0; i < count; i++) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    const len = 0.7 + rand() * 2.2;
    const isLight = rand() > 0.52;
    ctx.fillStyle = isLight
      ? `rgba(255, 248, 238, ${light * (0.35 + rand() * 0.65)})`
      : `rgba(42, 17, 22, ${dark * (0.35 + rand() * 0.65)})`;
    ctx.fillRect(px, py, len, 0.7 + rand() * 0.8);
  }
}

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
 * Follows the reference card: textured maroon frame, cream rounded paper card,
 * and an oversized condensed title filled with a dark photographic collage.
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

  const seed = hashString(`${displayNumber}-${event.title}-${event.phase}`);
  const rand = seededRandom(seed);

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Outer rounded maroon card frame
  const outerR = Math.round(h * 0.095);
  roundedRectPath(ctx, 1.5, 1.5, w - 3, h - 3, outerR);
  ctx.save();
  ctx.clip();

  const outerGrad = ctx.createLinearGradient(0, 0, w, h);
  outerGrad.addColorStop(0, "#5a141d");
  outerGrad.addColorStop(0.5, "#4a0f17");
  outerGrad.addColorStop(1, "#32080e");
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, w, h);

  const outerGlow = ctx.createRadialGradient(
    w * 0.5,
    h * 0.42,
    10,
    w * 0.5,
    h * 0.5,
    w * 0.62
  );
  outerGlow.addColorStop(0, "rgba(255, 176, 170, 0.1)");
  outerGlow.addColorStop(0.55, "rgba(80, 12, 22, 0.04)");
  outerGlow.addColorStop(1, "rgba(15, 2, 5, 0.4)");
  ctx.fillStyle = outerGlow;
  ctx.fillRect(0, 0, w, h);

  // Maroon paper grain
  drawGrain(ctx, 0, 0, w, h, rand, 1700, 0.09, 0.26);

  // Inner cream paper card (matching reference margins)
  const cardX = w * 0.044;
  const cardY = h * 0.165;
  const cardW = w - cardX * 2;
  const cardH = h - cardY * 2;
  const cardR = Math.max(16, h * 0.068);

  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.38)";
  ctx.shadowBlur = w * 0.02;
  ctx.shadowOffsetY = w * 0.008;
  roundedRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.fillStyle = "#ede4d5";
  ctx.fill();
  ctx.restore();

  // Cream paper surface + fiber grain
  ctx.save();
  roundedRectPath(ctx, cardX, cardY, cardW, cardH, cardR);
  ctx.clip();
  const paperGrad = ctx.createLinearGradient(cardX, cardY, w - cardX, cardY + cardH);
  paperGrad.addColorStop(0, "#f3eadc");
  paperGrad.addColorStop(0.55, "#ede3d3");
  paperGrad.addColorStop(1, "#e4d9c7");
  ctx.fillStyle = paperGrad;
  ctx.fillRect(cardX, cardY, cardW, cardH);
  drawGrain(ctx, cardX, cardY, cardW, cardH, rand, 900, 0.32, 0.05);
  ctx.restore();

  ctx.restore(); // outer rounded clip

  // Build the giant title as an offscreen mask, then fill it with dark collage texture
  const title = event.title.toUpperCase();
  const uiFont =
    getComputedStyle(document.body).fontFamily || "Archivo, sans-serif";
  const mask = document.createElement("canvas");
  mask.width = w;
  mask.height = h;
  const mctx = mask.getContext("2d");

  if (mctx) {
    const fontSize = Math.round(h * 0.315);
    mctx.font = `900 ${fontSize}px ${uiFont}`;
    mctx.textAlign = "center";
    mctx.textBaseline = "middle";

    const measured = Math.max(1, mctx.measureText(title).width);
    const maxTextW = cardW * 0.905;
    const scaleX = Math.min(1, maxTextW / measured);
    const cx = w / 2;
    const cy = cardY + cardH * 0.515;

    mctx.save();
    mctx.translate(cx, cy);
    mctx.scale(scaleX, 1);
    mctx.fillStyle = "#ffffff";
    mctx.fillText(title, 0, 0);
    mctx.restore();

    // Fill title glyphs with dark grayscale collage (photo if ready, otherwise textured charcoal)
    mctx.save();
    mctx.globalCompositeOperation = "source-in";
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
      mctx.filter = "grayscale(1) contrast(1.3) brightness(0.52)";
      mctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      mctx.filter = "none";
    } else {
      const charGrad = mctx.createLinearGradient(cardX, cardY, w - cardX, cardY + cardH);
      charGrad.addColorStop(0, "#171314");
      charGrad.addColorStop(0.32, "#343031");
      charGrad.addColorStop(0.54, "#1b1718");
      charGrad.addColorStop(0.76, "#2e2a2b");
      charGrad.addColorStop(1, "#141112");
      mctx.fillStyle = charGrad;
      mctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) {
        mctx.fillStyle = `rgba(230, 224, 218, ${0.05 + rand() * 0.12})`;
        mctx.save();
        mctx.translate(rand() * w, cardY + rand() * cardH);
        mctx.rotate((rand() - 0.5) * 0.8);
        mctx.fillRect(0, 0, 16 + rand() * 120, 1 + rand() * 5);
        mctx.restore();
      }
    }
    mctx.restore();

    // Unifying depth wash + code marks clipped inside the letters
    mctx.save();
    mctx.globalCompositeOperation = "source-atop";
    const wash = mctx.createLinearGradient(0, cardY, 0, cardY + cardH);
    wash.addColorStop(0, "rgba(255, 250, 242, 0.06)");
    wash.addColorStop(0.5, "rgba(22, 16, 17, 0.1)");
    wash.addColorStop(1, "rgba(8, 5, 6, 0.28)");
    mctx.fillStyle = wash;
    mctx.fillRect(0, 0, w, h);

    const marks = ["</>", "{ }", "01", ";", "=>", "[ ]", "//", "&&", "</>", "{ }"];
    mctx.font = `700 ${Math.round(fontSize * 0.44)}px ${uiFont}`;
    mctx.textAlign = "center";
    mctx.textBaseline = "middle";
    for (let i = 0; i < 10; i++) {
      const mx = w * 0.12 + rand() * w * 0.76;
      const my = cardY + cardH * (0.36 + rand() * 0.28);
      const mark = marks[Math.floor(rand() * marks.length)];
      mctx.save();
      mctx.translate(mx, my);
      mctx.rotate((rand() - 0.5) * 0.32);
      mctx.fillStyle = `rgba(236, 230, 222, ${0.18 + rand() * 0.22})`;
      mctx.fillText(mark, 0, 0);
      mctx.restore();
    }
    mctx.restore();

    ctx.drawImage(mask, 0, 0);
  }

  ctx.restore();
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
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglOk(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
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
    let disposed = false;

    slots.forEach((slot) => {
      const canvas = document.createElement("canvas");
      canvas.width = mobileView ? 768 : 1024;
      canvas.height = mobileView ? 288 : 384;
      const numLabel = String(slot.eventIndex + 1).padStart(2, "0");

      paintPanelCanvas(canvas, slot.event, numLabel, null);

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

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
            if (disposed) return;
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
        canvas,
        eventIndex: slot.eventIndex,
        slotIndex: slot.slotIndex,
        baseAngle,
        baseY,
      });
    });

    // Repaint once webfont metrics are available so canvas title fitting is exact
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (disposed) return;
        panels.forEach((panel) => {
          const slot = slots[panel.slotIndex];
          if (!slot) return;
          const src = slot.event.image;
          const img = src ? imageCache.get(src) ?? null : null;
          const numLabel = String(panel.eventIndex + 1).padStart(2, "0");
          paintPanelCanvas(panel.canvas, slot.event, numLabel, img);
          panel.texture.needsUpdate = true;
        });
      });
    }

    // Interaction State
    let currentProgress = targetProgressRef.current;
    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let inView = true;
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
      if (rect.width > 0 && rect.height > 0) {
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

    // Pause rendering when off-screen
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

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
      if (!inView) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const lerpFactor = reduced ? 0.35 : HELIX_CONFIG.damping;
      currentProgress += (targetProgressRef.current - currentProgress) * lerpFactor;

      const driftYaw = reduced
        ? 0
        : Math.sin(elapsed * HELIX_CONFIG.idleDriftSpeed) * HELIX_CONFIG.idleDriftAmp;
      const driftY = reduced
        ? 0
        : Math.cos(elapsed * HELIX_CONFIG.idleDriftSpeed * 0.7) * 0.04;

      // Rotate and lift the entire helix so active panel sits dead-center in front of camera
      const groupRotY = -currentProgress * totalRot + driftYaw;
      const groupPosY = currentProgress * totalY + driftY;
      helixGroup.rotation.y = groupRotY;
      helixGroup.position.y = groupPosY;

      // Mouse parallax
      mouseX += (mouseTargetX - mouseX) * 0.06;
      mouseY += (mouseTargetY - mouseY) * 0.06;
      camera.position.x = mouseX * (reduced ? 0 : HELIX_CONFIG.mouseParallaxX);
      camera.position.y = -mouseY * (reduced ? 0 : HELIX_CONFIG.mouseParallaxY);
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

    rafId = requestAnimationFrame(renderFrame);

    host.addEventListener("pointerdown", onPointerDown);
    host.addEventListener("pointermove", onPointerMove);
    host.addEventListener("pointerup", onPointerUp);
    host.addEventListener("pointerleave", onPointerLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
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
