import React, { useEffect, useRef, useState } from "react";
import {
  Lock,
  Key,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  X,
  UserCheck,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * AM – Access Management
 * Enterprise-grade, market-aligned solution page
 */

const CAPABILITIES = [
  {
    title: "Authentication & SSO",
    desc: "Centralized authentication with secure single sign-on across workforce, partner, and customer applications.",
    micro: "SAML • OIDC • OAuth2",
    icon: Key,
  },
  {
    title: "Adaptive MFA",
    desc: "Risk-based multi-factor authentication enforced dynamically based on context and behavior.",
    micro: "Device • Location • Risk signals",
    icon: ShieldCheck,
  },
  {
    title: "Session Management",
    desc: "Secure session handling with continuous evaluation and step-up authentication when risk changes.",
    micro: "Continuous access evaluation",
    icon: Lock,
  },
  {
    title: "Access Policies",
    desc: "Fine-grained access policies that align authentication decisions with business and security requirements.",
    micro: "Zero Trust principles",
    icon: UserCheck,
  },
];

const AM_PRODUCTS = [
  {
    name: "Okta Workforce Identity",
    logo: "/logos/okta.svg",
    intro:
      "Leading cloud identity platform providing SSO, MFA, and lifecycle-aware access for workforce identities.",
    gartner:
      "Frequently referenced in Gartner Magic Quadrants for its leadership in access management and SSO.",
  },
  {
    name: "Microsoft Entra ID",
    logo: "/logos/microsoft-entra.svg",
    intro:
      "Identity and access management service tightly integrated with Microsoft cloud and security ecosystem.",
    gartner:
      "Highlighted by analysts for enterprises standardizing on Microsoft security and productivity stacks.",
  },
  {
    name: "Ping Identity",
    logo: "/logos/ping.svg",
    intro:
      "Enterprise-grade access management platform focused on federated identity and large-scale authentication.",
    gartner:
      "Referenced in analyst reports for strong federation and complex IAM deployments.",
  },
  {
    name: "ForgeRock",
    logo: "/logos/forgerock.svg",
    intro:
      "Access management platform designed for large-scale consumer and digital identity use cases.",
    gartner:
      "Noted in market guides for CIAM and advanced access orchestration capabilities.",
  },
];

export default function AmPage() {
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
            Access Management
            <span className="block text-orange-500">
              secure access, everywhere
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
            WillWing designs access management architectures that balance strong
            security with seamless user experience.
          </p>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-red-500/30 bg-black/50 p-4">
                <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wide">
                  <AlertTriangle className="h-4 w-4" /> Weak access
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-400">
                  <li>• Password reuse</li>
                  <li>• Static MFA</li>
                  <li>• Poor user experience</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/40 bg-black p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-wide">
                  <CheckCircle2 className="h-4 w-4" /> Adaptive access
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-200">
                  <li>• Risk-based MFA</li>
                  <li>• Seamless SSO</li>
                  <li>• Continuous evaluation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AM PRODUCTS */}
      <section className="py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            Access management platforms we implement
          </h2>
          <p className="text-gray-400 max-w-2xl mb-12">
            We work across leading access management platforms to design secure,
            scalable access architectures.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {AM_PRODUCTS.map((p) => (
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
              Referenced from Gartner Access Management Magic Quadrant and Market
              Guides. Gartner does not endorse any vendor.
            </p>
          </div>
        </div>
      )}

      {/* CAPABILITIES */}
      <section className="py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            Core access management capabilities
          </h2>
          <p className="text-gray-400 max-w-2xl mb-14">
            Access decisions should be adaptive, enforceable, and user-friendly.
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
            Why enterprises choose WillWing for Access Management
          </h2>
          <p className="text-gray-400 max-w-3xl mb-10">
            Access management failures directly expose applications and data.
            WillWing designs access architectures that enforce security without
            breaking productivity.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <li>— Deep expertise across workforce, partner, and customer access</li>
            <li>— Adaptive MFA and Zero Trust-aligned designs</li>
            <li>— Seamless user experience without security trade-offs</li>
            <li>— Architectures built for scale and availability</li>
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
                Stronger authentication
              </h3>
              <p className="text-sm">
                Risk-based MFA significantly reduces account compromise.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Better user experience
              </h3>
              <p className="text-sm">
                Single sign-on and adaptive flows reduce friction.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Reduced attack surface
              </h3>
              <p className="text-sm">
                Access is continuously evaluated and enforced.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Operational resilience
              </h3>
              <p className="text-sm">
                High availability access services support business continuity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-semibold mb-4">
            Design access that users trust
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Access management is the front door to every system. Make it secure,
            resilient, and user-friendly.
          </p>
          <button className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 text-base font-medium text-black hover:bg-orange-400 transition">
            Start an Access Management discovery
          </button>
        </div>
      </section>
    </main>
  );
}
