import React, { useEffect, useRef, useState } from "react";
import {
  Shield,
  KeyRound,
  Lock,
  AlertTriangle,
  CheckCircle2,
  X,
  Server,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * PAM – Privileged Access Management
 * Enterprise-grade, market-aligned solution page
 */

const CAPABILITIES = [
  {
    title: "Privileged Account Discovery",
    desc: "Identify and continuously track privileged accounts across servers, databases, cloud, and applications.",
    micro: "On-prem • Cloud • SaaS",
    icon: Server,
  },
  {
    title: "Just-in-Time Access",
    desc: "Eliminate standing privileges by granting time-bound, approval-driven privileged access.",
    micro: "Zero standing privilege",
    icon: KeyRound,
  },
  {
    title: "Session Monitoring & Recording",
    desc: "Record, monitor, and audit privileged sessions to ensure accountability and forensic readiness.",
    micro: "Keystroke • Command • Video",
    icon: Lock,
  },
  {
    title: "Privileged Threat Analytics",
    desc: "Detect anomalous privileged behavior and respond before damage occurs.",
    micro: "Behavior analytics",
    icon: Shield,
  },
];

const PAM_PRODUCTS = [
  {
    name: "CyberArk Privileged Access",
    logo: "/logos/cyberark.svg",
    intro:
      "Market-leading PAM platform providing vaulting, session management, and privileged threat protection.",
    gartner:
      "Frequently referenced as a Leader in Gartner PAM Magic Quadrants for comprehensive privileged access capabilities.",
  },
  {
    name: "BeyondTrust PAM",
    logo: "/logos/beyondtrust.svg",
    intro:
      "Integrated PAM solution covering privileged access, endpoint privilege management, and secure remote access.",
    gartner:
      "Highlighted by analysts for broad PAM coverage and strong endpoint privilege management.",
  },
  {
    name: "Delinea",
    logo: "/logos/delinea.svg",
    intro:
      "Modern PAM platform focused on vaulting, privilege elevation, and cloud-friendly architectures.",
    gartner:
      "Referenced in market guides for flexible PAM deployments and ease of adoption.",
  },
  {
    name: "Microsoft Entra Privileged Identity Management",
    logo: "/logos/microsoft-entra.svg",
    intro:
      "Native privileged identity controls integrated with Microsoft Entra and Azure environments.",
    gartner:
      "Noted in analyst research for organizations leveraging Microsoft-first identity strategies.",
  },
];

export default function PamPage() {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeProduct, setActiveProduct] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.children,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: "power2.out",
        }
      );
    }

    cardsRef.current.forEach((card) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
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
    <main className="bg-black text-gray-100 overflow-hidden">
      {/* HERO */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid gap-12 md:grid-cols-2 items-center">
        <div ref={heroRef} className="space-y-7">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight">
            Privileged Access
            <span className="block text-orange-500">
              secured, monitored, controlled
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
            WillWing designs PAM programs that eliminate standing privilege,
            reduce breach impact, and satisfy audit expectations.
          </p>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-red-500/30 bg-black/50 p-4">
                <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wide">
                  <AlertTriangle className="h-4 w-4" /> Uncontrolled privilege
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-400">
                  <li>• Standing admin access</li>
                  <li>• No session visibility</li>
                  <li>• High blast radius</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/40 bg-black p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-wide">
                  <CheckCircle2 className="h-4 w-4" /> Controlled privilege
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-200">
                  <li>• Just-in-time access</li>
                  <li>• Session recording</li>
                  <li>• Reduced attack impact</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAM PRODUCTS */}
      <section className="py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            PAM platforms we implement
          </h2>
          <p className="text-gray-400 max-w-2xl mb-12">
            We implement and integrate leading PAM platforms based on risk
            profile and infrastructure complexity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PAM_PRODUCTS.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6"
              >
                <div className="h-10 mb-4 flex items-center">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="h-8 object-contain"
                  />
                </div>
                <h3 className="text-lg font-medium text-orange-500">
                  {p.name}
                </h3>
                <p className="mt-3 text-sm text-gray-300">{p.intro}</p>
                <button
                  onClick={() => setActiveProduct(p)}
                  className="mt-5 inline-flex items-center rounded-lg border border-orange-500 px-3 py-1.5 text-xs text-orange-500 hover:bg-orange-500 hover:text-black transition"
                >
                  Gartner report
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GARTNER MODAL */}
      {activeProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="relative w-full max-w-lg rounded-2xl border border-gray-800 bg-black p-6">
            <button
              onClick={() => setActiveProduct(null)}
              className="absolute right-4 top-4 text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-semibold text-orange-500">
              {activeProduct.name}
            </h3>
            <p className="mt-4 text-sm text-gray-300">
              {activeProduct.gartner}
            </p>
            <p className="mt-4 text-xs text-gray-500">
              Referenced from Gartner PAM Magic Quadrant and Market Guides.
              Gartner does not endorse any vendor.
            </p>
          </div>
        </div>
      )}

      {/* CAPABILITIES */}
      <section className="py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            Core PAM capabilities
          </h2>
          <p className="text-gray-400 max-w-2xl mb-14">
            Privileged access should be temporary, visible, and auditable.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {CAPABILITIES.map((c, i) => (
              <div
                key={c.title}
                ref={(el) => (cardsRef.current[i] = el)}
                className="p-7 rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black"
              >
                <div className="flex items-start gap-4">
                  <c.icon className="h-6 w-6 text-orange-400" />
                  <div>
                    <h3 className="text-lg font-medium text-orange-500">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-gray-300 text-sm">{c.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WILLWING */}
      <section className="py-24 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">
            Why enterprises choose WillWing for PAM
          </h2>
          <p className="text-gray-400 max-w-3xl mb-10">
            Privileged access is the highest-risk access in any environment.
            WillWing builds PAM programs that reduce blast radius and improve
            accountability.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <li>— Zero standing privilege designs</li>
            <li>— Deep experience with enterprise infrastructure</li>
            <li>— Session visibility and forensic readiness</li>
            <li>— PAM integrated with IAM and SOC workflows</li>
          </ul>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="py-24 border-t border-gray-800 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">
            Outcomes you can expect
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Reduced breach impact
              </h3>
              <p className="text-sm">
                Limiting privilege dramatically reduces attack blast radius.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Audit readiness
              </h3>
              <p className="text-sm">
                Privileged activity is recorded and reviewable.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Operational control
              </h3>
              <p className="text-sm">
                Admins access systems only when required.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Regulatory compliance
              </h3>
              <p className="text-sm">
                Privileged access controls align with compliance mandates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-semibold mb-4">
            Control your highest-risk access
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Privileged access should never be permanent or invisible. Design it
            for control and accountability.
          </p>
          <button className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 text-base font-medium text-black hover:bg-orange-400 transition">
            Start a PAM discovery
          </button>
        </div>
      </section>
    </main>
    
  );
}
