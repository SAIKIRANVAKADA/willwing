import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ShieldCheck, Cloud, Brain, Lock, ArrowRight, AlertTriangle } from "lucide-react";

/*
  WILLWING SERVICES – OPINIONATED EXECUTION-LED DESIGN
  Design spine:
  1. Most service failures happen AFTER go-live
  2. Execution matters more than strategy
  3. We fix what consultants leave behind
  4. Enterprise systems fail quietly

  This page is designed to TAKE A STAND.
*/

export default function ServicesLandingPreview() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.3, stagger: 0.18, ease: "power3.out" }
    );
  }, []);

  return (
    <main className="bg-slate-950 text-slate-100 font-sans antialiased overflow-hidden">

      {/* ================= HERO : IMMERSIVE LANDING ================= */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] overflow-hidden bg-black text-white border-b border-slate-800"
      >
        {/* Glow Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(232,118,48,0.28),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.06),transparent_60%)]" />

        {/* Animated Lines (desktop only) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none hidden md:block"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
        >
          <path
            id="path1"
            d="M100 300 C 300 100, 700 100, 900 300"
            stroke="rgba(232,118,48,0.35)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="6 10"
          />
          <path
            id="path2"
            d="M100 360 C 350 520, 650 520, 900 360"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="6 10"
          />
          <circle r="3" fill="#E87630">
            <animateMotion dur="6s" repeatCount="indefinite">
              <mpath href="#path1" />
            </animateMotion>
          </circle>
          <circle r="2.5" fill="#ffffff">
            <animateMotion dur="8s" repeatCount="indefinite">
              <mpath href="#path2" />
            </animateMotion>
          </circle>
        </svg>

        {/* Grain */}
        <div className="absolute inset-0 opacity-[0.04] bg-[url('/noise.png')] pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 sm:pt-40 text-center">
          <p className="hero-fade text-xs sm:text-sm tracking-widest text-[#E87630] uppercase">
            Services · Operate · Own
          </p>

          <h1 className="hero-fade mt-6 text-4xl sm:text-6xl md:text-7xl font-semibold leading-tight">
            Execution doesn’t end at go‑live.<br />
            <span className="text-[#E87630]">That’s where it breaks.</span>
          </h1>

          <p className="hero-fade mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-300">
            WillWing delivers identity, security, cloud, and AI services with
            accountability that lasts beyond implementation.
          </p>

          <div className="hero-fade mt-10 flex flex-col sm:flex-row justify-center gap-5">
            <button className="px-8 py-4 rounded-full bg-[#E87630] text-black font-semibold hover:scale-105 transition">
              Fix execution gaps
            </button>
            <button className="px-8 py-4 rounded-full border border-white/30 hover:bg-white/10 transition">
              View services
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* ================= PROBLEM STATEMENT ================= */}
      <section className="bg-slate-900 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-40">
          <div className="max-w-4xl">
            <AlertTriangle className="h-8 w-8 text-[#E87630]" />
            <h2 className="mt-8 text-5xl font-semibold">
              Enterprise systems rarely break loudly.
            </h2>
            <p className="mt-8 text-xl text-slate-300">
              Access slowly drifts. Controls weaken. Automation decays. Ownership fades.
              By the time issues surface, risk is already embedded.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SERVICES : PROOF ================= */}
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-40">
          <div className="max-w-3xl">
            <h2 className="text-5xl font-semibold">Where we take ownership</h2>
            <p className="mt-6 text-lg text-slate-300">
              Not advisory decks. Not handoffs. Continuous execution across core systems.
            </p>
          </div>

          <div className="mt-28 grid grid-cols-1 lg:grid-cols-12 gap-20">
            <div className="lg:col-span-7 rounded-3xl bg-slate-900 border border-slate-700 p-20">
              <ShieldCheck className="h-10 w-10 text-[#E87630]" />
              <h3 className="mt-10 text-4xl font-semibold">Identity & Access Management</h3>
              <p className="mt-6 text-slate-300 max-w-xl">
                Governance, lifecycle automation, access hygiene, and audit survival —
                long after systems go live.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {[{ icon: Lock, title: "Cybersecurity" }, { icon: Brain, title: "Artificial Intelligence" }, { icon: Cloud, title: "Cloud & Platforms" }].map((s) => (
                <div key={s.title} className="rounded-2xl bg-slate-900 border border-slate-700 p-12">
                  <s.icon className="h-7 w-7 text-[#E87630]" />
                  <h4 className="mt-6 text-xl font-semibold">{s.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= DELIVERY MODELS ================= */}
      <section className="bg-slate-950 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 py-40">
          <h2 className="text-5xl font-semibold">How we stay accountable</h2>

          <div className="mt-32 grid grid-cols-1 md:grid-cols-4 gap-24">
            {[
              "Advisory & Assessment",
              "Professional Services",
              "Managed Services",
              "Staff Augmentation",
            ].map((step, i) => (
              <div key={step} className="relative">
                <span className="text-sm tracking-widest text-[#E87630]">0{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold">{step}</h3>
                <p className="mt-6 text-slate-400">
                  Engagements designed to prevent quiet failure.
                </p>
                <div className="mt-10 h-px bg-slate-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA : CONFRONTATION ================= */}
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-40">
          <div className="rounded-3xl bg-slate-950 border border-slate-700 p-24 text-center">
            <h2 className="text-5xl font-semibold">If execution is failing quietly</h2>
            <p className="mt-8 max-w-xl mx-auto text-xl text-slate-300">
              Let’s surface it — and fix it — before it becomes risk.
            </p>
            <button className="mt-16 rounded-xl bg-[#E87630] px-16 py-6 font-medium text-white shadow-2xl shadow-[#E87630]/40">
              Talk to WillWing
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
