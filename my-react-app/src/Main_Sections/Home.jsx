// Home.js
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/* ------------------------------------------------------------------
   HERO SECTION (THEME ONLY – LOGIC UNCHANGED)
------------------------------------------------------------------ */
export function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-badge", { y: 10, opacity: 0, duration: 0.4 })
        .from(".hero-heading", { y: 24, opacity: 0, duration: 0.6 }, "-=0.15")
        .from(".hero-sub", { y: 16, opacity: 0, duration: 0.5 }, "-=0.25")
        .from(".hero-cta", { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 }, "-=0.25")
        .from(".hero-card", { y: 18, opacity: 0, duration: 0.55, stagger: 0.08 }, "-=0.2");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative flex min-h-screen items-center bg-slate-950 px-4 pt-28 pb-24 md:px-10 lg:px-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(232,118,48,0.12),_transparent_60%)]" />
        <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-[#e87630]/20 blur-[120px]" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 md:flex-row md:items-center">
        <div className="max-w-xl">
          <div className="hero-badge inline-flex items-center gap-2 rounded-full border border-[#e87630]/30 bg-[#1a0f08] px-3 py-1 text-[11px] font-medium tracking-wide text-[#e87630]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e87630]" />
            WillWing · Identity  Security Studio
          </div>

          <h1 className="hero-heading mt-6 text-4xl font-semibold leading-tight text-slate-100 sm:text-5xl lg:text-6xl">
            Identity is the control plane.
            <span className="block text-[#e87630]">We engineer everything around it.</span>
          </h1>

          <p className="hero-sub mt-5 max-w-xl text-base text-slate-400">
            Focused engineering for IAM, AI and cloud-native systems — helping enterprises reduce risk and move faster.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button className="hero-cta rounded-full bg-[#e87630] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-white hover:bg-[#cf6525]">
              Talk to an IAM Expert
            </button>
            <button className="hero-cta rounded-full border border-[#e87630]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#e87630] hover:bg-[#e87630]/10">
              Explore Services
            </button>
          </div>
        </div>

        <div className="grid flex-1 gap-4 md:grid-cols-2">
          <div className="hero-card rounded-3xl border border-slate-800 bg-slate-900/70 p-4 backdrop-blur">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">IAM Delivery</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">From assessment to production-grade identity platforms.</p>
          </div>

          <div className="hero-card rounded-3xl border border-[#e87630]/30 bg-slate-900 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e87630]">Unified Stack</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">IAM, AI, cloud and web engineering under one roof.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   TECHNOLOGIES DATA (UNCHANGED)
------------------------------------------------------------------ */
const TECHNOLOGIES = [
  {
    id: "web-tech",
    label: "Web Technologies",
    summary: "Modern, mobile-first applications built with performance and scalability in mind.",
    points: ["React / Next.js + Tailwind", "Cloud-native APIs and architectures", "Performance and accessibility focused"],
  },
  {
    id: "ai",
    label: "Artificial Intelligence",
    summary: "Focused AI capabilities that enhance security, decisions and productivity.",
    points: ["Domain-tuned ML models", "Risk & anomaly detection", "AI copilots"],
  },
  {
    id: "iam",
    label: "IAM & Cyber Security",
    summary: "Identity at the center of Zero Trust and enterprise security operations.",
    points: ["Zero Trust access models", "SAML, OAuth2, OIDC", "Continuous access evaluation"],
  },
  {
    id: "cloud",
    label: "Mobility & Cloud",
    summary: "Secure access across hybrid, multi-cloud and mobile workforces.",
    points: ["Cloud IAM architectures", "Remote workforce security", "Multi-cloud governance"],
  },
];

/* ------------------------------------------------------------------
   TECHNOLOGIES SECTION (FUNCTIONALITY RESTORED)
------------------------------------------------------------------ */
export function TechnologiesSection() {
  const [activeId, setActiveId] = useState(TECHNOLOGIES[0].id);
  const progressTlRef = useRef(null);

  const activeItem = TECHNOLOGIES.find((t) => t.id === activeId);

  useEffect(() => {
    progressTlRef.current?.kill();

    progressTlRef.current = gsap.fromTo(
      ".tech-progress-fill",
      { scaleX: 0, transformOrigin: "left" },
      {
        scaleX: 1,
        duration: 8,
        ease: "none",
        onComplete: () => {
          setActiveId((prev) => {
            const idx = TECHNOLOGIES.findIndex((i) => i.id === prev);
            return TECHNOLOGIES[(idx + 1) % TECHNOLOGIES.length].id;
          });
        },
      }
    );

    return () => progressTlRef.current?.kill();
  }, [activeId]);

  return (
    <section className="bg-slate-950 px-4 py-16 md:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e87630]">WillWing · Technologies</p>
        <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">Technology focus areas</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            {TECHNOLOGIES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className={`group relative w-full rounded-2xl border px-6 py-5 text-left transition-all duration-300 ${
                    isActive ? "border-[#e87630]/70 bg-gradient-to-br from-[#1a0f08] via-slate-900 to-slate-950 shadow-[0_16px_32px_rgba(0,0,0,0.45)]" : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="relative h-1 w-8 overflow-hidden rounded-full bg-slate-700">
                      {isActive && <span className="tech-progress-fill absolute inset-0 bg-[#e87630]" />}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Technology</span>
                  </div>
                  <p className="text-[15px] font-semibold tracking-tight text-slate-100">{item.label}</p>
                </button>
              );
            })}
          </div>

          <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur shadow-[0_28px_56px_rgba(0,0,0,0.55)]">
            <h3 className="text-xl font-semibold text-slate-100">{activeItem.label}</h3>
            <p className="mt-2 text-sm text-slate-400">{activeItem.summary}</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {activeItem.points.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#e87630]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   SERVICES DATA (UNCHANGED)
------------------------------------------------------------------ */
const SERVICES = [
  {
    id: "advisory",
    title: "Advisory & Assessment Services",
    summary: "Evaluate your IAM and IT landscape and align technology with business outcomes.",
    points: ["Current-state assessments", "IAM & cloud roadmaps", "Architecture guidance"],
  },
  {
    id: "professional",
    title: "Professional Services",
    summary: "Design and implement production-grade IAM, AI and cloud platforms.",
    points: ["Implementations & integrations", "Go-live & hardening", "Platform modernization"],
  },
  {
    id: "managed",
    title: "Managed Services",
    summary: "Operate, monitor and optimize platforms with enterprise-grade reliability.",
    points: ["24x7 monitoring", "Upgrades & patching", "Continuous improvement"],
  },
  {
    id: "staff",
    title: "Staff Augmentation",
    summary: "Extend your team with WillWing IAM and cloud specialists.",
    points: ["Flexible engagement", "Onshore & remote", "Deep IAM expertise"],
  },
];

/* ------------------------------------------------------------------
   SERVICES SECTION (FUNCTIONALITY RESTORED)
------------------------------------------------------------------ */
export function ServicesSection() {
  const [activeId, setActiveId] = useState(SERVICES[0].id);
  const progressTlRef = useRef(null);

  const activeItem = SERVICES.find((s) => s.id === activeId);

  useEffect(() => {
    progressTlRef.current?.kill();

    progressTlRef.current = gsap.fromTo(
      ".service-progress-fill",
      { scaleX: 0, transformOrigin: "left" },
      {
        scaleX: 1,
        duration: 8,
        ease: "none",
        onComplete: () => {
          setActiveId((prev) => {
            const idx = SERVICES.findIndex((i) => i.id === prev);
            return SERVICES[(idx + 1) % SERVICES.length].id;
          });
        },
      }
    );

    return () => progressTlRef.current?.kill();
  }, [activeId]);

  return (
    <section className="bg-slate-950 px-4 py-16 md:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e87630]">WillWing · Services</p>
        <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">From strategy to production</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            {SERVICES.map((s) => {
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`group relative w-full rounded-2xl border px-6 py-5 text-left transition-all duration-300 ${
                    isActive ? "border-[#e87630]/70 bg-gradient-to-br from-[#1a0f08] via-slate-900 to-slate-950 shadow-[0_16px_32px_rgba(0,0,0,0.45)]" : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="relative h-1 w-8 overflow-hidden rounded-full bg-slate-700">
                      {isActive && <span className="service-progress-fill absolute inset-0 bg-[#e87630]" />}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">Service</span>
                  </div>
                  <p className="text-[15px] font-semibold tracking-tight text-slate-100">{s.title}</p>
                </button>
              );
            })}
          </div>

          <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur shadow-[0_28px_56px_rgba(0,0,0,0.55)]">
            <h3 className="text-xl font-semibold text-slate-100">{activeItem.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{activeItem.summary}</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {activeItem.points.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#e87630]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   HOME WRAPPER
------------------------------------------------------------------ */
/* ------------------------------------------------------------------
   IAM SOLUTIONS DATA
------------------------------------------------------------------ */
const IAM_SOLUTIONS = [
  {
    id: "iga",
    title: "Identity Governance & Administration (IGA)",
    summary: "Control, govern and audit identity access across the enterprise lifecycle.",
    points: ["Joiner-Mover-Leaver automation", "Access certifications & reviews", "Policy-based provisioning"],
  },
  {
    id: "am",
    title: "Access Management (AM)",
    summary: "Secure authentication and authorization for workforce and partners.",
    points: ["SSO & MFA", "Adaptive authentication", "Modern auth protocols (OIDC, SAML)"],
  },
  {
    id: "ciam",
    title: "Customer Identity & Access Management (CIAM)",
    summary: "Scale secure, frictionless identity for customers and digital platforms.",
    points: ["Customer registration & login", "Consent & privacy management", "High-scale identity platforms"],
  },
  {
    id: "pam",
    title: "Privileged Access Management (PAM)",
    summary: "Protect and monitor privileged accounts and critical access paths.",
    points: ["Privileged session management", "Just-in-time access", "Secrets & vault integrations"],
  },
  {
    id: "AI as an Identity",
    title: "AI as an Identity",
    summary: "Protect and monitor privileged accounts and critical access paths.",
    points: ["Privileged session management", "Just-in-time access", "Secrets & vault integrations"],
  },
];

/* ------------------------------------------------------------------
   IAM SOLUTIONS SECTION (SAME PATTERN AS TECHNOLOGIES & SERVICES)
------------------------------------------------------------------ */
export function IamSolutionsSection() {
  const [activeId, setActiveId] = useState(IAM_SOLUTIONS[0].id);
  const progressTlRef = useRef(null);

  const activeItem = IAM_SOLUTIONS.find((s) => s.id === activeId);

  useEffect(() => {
    progressTlRef.current?.kill();

    progressTlRef.current = gsap.fromTo(
      ".iam-progress-fill",
      { scaleX: 0, transformOrigin: "left" },
      {
        scaleX: 1,
        duration: 8,
        ease: "none",
        onComplete: () => {
          setActiveId((prev) => {
            const idx = IAM_SOLUTIONS.findIndex((i) => i.id === prev);
            return IAM_SOLUTIONS[(idx + 1) % IAM_SOLUTIONS.length].id;
          });
        },
      }
    );

    return () => progressTlRef.current?.kill();
  }, [activeId]);

  return (
    <section className="bg-slate-950 px-4 py-16 md:px-10 lg:px-20">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e87630]">WillWing · IAM Solutions</p>
        <h2 className="text-3xl font-semibold text-slate-100 md:text-4xl">Identity-centric security domains</h2>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            {IAM_SOLUTIONS.map((s) => {
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  className={`group relative w-full rounded-2xl border px-6 py-5 text-left transition-all duration-300 ${
                    isActive ? "border-[#e87630]/70 bg-gradient-to-br from-[#1a0f08] via-slate-900 to-slate-950 shadow-[0_16px_32px_rgba(0,0,0,0.45)]" : "border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <span className="relative h-1 w-8 overflow-hidden rounded-full bg-slate-700">
                      {isActive && <span className="iam-progress-fill absolute inset-0 bg-[#e87630]" />}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">IAM</span>
                  </div>
                  <p className="text-[15px] font-semibold tracking-tight text-slate-100">{s.title}</p>
                </button>
              );
            })}
          </div>

          <div className="relative rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-950 p-10 backdrop-blur shadow-[0_28px_56px_rgba(0,0,0,0.55)]">
            <h3 className="text-xl font-semibold text-slate-100">{activeItem.title}</h3>
            <p className="mt-2 text-sm text-slate-400">{activeItem.summary}</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {activeItem.points.map((p, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#e87630]" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   HOME WRAPPER
------------------------------------------------------------------ */
const Home = () => {
  return (
    <div className="bg-slate-950">
      <HeroSection />
      <div className="mx-auto my-8 md:my-12 h-px w-2/3 bg-gradient-to-r from-transparent via-[#e87630]/25 to-transparent" />
      <IamSolutionsSection />
      <div className="mx-auto my-8 md:my-12 h-px w-2/3 bg-gradient-to-r from-transparent via-[#e87630]/25 to-transparent" />
      <ServicesSection />
      <div className="mx-auto my-8 md:my-12 h-px w-2/3 bg-gradient-to-r from-transparent via-[#e87630]/25 to-transparent" />
      <TechnologiesSection />
    </div>
  );
};

export default Home;
