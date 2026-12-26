"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { hero, process as workSteps } from "@/lib/data/content";
import { Roll } from "@/components/motion/Roll";

/**
 * The opening, played by scrolling. The section holds the screen for several
 * scroll-lengths while one object, a phone playing a real CatalogFlow video,
 * moves through four scenes: the wordmark, a line of giant type passing behind
 * it, then the drafting table, where an ink circle is drawn around it, stamped
 * at each step, while the steps are ticked off on a card.
 *
 * The 3D is Three.js, loaded only here. With motion reduced, or no WebGL, the
 * section is shown still and complete, with the phone as a plain picture.
 */

const STEPS = workSteps.slice(0, 4);
const STAMPS = ["Talk", "Scope", "Build", "Launch"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };
/** Where the phone is at each point of the scroll; between them it moves smoothly. */
const POSES: [number, Pose][] = [
  [0.0, { x: 0, y: -0.05, z: 0, rx: 0.06, ry: -0.42, rz: 0.02, s: 1 }],
  [0.2, { x: 0, y: 0.02, z: 0.2, rx: 0.04, ry: 0.5, rz: -0.02, s: 1.04 }],
  [0.52, { x: 0, y: 0, z: 0.4, rx: 0.08, ry: 0.5 + Math.PI * 2, rz: 0, s: 1.08 }],
  [0.66, { x: 0.38, y: -0.12, z: -0.2, rx: -1.22, ry: 0.5 + Math.PI * 2, rz: 0.5, s: 0.8 }],
  [1.0, { x: 0.38, y: -0.12, z: -0.2, rx: -1.22, ry: 0.5 + Math.PI * 2 + 0.35, rz: 0.5, s: 0.8 }],
];
function poseAt(p: number): Pose {
  for (let i = 0; i < POSES.length - 1; i++) {
    const [a, A] = POSES[i]!;
    const [b, B] = POSES[i + 1]!;
    if (p <= b) {
      const t = ease(seg(p, a, b));
      return { x: mix(A.x, B.x, t), y: mix(A.y, B.y, t), z: mix(A.z, B.z, t), rx: mix(A.rx, B.rx, t), ry: mix(A.ry, B.ry, t), rz: mix(A.rz, B.rz, t), s: mix(A.s, B.s, t) };
    }
  }
  return POSES[POSES.length - 1]![1];
}

export function Stage() {
  const stage = useRef<HTMLElement>(null);
  const canvasBox = useRef<HTMLDivElement>(null);
  const ink = useRef<SVGPathElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const root = stage.current;
    const box = canvasBox.current;
    if (!root || !box || !document.documentElement.classList.contains("motion")) return;
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;

    let disposed = false;
    let frame = 0;
    let visible = false;
    let progress = 0;
    const shown = { ...POSES[0]![1] };
    let cleanup = () => {};

    // Stamps sit at points along the ink path.
    const path = ink.current;
    const stampEls = Array.from(root.querySelectorAll<HTMLElement>(".stg-stamp"));
    if (path) {
      const len = path.getTotalLength();
      const fr = [0.14, 0.38, 0.62, 0.86];
      stampEls.forEach((el, i) => {
        const pt = path.getPointAtLength(len * fr[i]!);
        el.style.setProperty("--sx", `${(pt.x / 1000) * 100}%`);
        el.style.setProperty("--sy", `${(pt.y / 600) * 100}%`);
        el.dataset.at = String(fr[i]);
      });
    }
    const rows = Array.from(root.querySelectorAll<HTMLElement>(".stg-row"));
    const captions = Array.from(root.querySelectorAll<HTMLElement>(".stg-caption"));

    const measure = () => {
      const r = root.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      progress = clamp(-r.top / (span || 1));
      root.style.setProperty("--sp", progress.toFixed(4));
      // Ink and stamps, scenes, checklist.
      const draw = ease(seg(progress, 0.62, 0.96));
      path?.style.setProperty("stroke-dashoffset", String(1 - draw));
      path?.style.setProperty("opacity", draw > 0.002 ? "0.88" : "0");
      stampEls.forEach((el) => el.classList.toggle("on", draw >= Number(el.dataset.at)));
      const step = progress < 0.62 ? -1 : Math.min(STEPS.length - 1, Math.floor(seg(progress, 0.62, 0.98) * STEPS.length));
      rows.forEach((row, i) => {
        row.classList.toggle("done", i < step || (i === step && progress > 0.97));
        row.classList.toggle("now", i === step);
      });
      captions.forEach((c, i) => c.classList.toggle("on", i === step));
      root.dataset.scene = progress < 0.2 ? "hero" : progress < 0.58 ? "marquee" : "table";
    };

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.5 : 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      box.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
      camera.position.set(0, 0.1, 8);

      scene.add(new THREE.HemisphereLight(0xf4f7f1, 0x30463a, 1.6));
      const sun = new THREE.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-3, 5, 4);
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      sun.shadow.camera.left = -4;
      sun.shadow.camera.right = 4;
      sun.shadow.camera.top = 4;
      sun.shadow.camera.bottom = -4;
      sun.shadow.radius = 6;
      scene.add(sun);

      const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.13 }));
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -1.08;
      ground.receiveShadow = true;
      scene.add(ground);

      // The phone: a rounded body, the screen playing CatalogFlow, the mark on the back.
      const phone = new THREE.Group();
      const W = 1.02, H = 2.08, D = 0.12;
      const body = new THREE.Mesh(
        new RoundedBoxGeometry(W, H, D, 6, 0.14),
        new THREE.MeshStandardMaterial({ color: 0x0c1a13, roughness: 0.38, metalness: 0.35 })
      );
      body.castShadow = true;
      phone.add(body);

      const v = video.current!;
      v.play().catch(() => {});
      const vt = new THREE.VideoTexture(v);
      vt.colorSpace = THREE.SRGBColorSpace;
      const screenW = W - 0.09, screenH = H - 0.1;
      const cover = screenW / screenH / (9 / 16);
      vt.repeat.set(cover, 1);
      vt.offset.set((1 - cover) / 2, 0);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), new THREE.MeshBasicMaterial({ map: vt, toneMapped: false }));
      screen.position.z = D / 2 + 0.002;
      phone.add(screen);

      const markCanvas = document.createElement("canvas");
      markCanvas.width = markCanvas.height = 256;
      const g = markCanvas.getContext("2d")!;
      g.fillStyle = "#0c1a13";
      g.fillRect(0, 0, 256, 256);
      g.strokeStyle = "#f1f3ee";
      g.lineWidth = 34;
      g.beginPath();
      g.arc(118, 128, 62, Math.PI * 0.27, Math.PI * 1.73);
      g.stroke();
      g.fillStyle = "#cff27a";
      g.fillRect(150, 110, 54, 36);
      const markTex = new THREE.CanvasTexture(markCanvas);
      markTex.colorSpace = THREE.SRGBColorSpace;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: markTex, transparent: true }));
      back.position.set(0, 0.35, -D / 2 - 0.002);
      back.rotation.y = Math.PI;
      phone.add(back);

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 32), new THREE.MeshStandardMaterial({ color: 0x050b08, roughness: 0.2, metalness: 0.8 }));
      lens.rotation.x = Math.PI / 2;
      lens.position.set(-0.3, 0.82, -D / 2 - 0.012);
      phone.add(lens);
      scene.add(phone);

      const resize = () => {
        const w = box.clientWidth, h = box.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w < 700 ? 10.5 : 8;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const loop = () => {
        measure();
        const target = poseAt(progress);
        // Follow the scroll with a little weight, like an object being handled.
        const k = 0.12;
        (Object.keys(shown) as (keyof Pose)[]).forEach((key) => (shown[key] += (target[key] - shown[key]) * k));
        phone.position.set(shown.x, shown.y, shown.z);
        phone.rotation.set(shown.rx, shown.ry, shown.rz);
        phone.scale.setScalar(shown.s);
        phone.position.y += Math.sin(performance.now() / 1400) * 0.015 * (1 - seg(progress, 0.55, 0.66));
        renderer.render(scene, camera);
        if (visible) frame = requestAnimationFrame(loop);
      };

      const io = new IntersectionObserver(([e]) => {
        visible = Boolean(e?.isIntersecting);
        cancelAnimationFrame(frame);
        if (visible) {
          v.play().catch(() => {});
          frame = requestAnimationFrame(loop);
        } else v.pause();
      });
      io.observe(root);
      root.classList.add("live");

      cleanup = () => {
        io.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        renderer.dispose();
        vt.dispose();
        markTex.dispose();
        renderer.domElement.remove();
        root.classList.remove("live");
      };
    })();

    measure();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const marquee = "We build the software your business runs on —";

  return (
    <section ref={stage} className="stage" data-scene="hero" aria-labelledby="stage-h">
      <div className="stg-pin">
        <div className="stg-grid" aria-hidden="true" />

        <div className="stg-word" aria-hidden="true">
          Code-Craftie
        </div>
        <div className="stg-specs stg-specs-l" aria-hidden="true">
          <span>Software studio</span>
          <span>Lagos, Nigeria</span>
        </div>
        <div className="stg-specs stg-specs-r" aria-hidden="true">
          <span>Web · mobile · business systems</span>
          <span>Built, shipped, kept running</span>
        </div>

        <div className="stg-marquee" aria-hidden="true">
          <span>{marquee}</span>
          <span>{marquee}</span>
        </div>

        <h2 className="stg-title" aria-hidden="true">
          How we work
        </h2>

        <svg className="stg-ink" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <filter id="stg-brush">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
              <feDisplacementMap in="SourceGraphic" scale="5" />
            </filter>
          </defs>
          <path
            ref={ink}
            d="M520 545 C 280 545 150 450 150 330 C 150 190 330 110 560 110 C 790 110 900 205 900 320 C 900 450 760 540 590 548"
            pathLength={1}
          />
        </svg>
        {STAMPS.map((s) => (
          <span key={s} className="stg-stamp" aria-hidden="true">
            {s}
          </span>
        ))}

        <div ref={canvasBox} className="stg-canvas" aria-hidden="true" />
        <div className="stg-still" aria-hidden="true">
          <video
            ref={video}
            src="/work/catalogflow/amara-leather-flash-sale.mp4"
            poster="/work/catalogflow/amara-leather-flash-sale.jpg"
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            crossOrigin="anonymous"
          />
        </div>

        <div className="stg-intro">
          <h1 id="stage-h">{hero.title}</h1>
          <p className="stg-sub">{hero.sub}</p>
          <div className="actions">
            <Link className="btn btn-primary" href="/start">
              <Roll>{hero.primary}</Roll>
            </Link>
            <Link className="btn btn-secondary" href="/work">
              <Roll>{hero.secondary}</Roll>
            </Link>
          </div>
        </div>

        <div className="stg-card" aria-label="How a project runs">
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title} className="stg-row">
                <span className="stg-no">{String(i + 1).padStart(2, "0")}</span>
                <span className="stg-name">{s.title}</span>
                <svg className="stg-tick" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" />
                  <path d="M6 12.5 L10.5 17 L18.5 6.5" pathLength={1} />
                </svg>
              </li>
            ))}
          </ol>
        </div>
        <div className="stg-captions">
          {STEPS.map((s) => (
            <p key={s.title} className="stg-caption">
              {s.text}
            </p>
          ))}
        </div>

        <div className="stg-hint" aria-hidden="true">
          Scroll
        </div>
      </div>
    </section>
  );
}
