import React, { useEffect, useRef } from "react";
import gsap from "gsap";

function OrbitalBackground() {
  const rootRef = useRef(null);
  const systemRef = useRef(null);
  const ringsRef = useRef([]);
  const dotsRef = useRef([]);

  useEffect(() => {
    if (!rootRef.current || !systemRef.current) return;

    const ctx = gsap.context(() => {
      gsap.set(systemRef.current, { x: 0, y: 0, transformPerspective: 1000 });
      gsap.set(ringsRef.current, { transformOrigin: "50% 50%" });

      ringsRef.current.forEach((ring, i) => {
        gsap.to(ring, {
          rotation: i % 2 === 0 ? 360 : -360,
          duration: 80 + i * 18,
          ease: "none",
          repeat: -1,
        });
      });

      dotsRef.current.forEach((dot, i) => {
        gsap.to(dot, {
          x: () => gsap.utils.random(-90, 90),
          y: () => gsap.utils.random(-90, 90),
          duration: 10 + i * 0.25,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      const onMove = (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 70;
        const y = (e.clientY / window.innerHeight - 0.5) * 70;
        gsap.to(systemRef.current, {
          x,
          y,
          duration: 0.9,
          ease: "power3.out",
        });
      };

      window.addEventListener("mousemove", onMove);
      return () => window.removeEventListener("mousemove", onMove);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0 overflow-hidden bg-black">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, rgba(232,118,48,0.12), transparent 55%)",
        }}
      />

      <div ref={systemRef} className="absolute inset-0 flex items-center justify-center">
        <div className="absolute z-10 flex items-center justify-center w-32 h-32 rounded-full border border-orange-500/40 bg-black/60 backdrop-blur-sm">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#e87630"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="11" width="16" height="9" rx="2" ry="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
        </div>

        {[0, 1, 2, 3, 4].map((_, i) => (
          <div
            key={i}
            ref={(el) => (ringsRef.current[i] = el)}
            className="absolute rounded-full border border-orange-500/20"
            style={{
              width: `${420 + i * 180}px`,
              height: `${420 + i * 180}px`,
              boxShadow: "inset 0 0 0.5px rgba(255,255,255,0.15)",
            }}
          />
        ))}

        {Array.from({ length: 48 }).map((_, i) => (
          <div
            key={i}
            ref={(el) => (dotsRef.current[i] = el)}
            className="absolute rounded-full bg-orange-500"
            style={{
              width: "6px",
              height: "6px",
              top: `${50 + Math.sin(i) * 38}%`,
              left: `${50 + Math.cos(i) * 38}%`,
              opacity: 0.9,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function IamLandingWithBackground({ children }) {
  return (
    <div className="relative min-h-screen bg-black text-gray-100">
      <OrbitalBackground />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
