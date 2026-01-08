import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// ------------------ DATA ------------------
const TECHNOLOGIES = [
  {
    id: "web",
    title: "Web Technologies",
    desc: "Modern frontend and backend systems built for performance, security, and scale.",
    href: "/technologies/web",
    highlight: false,
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    desc: "Cloud-native infrastructure, CI/CD pipelines, and resilient deployment strategies.",
    href: "/technologies/cloud",
    highlight: false,
  },
  {
    id: "iam",
    title: "Identity & Access Management",
    desc: "Identity-first security solutions aligned to Zero Trust and compliance-driven environments.",
    href: "/technologies/iam",
    highlight: true,
  },
  {
    id: "data",
    title: "Data, AI & Automation",
    desc: "Data platforms and intelligent automation that turn insights into action.",
    href: "/technologies/data-ai",
    highlight: false,
  },
  {
    id: "cyber",
    title: "Cybersecurity Platforms",
    desc: "Security controls, integrations, and governance layered across your technology stack.",
    href: "/technologies/cybersecurity",
    highlight: false,
  },
];

// ------------------ COMPONENT ------------------
export default function TechnologiesLanding() {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <main className="bg-black text-white min-h-screen">
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden px-6 pt-28 pb-24 text-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_centerովին,rgba(255,255,255,0.15),transparent_60%)]" />

        <h1 className="relative z-10 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
          Technologies engineered for secure, scalable growth
        </h1>
        <p className="relative z-10 mt-6 max-w-3xl mx-auto text-neutral-400 text-base sm:text-lg">
          WillWing builds, integrates, and operates modern technology stacks — from web platforms
          and cloud systems to identity-centric security architectures.
        </p>

        <div className="relative z-10 mt-10">
          <a
            href="#technology-grid"
            className="inline-flex items-center gap-2 rounded-full border border-orange-500 px-6 py-3 text-orange-500 hover:bg-orange-500 hover:text-black transition"
          >
            Explore Our Technologies
          </a>
        </div>
      </section>

      

      {/* ---------------- HOW WE APPLY TECHNOLOGY ---------------- */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="mb-14 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            How we apply technology
          </h2>
          <p className="mt-4 text-neutral-400">
            Technology at WillWing is not about tools in isolation. It is about designing systems
            that are secure by default, integrated with your business processes, and operable at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-lg font-medium text-orange-500">Design</h3>
            <p className="mt-3 text-sm text-neutral-400">
              Architecture-led design focused on scalability, security, and long-term maintainability.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-orange-500">Integrate</h3>
            <p className="mt-3 text-sm text-neutral-400">
              Seamless integration across applications, identities, data flows, and infrastructure.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-orange-500">Secure</h3>
            <p className="mt-3 text-sm text-neutral-400">
              Identity-first and Zero Trust-aligned controls embedded directly into the technology stack.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-medium text-orange-500">Operate</h3>
            <p className="mt-3 text-sm text-neutral-400">
              Operational ownership with monitoring, governance, and continuous optimization.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- TECHNOLOGY PHILOSOPHY ---------------- */}
      <section className="border-t border-neutral-800 px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Our technology philosophy
          </h2>
          <p className="mt-6 text-neutral-400 leading-relaxed">
            We believe technology should reduce operational friction, strengthen security posture,
            and adapt as the business evolves. Our approach prioritizes identity, automation, and
            governance as foundational layers — not afterthoughts.
          </p>
        </div>
      </section>

      {/* ---------------- GRID ---------------- */}
      <section
        id="technology-grid"
        className="px-6 pb-24 max-w-7xl mx-auto"
      >
        <div className="mb-12 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Our core technology capabilities
          </h2>
          <p className="mt-4 text-neutral-400">
            Each capability is backed by real-world delivery experience, security best practices,
            and long-term operational ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {TECHNOLOGIES.map((tech, i) => (
            <a
              key={tech.id}
              href={tech.href}
              ref={(el) => (cardsRef.current[i] = el)}
              className={`group relative rounded-2xl border border-neutral-800 p-6 transition-all duration-300
                ${tech.highlight ? "border-orange-500/60" : "hover:border-orange-500/40"}`}
            >
              {tech.highlight && (
                <span className="absolute top-4 right-4 text-xs text-orange-500 border border-orange-500/40 rounded-full px-3 py-1">
                  Core Expertise
                </span>
              )}

              <h3 className="text-lg font-medium tracking-tight">
                {tech.title}
              </h3>

              <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                {tech.desc}
              </p>

              {/* underline */}
              <div className="mt-6 h-px w-0 bg-orange-500 transition-all duration-300 group-hover:w-full" />

              <span className="mt-4 inline-block text-sm text-orange-500">
                Explore →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="border-t border-neutral-800 px-6 py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold">
          Not sure which technology fits your use case?
        </h2>
        <p className="mt-4 text-neutral-400 max-w-2xl mx-auto">
          Talk to our architects and get guidance aligned to your business and security needs.
        </p>
        <div className="mt-8">
          <a
            href="/contact"
            className="inline-flex items-center rounded-full bg-orange-500 px-8 py-3 text-black font-medium hover:bg-orange-400 transition"
          >
            Talk to an Expert
          </a>
        </div>
      </section>
    </main>
  );
}
