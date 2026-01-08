import React, { useEffect, useRef, useState } from "react";
import {
  Users,
  ShieldCheck,
  FileCheck,
  GitMerge,
  AlertTriangle,
  CheckCircle2,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * IGA – Identity Governance & Administration
 * Enterprise-grade, market-aligned solution page
 */

const CAPABILITIES = [
  {
    title: "Lifecycle Governance (JML)",
    desc: "Identity access is governed automatically across joiner, mover, and leaver events — without tickets or spreadsheets.",
    micro: "HR as source • Birthright access • Auto-deprovision",
    icon: Users,
  },
  {
    title: "Access Certifications",
    desc: "Access reviews are owned, enforced, and evidenced to reduce real risk — not to satisfy checklists.",
    micro: "Manager & app owner reviews • Evidence trails",
    icon: FileCheck,
  },
  {
    title: "Segregation of Duties",
    desc: "SoD conflicts are prevented continuously before toxic access reaches production systems.",
    micro: "Policy engine • Preventive controls",
    icon: GitMerge,
  },
  {
    title: "Audit-Ready Reporting",
    desc: "Audits are answered with system-generated evidence, not last-minute reconciliation.",
    micro: "SOX • ISO • SOC • PCI",
    icon: ShieldCheck,
  },
];

const IGA_PRODUCTS = [
  {
    name: "SailPoint IdentityIQ / IdentityNow",
    logo: "/logos/sailpoint.svg",
    intro:
      "Market-leading IGA platform focused on deep lifecycle governance, access certifications, and enterprise-scale policy enforcement.",
    gartner:
      "Frequently referenced in Gartner IGA Magic Quadrants for its depth in lifecycle management and access governance.",
  },
  {
    name: "Saviynt Enterprise Identity Cloud",
    logo: "/logos/saviynt.svg",
    intro:
      "Cloud-native IGA platform with strong application governance, SoD controls, and analytics-driven certifications.",
    gartner:
      "Highlighted by analysts for converged IGA and application access governance capabilities.",
  },
  {
    name: "Microsoft Entra ID Governance",
    logo: "/logos/microsoft-entra.svg",
    intro:
      "Native identity governance capabilities integrated with Microsoft Entra and the broader Microsoft security ecosystem.",
    gartner:
      "Referenced in market guides for organizations heavily invested in Microsoft identity and security tooling.",
  },
  {
    name: "IBM Security Verify Governance",
    logo: "/logos/ibm.svg",
    intro:
      "Enterprise-grade governance platform emphasizing complex policy models and regulated industry requirements.",
    gartner:
      "Noted in analyst research for strong governance depth in complex enterprise environments.",
  },
  {
    name: "Oracle Identity Governance",
    logo: "/logos/oracle.svg",
    intro:
      "IGA solution aligned with Oracle enterprise applications and on-prem identity ecosystems.",
    gartner:
      "Referenced for organizations running large Oracle application and infrastructure estates.",
  },
];

export default function IgaPage() {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const [architectView, setArchitectView] = useState(false);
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
            Identity Governance
            <span className="block text-orange-500">
              engineered for audits, not excuses
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
            WillWing designs IGA programs that survive auditors, scale with the
            business, and eliminate identity risk as a blind spot — permanently.
          </p>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-red-500/30 bg-black/50 p-4">
                <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wide">
                  <AlertTriangle className="h-4 w-4" /> Uncontrolled identity
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-400">
                  <li>• Orphaned access</li>
                  <li>• Manual reviews</li>
                  <li>• Audit fire drills</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/40 bg-black p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-wide">
                  <CheckCircle2 className="h-4 w-4" /> Governed by design
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-200">
                  <li>• Lifecycle-driven access</li>
                  <li>• Enforced reviews</li>
                  <li>• Audit-ready evidence</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IGA PRODUCTS */}
      <section className="py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            IGA platforms we implement
          </h2>
          <p className="text-gray-400 max-w-2xl mb-12">
            Each platform has strengths. We design governance models that make
            those strengths work in real enterprises.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {IGA_PRODUCTS.map((p) => (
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
              Referenced from Gartner Identity Governance Magic Quadrant and
              Market Guides. Gartner does not endorse any vendor.
            </p>
          </div>
        </div>
      )}

      {/* CAPABILITIES */}
      <section className="py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            What real IGA looks like
          </h2>
          <p className="text-gray-400 max-w-2xl mb-14">
            These are controls, not features. Each one exists to remove risk —
            measurably.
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
                    {architectView && (
                      <p className="mt-2 text-xs text-gray-500">{c.micro}</p>
                    )}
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
            Why enterprises choose WillWing for IGA
          </h2>
          <p className="text-gray-400 max-w-3xl mb-10">
            Tools enable identity governance. Outcomes depend on how governance
            is designed, enforced, and operated. WillWing focuses on building IGA
            programs that work under real audit and operational pressure.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <li>— Control-first governance models aligned to audit expectations</li>
            <li>— Deep hands-on delivery across leading IGA platforms</li>
            <li>— Automation backed by enforceable policy, not assumptions</li>
            <li>— Designs that your teams can operate long after go-live</li>
          </ul>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="py-24 border-t border-gray-800 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">
            What changes after implementation
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Operational clarity
              </h3>
              <p className="text-sm">
                Every identity, entitlement, and access decision has clear
                ownership and lifecycle context.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Audit confidence
              </h3>
              <p className="text-sm">
                Evidence is generated continuously by the system, not assembled
                during audit windows.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Reduced identity risk
              </h3>
              <p className="text-sm">
                Orphaned and excessive access is measurable, visible, and
                steadily reduced.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Sustainable operations
              </h3>
              <p className="text-sm">
                Governance processes are built to scale without constant
                consulting dependency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-semibold mb-4">
            Build identity governance that holds up
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            If identity governance fails, every security program inherits that
            risk. Get it right from the foundation.
          </p>
          <button className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 text-base font-medium text-black hover:bg-orange-400 transition">
            Start an IGA discovery
          </button>
        </div>
      </section>
    </main>
  );
}
