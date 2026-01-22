"use client";

import { useEffect, useLayoutEffect, useRef, useMemo, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

/* ------------------------------------------------------------------
   COLOR DEFINITIONS (Original)
------------------------------------------------------------------ */
const COLORS = {
  background: "#070B12",
  oceanTexture: "https://unpkg.com/three-globe/example/img/earth-dark.jpg",
  atmosphere: "#FF8A00",
  hubPrimary: "#FF6A00",
  hubSecondary: "#FF9A2F",
};

/* ------------------------------------------------------------------
   SAFE WEBGL CHECK
------------------------------------------------------------------ */
function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------
   TECHNOLOGY CARD STACK (Optimized for 4K Visibility)
------------------------------------------------------------------ */
const TECHNOLOGY_CARDS = [
  { id: "iam", title: "Identity & Access Management", desc: "Zero Trust, IGA, PAM, CIAM" },
  { id: "ai", title: "Artificial Intelligence", desc: "Risk analytics & intelligent automation" },
  { id: "cloud", title: "Cloud & Mobility", desc: "Secure hybrid & multi-cloud access" },
  { id: "web", title: "Web Engineering", desc: "High-performance digital platforms" },
];

function TechnologyCardStack({ intervalMs = 2600 }) {
  const [cards, setCards] = useState(TECHNOLOGY_CARDS);
  const cardRefs = useRef([]);
  const [enabled, setEnabled] = useState(false);
  const [isOverlapping, setIsOverlapping] = useState(false);
  const stackRef = useRef(null);

  useEffect(() => {
    const update = () => setEnabled(window.innerWidth >= 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, intervalMs);
    return () => clearInterval(id);
  }, [enabled, intervalMs]);

  useLayoutEffect(() => {
    if (!enabled || !window.gsap) return;

    const checkOverlap = () => {
      const heading = document.getElementById("hero-heading");
      const stack = stackRef.current;
      if (!heading || !stack) return;
      const h = heading.getBoundingClientRect();
      const s = stack.getBoundingClientRect();
      setIsOverlapping(h.right > s.left - 40);
    };

    checkOverlap();
    window.addEventListener("resize", checkOverlap);

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      
      // Calculate responsive vertical offsets for overlap
      const offsetMultiplier = window.innerWidth > 2000 ? 20 : 10;
      const levitationHeight = window.innerWidth > 2000 ? 240 : 160;

      window.gsap.to(el, {
        y: isOverlapping ? (i * offsetMultiplier) + levitationHeight : i * offsetMultiplier,
        scale: 1 - i * 0.08,
        zIndex: 10 - i,
        boxShadow: `0 ${8 + i * 4}px ${18 + i * 6}px rgba(0,0,0,0.4)`,
        duration: 0.35,
        ease: "power2.out",
      });
    });

    return () => window.removeEventListener("resize", checkOverlap);
  }, [cards, enabled, isOverlapping]);

  if (!enabled) return null;

  return (
    <div 
      ref={stackRef} 
      className="absolute z-40 pointer-events-auto right-6 md:right-10 2xl:right-24 top-[calc(var(--nav-h,72px)+2rem)] 2xl:top-[calc(var(--nav-h,72px)+6rem)]"
    >
      {/* Container scales up for 4K screens */}
      <div className="relative h-28 w-44 lg:h-36 lg:w-52 2xl:h-56 2xl:w-80">
        {cards.map((c, i) => (
          <div
            key={c.id}
            ref={(el) => (cardRefs.current[i] = el)}
            className="absolute inset-0 rounded-xl border border-[#e87630]/25 bg-gradient-to-br from-[#140b05] via-slate-900 to-black p-4 2xl:p-8 flex flex-col justify-center"
          >
            <p className="text-[10px] 2xl:text-xs uppercase tracking-[0.25em] text-[#e87630] font-bold">Technology</p>
            <h4 className="mt-1 text-xs sm:text-sm 2xl:text-xl font-bold text-slate-100 leading-tight">{c.title}</h4>
            <p className="mt-1 2xl:mt-3 text-[11px] sm:text-xs 2xl:text-base text-slate-400 font-medium">{c.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   GLOBE INITIALIZER (With High-Res Stability Guards)
------------------------------------------------------------------ */
async function initGlobe({ container, BUSINESS_HUBS, setWebglError }) {
  let renderer, scene, camera, globe, frameId, controls;

  try {
    const { default: ThreeGlobe } = await import("three-globe");

    const width = window.innerWidth;
    const height = Math.max(window.innerHeight, 420);
    const vw = window.innerWidth;
    const isMobile = vw < 640;
    const isTablet = vw >= 640 && vw < 1024;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 4000);
    
    const updateCam = (w) => {
      if (w < 640) camera.position.set(0, 0, 520);
      else if (w < 1024) camera.position.set(0, 0, 620);
      else if (w < 1440) camera.position.set(0, 0, 680);
      else camera.position.set(0, 0, 820); 
    };
    updateCam(width);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    
    // STABILITY GUARD: Cap internal rendering resolution to prevent GPU overflow on 4K/5K
    const maxBufferWidth = 2560;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(pixelRatio);
    
    const renderScale = width > maxBufferWidth ? maxBufferWidth / width : 1;
    renderer.setSize(width * renderScale, height * renderScale, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = false;
    controls.autoRotateSpeed = isMobile ? 1.1 : isTablet ? 1.5 : 1.9;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    const EQUATOR = Math.PI / 2;
    controls.minPolarAngle = EQUATOR - 0.15;
    controls.maxPolarAngle = EQUATOR + 0.15;

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const directional = new THREE.DirectionalLight(0xffffff, 1);
    directional.position.set(5, 3, 5);
    scene.add(directional);

    const hq = BUSINESS_HUBS.find((h) => h.primary);
    const arcsData = BUSINESS_HUBS.filter((h) => !h.primary).map((h) => ({
      startLat: hq.lat, startLng: hq.lng, endLat: h.lat, endLng: h.lng,
    }));

    globe = new ThreeGlobe()
      .globeImageUrl(COLORS.oceanTexture)
      .showAtmosphere(true)
      .atmosphereColor(COLORS.atmosphere)
      .atmosphereAltitude(0.08)
      .pointsData(BUSINESS_HUBS)
      .pointLat((d) => d.lat)
      .pointLng((d) => d.lng)
      .pointAltitude(0)
      .pointRadius((d) => (d.primary ? 0.9 : 0.6))
      .pointColor((d) => (d.primary ? COLORS.hubPrimary : COLORS.hubSecondary))
      .ringsData(BUSINESS_HUBS.filter((d) => d.primary))
      .ringLat((d) => d.lat)
      .ringLng((d) => d.lng)
      .ringMaxRadius(3.5)
      .ringPropagationSpeed(1.6)
      .ringRepeatPeriod(1200)
      .ringColor(() => COLORS.hubPrimary)
      .arcsData(arcsData)
      .arcStartLat((d) => d.startLat)
      .arcStartLng((d) => d.startLng)
      .arcEndLat((d) => d.endLat)
      .arcEndLng((d) => d.endLng)
      .arcColor(() => ["rgba(255,138,0,0.15)", "rgba(255,138,0,0.95)"])
      .arcStroke(1)
      .arcAltitude(0.22)
      .arcDashLength(0.35)
      .arcDashGap(2)
      .arcDashAnimateTime(1800);

    const setScale = (w) => {
      let s;
      if (w < 640) s = Math.min(1.45, w / 380);
      else if (w >= 640 && w < 1024) s = Math.min(1.9, w / 520);
      else if (w >= 1024 && w < 1440) s = 2.1;
      else s = 2.5;
      globe.scale.set(s, s, s);
      return s;
    };

    const initialScale = setScale(width);
    globe.rotation.y = THREE.MathUtils.degToRad(-hq.lng + 8);
    scene.add(globe);

    if (window.gsap) {
      window.gsap.fromTo(globe.scale, { x: 0.01, y: 0.01, z: 0.01 }, {
        x: initialScale, y: initialScale, z: initialScale,
        duration: 1.4, ease: "expo.out",
        onComplete: () => { controls.autoRotate = true; }
      });
    } else {
      controls.autoRotate = true;
    }

    const animate = () => {
      if (controls) controls.update();
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const s = w > maxBufferWidth ? maxBufferWidth / w : 1;
      renderer.setSize(w * s, h * s, false);
      camera.aspect = w / h;
      updateCam(w);
      camera.updateProjectionMatrix();
      setScale(w);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      renderer.forceContextLoss();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  } catch (e) {
    console.error("Globe Stability Guard Error:", e);
    setWebglError(true);
  }
}

/* ------------------------------------------------------------------
   GLOBE PREVIEW (HERO SECTION)
------------------------------------------------------------------ */
export default function GlobePreview() {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);
  const [gsapReady, setGsapReady] = useState(false);

  const BUSINESS_HUBS = useMemo(() => [
    { name: "Visakhapatnam, India", lat: 17.6868, lng: 83.2185, primary: true },
    { name: "Bengaluru, India", lat: 12.9716, lng: 77.5946 },
    { name: "Mumbai, India", lat: 19.076, lng: 72.8777 },
    { name: "Delhi NCR, India", lat: 28.6139, lng: 77.209 },
    { name: "Singapore", lat: 1.3521, lng: 103.8198 },
    { name: "London, UK", lat: 51.5074, lng: -0.1278 },
    { name: "Frankfurt, Germany", lat: 50.1109, lng: 8.6821 },
    { name: "New York, USA", lat: 40.7128, lng: -74.006 },
    { name: "San Francisco, USA", lat: 37.7749, lng: -122.4194 },
    { name: "Sydney, Australia", lat: -33.8688, lng: 151.2093 },
  ], []);

  // Load GSAP from CDN to resolve build error
  useEffect(() => {
    if (window.gsap) {
      setGsapReady(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    script.async = true;
    script.onload = () => setGsapReady(true);
    document.head.appendChild(script);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !mountRef.current || !gsapReady) return;
    if (!isWebGLAvailable()) { setWebglError(true); return; }

    let cleanup;
    initGlobe({ container: mountRef.current, BUSINESS_HUBS, setWebglError })
      .then(fn => cleanup = fn);

    return () => cleanup && cleanup();
  }, [BUSINESS_HUBS, gsapReady]);

  if (webglError) return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-950" style={{ "--nav-h": "72px" }}>
      <div className="h-[var(--nav-h)] w-full" />
      <div className="relative z-20 flex min-h-[calc(100vh-var(--nav-h))] items-center px-4 md:px-20">
        <div className="mx-auto w-full max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e87630]/30 bg-[#1a0f08]/80 px-3 py-1 text-[11px] font-medium text-[#e87630] mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e87630]" /> WillWing · Identity Security Studio
          </div>
          <h1 id="hero-heading" className="text-3xl font-semibold text-slate-100 sm:text-4xl lg:text-5xl 2xl:text-7xl 3xl:text-8xl">
            Identity is the control plane. <span className="block text-[#e87630]">We engineer everything around it.</span>
          </h1>
          <p className="mt-5 max-w-xl 2xl:max-w-3xl text-base 2xl:text-2xl text-slate-400">Focused engineering for IAM, AI and cloud-native systems.</p>
        </div>
      </div>
    </section>
  );

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-slate-950" style={{ "--nav-h": "72px" }}>
      <div className="h-[var(--nav-h)] w-full" />
      <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none" />
      <div className="relative z-20 flex min-h-[calc(100vh-var(--nav-h))] items-center px-4 md:px-20 2xl:px-40">
        <div className="mx-auto w-full max-w-[120rem]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e87630]/30 bg-[#1a0f08]/80 px-3 py-1 text-[11px] 2xl:text-sm font-medium text-[#e87630] mb-6 2xl:mb-12">
            <span className="h-1.5 w-1.5 2xl:h-2 2xl:w-2 rounded-full bg-[#e87630]" /> WillWing · Identity Security Studio
          </div>
          <h1 id="hero-heading" className="text-3xl font-semibold text-slate-100 sm:text-4xl lg:text-5xl 2xl:text-7xl 3xl:text-8xl leading-tight">
            Identity is the control plane. <span className="block text-[#e87630]">We engineer everything around it.</span>
          </h1>
          <p className="mt-5 2xl:mt-10 max-w-xl 2xl:max-w-4xl text-base 2xl:text-2xl text-slate-400">Focused engineering for IAM, AI and cloud-native systems.</p>
        </div>
      </div>
      <TechnologyCardStack />
    </section>
  );
}