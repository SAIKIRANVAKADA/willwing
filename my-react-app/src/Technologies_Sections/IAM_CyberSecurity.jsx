import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function IAMCyberSecurity() {
  const heroRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.14, ease: "power2.out" }
    );
  }, []);

  return (
    <main className="bg-black text-gray-100">
      <section ref={heroRef} className="max-w-7xl mx-auto px-4 py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold">
          IAM in Cybersecurity
          <span className="block text-orange-500">
            identity is the control plane
          </span>
        </h1>

        <p className="mt-6 max-w-3xl text-gray-300">
          Modern cyber defense depends on identity. Networks, endpoints, and
          applications enforce policy through IAM.
        </p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
          <div className="rounded-2xl border border-gray-800 p-6">
            — Zero Trust & least privilege enforcement
          </div>
          <div className="rounded-2xl border border-gray-800 p-6">
            — Identity-based detection & response
          </div>
          <div className="rounded-2xl border border-gray-800 p-6">
            — Continuous access evaluation
          </div>
          <div className="rounded-2xl border border-gray-800 p-6">
            — Audit-aligned security controls
          </div>
        </div>
      </section>
    </main>
  );
}
