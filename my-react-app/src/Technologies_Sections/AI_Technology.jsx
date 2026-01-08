import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function AITechnology() {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }
    );

    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power2.out",
        }
      );
    });
  }, []);

  const areas = [
    {
      title: "Intelligent Automation",
      desc: "AI-driven workflows that reduce manual operations and accelerate decisions.",
    },
    {
      title: "Anomaly Detection",
      desc: "Detect access misuse, fraud, and identity risk patterns in real time.",
    },
    {
      title: "Predictive Analytics",
      desc: "Forecast access demand, certification risk, and entitlement drift.",
    },
    {
      title: "AI + IAM",
      desc: "Augment governance, access, and PAM with machine learning signals.",
    },
  ];

  return (
    <main className="bg-black text-gray-100">
      <section ref={heroRef} className="max-w-7xl mx-auto px-4 py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold">
          Artificial Intelligence
          <span className="block text-orange-500">
            built for enterprise systems
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-gray-300">
          We apply AI where it creates measurable security and operational impact —
          not as experimentation.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {areas.map((a, i) => (
          <div
            key={a.title}
            ref={(el) => (cardsRef.current[i] = el)}
            className="rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6"
          >
            <h3 className="text-lg font-medium text-orange-500">{a.title}</h3>
            <p className="mt-3 text-sm text-gray-400">{a.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
