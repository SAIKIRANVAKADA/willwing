import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const TECHNOLOGIES = [
  {
    id: "ai",
    label: "Artificial Intelligence (AI)",
    badge: "Innovation Focus",
    summary:
      "Design and implement AI solutions that automate decisions, detect anomalies, and create intelligent user experiences.",
    points: [
      "ML-driven analytics and recommendations",
      "Anomaly detection for fraud and security",
      "Chatbots and virtual assistants for support",
      "AI accelerators integrated with your IAM stack",
    ],
  },
  {
    id: "iam-cyber",
    label: "IAM in Cyber Security",
    badge: "Security First",
    summary:
      "Embed identity at the heart of your cyber strategy with Zero Trust-aligned architectures and controls.",
    points: [
      "Zero Trust and least-privilege models",
      "Modern auth standards (SAML, OIDC, OAuth2)",
      "Risk-based access with continuous evaluation",
      "Security posture improvements backed by metrics",
    ],
  },
  {
    id: "mobility-cloud",
    label: "Mobility & Cloud",
    badge: "Cloud Native",
    summary:
      "Secure, scalable access for users, devices, and workloads across public, private, and hybrid clouds.",
    points: [
      "Cloud-ready IAM reference architectures",
      "Secure access for remote and mobile workforce",
      "Multi-cloud onboarding and governance",
      "API-first integrations with SaaS platforms",
    ],
  },
];

export default function TechnologiesSection() {
  const [activeId, setActiveId] = useState(TECHNOLOGIES[0].id);

  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const detailRef = useRef(null);
  const progressTlRef = useRef(null);

  const activeItem =
    TECHNOLOGIES.find((item) => item.id === activeId) || TECHNOLOGIES[0];

  // Initial mount animation
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".tech-shell", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(".tech-pill", {
        opacity: 0,
        y: 10,
        stagger: 0.08,
        duration: 0.6,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate cards when active tech changes
  useEffect(() => {
    if (!cardsRef.current || cardsRef.current.length === 0) return;
    gsap.fromTo(
      cardsRef.current,
      { y: 8, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
        stagger: 0.04,
      }
    );
  }, [activeId]);

  // Animate detail panel on active card change
  useEffect(() => {
    if (!detailRef.current) return;
    gsap.fromTo(
      detailRef.current,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      }
    );
  }, [activeId]);

  // Progress bar + auto-cycle in a single smooth GSAP timeline
  useEffect(() => {
    if (progressTlRef.current) {
      progressTlRef.current.kill();
      progressTlRef.current = null;
    }

    const list = TECHNOLOGIES;

    progressTlRef.current = gsap.fromTo(
      ".tech-progress-fill",
      { scaleX: 0, transformOrigin: "left center" },
      {
        scaleX: 1,
        transformOrigin: "left center",
        duration: 8,
        ease: "none",
        onComplete: () => {
          setActiveId((prevId) => {
            const idx = list.findIndex((i) => i.id === prevId);
            const nextIndex = idx === -1 ? 0 : (idx + 1) % list.length;
            return list[nextIndex].id;
          });
        },
      }
    );

    return () => {
      if (progressTlRef.current) {
        progressTlRef.current.kill();
        progressTlRef.current = null;
      }
    };
  }, [activeId]);

  return (
    <section
      ref={sectionRef}
      className="flex w-full items-center justify-center bg-white px-4 py-12 md:px-10 md:py-16 lg:px-20"
    >
      <div className="tech-shell w-full max-w-6xl rounded-3xl border border-slate-100 bg-gradient-to-br from-[#fff7f1] via-white to-slate-50 p-6 shadow-xl shadow-slate-200/70 md:p-10">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#e87630]">
              WillWing · Technologies
            </p>
            <h2 className="text-2xl font-semibold text-slate-900 md:text-3xl">
              Technology focus areas
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 md:text-base">
              A compact view of the key technology capabilities that usually sit
              on your landing page under the hero.
            </p>
          </div>
        </div>

        {/* Main content layout */}
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {/* Left: technology list */}
          <div className="space-y-3">
            {TECHNOLOGIES.map((item, index) => {
              const baseClasses =
                "group tech-pill w-full rounded-2xl border bg-white/80 px-4 py-3 text-left shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-[1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#e87630]/20 md:px-5 md:py-4 ";
              const selectedClasses =
                activeItem.id === item.id
                  ? "border-[#e87630]/70 shadow-md shadow-[#e87630]/10"
                  : "border-slate-200/80";

              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    if (el) {
                      cardsRef.current[index] = el;
                    }
                  }}
                  onClick={() => setActiveId(item.id)}
                  className={baseClasses + selectedClasses}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="mb-1 flex items-center gap-2">
                        {(() => {
                          const pillBase =
                            "relative inline-flex h-1.5 w-6 rounded-full overflow-hidden transition-all duration-300 ";
                          const pillState =
                            activeItem.id === item.id
                              ? "bg-slate-200"
                              : "bg-slate-200 group-hover:bg-slate-300";
                          return (
                            <span className={pillBase + pillState}>
                              {activeItem.id === item.id && (
                                <span className="tech-progress-fill h-full w-full bg-[#e87630]" />
                              )}
                            </span>
                          );
                        })()}
                        <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                          Technology
                        </span>
                      </div>
                      <p
                        className={
                          "text-sm font-medium leading-snug md:text-[15px] " +
                          (activeItem.id === item.id
                            ? "text-slate-900"
                            : "text-slate-700")
                        }
                      >
                        {item.label}
                      </p>
                    </div>
                    <span
                      className={
                        "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide transition-all duration-300 " +
                        (activeItem.id === item.id
                          ? "border-[#e87630]/70 bg-[#fff3e7] text-[#b54f15]"
                          : "border-slate-200 bg-slate-50 text-slate-500 group-hover:border-slate-300")
                      }
                    >
                      {item.badge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: detail panel */}
          <div
            ref={detailRef}
            className="relative overflow-hidden rounded-3xl border border-[#ffe0c4] bg-gradient-to-br from-[#fff7f1] via-white to-emerald-50/70 px-5 py-5 shadow-inner md:px-6 md:py-6"
          >
            {/* Ambient gradient blob */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-32 w-32 rounded-full bg-[#e87630]/20 blur-3xl" />

            <div className="relative">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e87630]">
                Technology Focus
              </p>
              <h3 className="mb-2 text-lg font-semibold text-slate-900 md:text-xl">
                {activeItem.label}
              </h3>
              <p className="mb-4 max-w-xl text-sm text-slate-600">
                {activeItem.summary}
              </p>

              <ul className="mb-5 space-y-1.5 text-sm text-slate-700">
                {activeItem.points.map((point, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1 inline-flex h-1.5 w-1.5 rounded-full bg-[#e87630]/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button className="inline-flex items-center justify-center rounded-full bg-[#e87630] px-4 py-1.5 text-xs font-medium text-white shadow-sm transition-transform hover:scale-[1.01] hover:bg-[#cf6525] active:scale-[0.97]">
                  Map this to my use case
                </button>
                <button className="inline-flex items-center justify-center rounded-full border border-[#ffe0c4] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#b54f15] hover:border-[#e87630]/50">
                  View detailed page layout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
