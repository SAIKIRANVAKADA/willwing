import React, { useEffect, useRef, useState } from "react";  // can be used for the Iamsection
import { ShieldCheck, Cloud, Users, KeyRound } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// IAM Solutions – Hub Page (Responsive + Motion-safe)
// Theme: Black + WillWing Orange

const solutions = [
  {
    title: "Identity Governance & Administration (IGA)",
    desc: "Lifecycle-driven governance, access certifications, and audit-ready controls across the enterprise.",
    micro: "Joiner–Mover–Leaver • SoD • Access Reviews",
  },
  {
    title: "Access Management (AM)",
    desc: "SSO, MFA, and adaptive authentication that balance security with user experience.",
    micro: "OIDC • SAML • Adaptive MFA",
  },
  {
    title: "Privileged Access Management (PAM)",
    desc: "Vaulting, just-in-time access, and session monitoring for privileged and high-risk accounts.",
    micro: "JIT • Session Recording • Least Privilege",
  },
  {
    title: "Cloud Identity & SaaS Governance",
    desc: "Continuous visibility and governance across SaaS applications and cloud entitlements.",
    micro: "SaaS Sprawl • Entitlement Drift",
  },
  {
    title: "Customer Identity (CIAM)",
    desc: "Secure, scalable identity services for customer-facing platforms and digital products.",
    micro: "Consent • Scale • Performance",
  },
  {
    title: "Zero Trust & Identity Security",
    desc: "Identity-driven policy enforcement aligned to Zero Trust architectures.",
    micro: "Context • Risk • Continuous Evaluation",
  },
  {
    title: "IAM Managed Services",
    desc: "Operate, monitor, and continuously optimize IAM platforms with SLA-backed services.",
    micro: "Runbooks • SLAs • Optimization",
  },
];

function IdentityControlPlaneCard() {
  const hubRef = useRef(null);
  const nodesRef = useRef([]);

  useEffect(() => {
    if (!hubRef.current) return;

    gsap.fromTo(
      hubRef.current,
      { boxShadow: "0 0 0 rgba(249,115,22,0)" },
      {
        boxShadow: "0 0 36px rgba(249,115,22,0.45)",
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      }
    );

    nodesRef.current.forEach((node, i) => {
      if (!node) return;
      gsap.to(node, {
        y: i % 2 === 0 ? -4 : 4,
        x: i % 2 === 0 ? 4 : -4,
        duration: 7 + i,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    });
  }, []);

  const icons = [Cloud, Users, KeyRound, ShieldCheck];

  return (
    <div className="relative max-w-md mx-auto">
      <div className="absolute -inset-20 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(249,115,22,0.18),transparent_60%)]" />

      <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-5 shadow-xl shadow-orange-500/5">
        <div className="mb-4 flex items-center justify-between text-[11px] sm:text-xs text-gray-400">
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/10">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-400" />
            </span>
            Identity control plane
          </span>
          <span className="rounded-full bg-white/5 px-3 py-1 text-[9px] sm:text-[10px] uppercase tracking-wide text-gray-400">
            Live posture
          </span>
        </div>

        <div className="relative grid gap-4 rounded-2xl bg-black/40 p-4">
          <div
            ref={hubRef}
            className="relative mx-auto flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-3xl border border-orange-500/40 bg-black"
          >
            <div className="text-center text-[11px] sm:text-xs">
              <div className="text-[10px] uppercase tracking-wide text-gray-500">WillWing</div>
              <div className="text-xs sm:text-sm font-semibold text-white">Identity Hub</div>
            </div>
            <div className="pointer-events-none absolute inset-1 rounded-3xl border border-orange-500/30 border-dashed" />
          </div>

          <div className="relative h-36 sm:h-40">
            {icons.map((Icon, i) => (
              <div
                key={i}
                ref={(el) => (nodesRef.current[i] = el)}
                className={`group absolute flex items-center gap-2 rounded-2xl border border-gray-800 bg-black/60 px-2.5 py-2 text-[10px] sm:text-[11px] text-gray-300 ${
                  i === 0
                    ? "left-2 top-2"
                    : i === 1
                    ? "right-2 top-8"
                    : i === 2
                    ? "left-3 bottom-4"
                    : "right-3 bottom-1"
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-orange-400" />
                <span>
                  {i === 0
                    ? "Cloud & SaaS Apps"
                    : i === 1
                    ? "Workforce & Partners"
                    : i === 2
                    ? "Privileged Access"
                    : "Compliance & Audits"}
                </span>

                {/* Tooltip – desktop only */}
                <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-48 -translate-x-1/2 rounded-xl border border-gray-800 bg-black px-3 py-2 text-[10px] text-gray-300 opacity-0 transition-opacity duration-200 lg:group-hover:opacity-100">
                  {i === 0
                    ? "Govern access to cloud and SaaS applications consistently."
                    : i === 1
                    ? "Manage workforce and partner identities across systems."
                    : i === 2
                    ? "Control and monitor privileged and elevated access."
                    : "Maintain compliance and audit readiness continuously."}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-1 flex items-center justify-between text-[9px] sm:text-[10px] text-gray-500">
            <span>Unified identity & access view</span>
            <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-[9px] sm:text-[10px] text-emerald-300">
              Drift: none
            </span>
          </div>
        </div>

        <p className="mt-4 text-[11px] sm:text-xs text-gray-400">
          A single control plane governing access, risk, and policy across the enterprise.
        </p>
      </div>
    </div>
  );
}

export default function IamSolutionsHub() {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const [architectView, setArchitectView] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power2.out" }
      );
    }

    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );
    });
  }, []);

  return (
    <>
        <main className="bg-black text-gray-100 overflow-hidden">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 grid gap-10 md:grid-cols-2 items-center">
        <div ref={heroRef} className="space-y-6">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-semibold leading-tight">
            Identity-first security,
            <span className="text-orange-500"> engineered for real enterprises</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl">
            WillWing Tech designs, implements, and operates Identity & Access Management programs that reduce access risk, simplify audits, and scale with enterprise complexity.
          </p>
        </div>

        <div className="hidden md:block">
          <IdentityControlPlaneCard />
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 border-t border-gray-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Identity is the new <span className="text-orange-500">security perimeter</span>
          </h2>
          <p className="mt-4 sm:mt-6 text-gray-300 max-w-3xl text-sm sm:text-base">
            In cloud-first enterprises, identities—not networks—define access. Without strong IAM, organizations lose visibility into entitlements, accumulate hidden risk, and face slow, reactive audits across cloud, SaaS, and legacy systems.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex justify-start sm:justify-end">
        <button
          onClick={() => setArchitectView(!architectView)}
          className={`px-4 py-2 rounded-lg border text-xs sm:text-sm transition ${architectView ? "border-orange-500 text-orange-500" : "border-gray-700 text-gray-400"}`}
        >
          Architect View {architectView ? "ON" : "OFF"}
        </button>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-10 sm:mb-14">IAM Solution Areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {solutions.map((s, i) => (
              <div
                key={s.title}
                ref={(el) => (cardsRef.current[i] = el)}
                className="relative group p-6 sm:p-7 rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black transition lg:hover:border-orange-500 lg:hover:-translate-y-1 lg:hover:shadow-lg lg:hover:shadow-orange-500/10 overflow-hidden"
              >
                <div
                  className="pointer-events-none absolute -inset-24 opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 z-0 mix-blend-screen"
                  style={{
                    background:
                      "radial-gradient(600px circle at 50% 50%, rgba(249,115,22,0.45), rgba(249,115,22,0.18), transparent 70%)",
                  }}
                />

                <h3 className="relative z-10 text-lg sm:text-xl font-medium text-orange-500 transition lg:group-hover:text-orange-400">{s.title}</h3>
                <p className="relative z-10 mt-3 sm:mt-4 text-gray-400 text-sm sm:text-base">{s.desc}</p>
                {architectView && (
                  <p className="relative z-10 mt-3 text-xs sm:text-sm text-gray-500">{s.micro}</p>
                )}
                <div className="relative z-10 mt-5 sm:mt-6 text-orange-500 font-medium text-sm transition lg:group-hover:translate-x-1">Learn more →</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">Why WillWing</h2>
          <ul className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-sm sm:text-base text-gray-300">
            <li>— Delivery-first IAM engineers with real production experience</li>
            <li>— Proven success across audits, migrations, and IAM modernization</li>
            <li>— Clear governance models with measurable security outcomes</li>
            <li>— Designed for long-term operations, not one-time implementations</li>
            
          </ul>
        </div>
      </section>
      
      
    </main>
    
    </>

  );
}
