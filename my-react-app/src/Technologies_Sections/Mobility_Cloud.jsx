import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MobilityCloud() {
  const heroRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12 }
    );

    itemsRef.current.forEach((el, i) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 28 },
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

  const capabilities = [
    "Cloud-native IAM architectures",
    "Secure remote & mobile workforce access",
    "Multi-cloud identity governance",
    "SaaS entitlement visibility",
  ];

  return (
    <main className="bg-black text-gray-100">
      <section ref={heroRef} className="max-w-7xl mx-auto px-4 py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold">
          Mobility & Cloud
          <span className="block text-orange-500">
            secure access everywhere
          </span>
        </h1>
        <p className="mt-6 max-w-3xl text-gray-300">
          We design identity systems that secure users, devices, and workloads —
          regardless of location.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-4 pb-28 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {capabilities.map((c, i) => (
          <div
            key={c}
            ref={(el) => (itemsRef.current[i] = el)}
            className="rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6 text-gray-300"
          >
            — {c}
          </div>
        ))}
      </section>
    </main>
  );
}
