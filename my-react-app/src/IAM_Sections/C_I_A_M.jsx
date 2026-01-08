import React, { useEffect, useRef, useState } from "react";
import {
  User,
  ShieldCheck,
  Lock,
  Globe,
  AlertTriangle,
  CheckCircle2,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * CIAM – Customer Identity & Access Management
 * Enterprise-grade, market-aligned solution page
 */

const CAPABILITIES = [
  {
    title: "Customer Authentication",
    desc: "Secure and frictionless authentication experiences for customers across web and mobile channels.",
    micro: "Passwordless • MFA • Social login",
    icon: User,
  },
  {
    title: "Identity Federation",
    desc: "Federate customer identities across brands, applications, and digital ecosystems.",
    micro: "OIDC • SAML • Social IdPs",
    icon: Globe,
  },
  {
    title: "Consent & Privacy",
    desc: "Capture, manage, and enforce customer consent in alignment with global privacy regulations.",
    micro: "GDPR • CCPA • Data minimization",
    icon: ShieldCheck,
  },
  {
    title: "Fraud & Bot Protection",
    desc: "Protect customer identities from credential stuffing, bots, and account takeover attacks.",
    micro: "Risk signals • Anomaly detection",
    icon: Lock,
  },
];

const CIAM_PRODUCTS = [
  {
    name: "Auth0",
    logo: "/logos/auth0.svg",
    intro:
      "Developer-friendly CIAM platform offering flexible authentication, authorization, and extensibility.",
    gartner:
      "Frequently referenced in Gartner CIAM Magic Quadrants for developer-focused identity platforms.",
  },
  {
    name: "Okta Customer Identity",
    logo: "/logos/okta.svg",
    intro:
      "Scalable CIAM solution designed for high-volume customer authentication and personalization use cases.",
    gartner:
      "Highlighted by analysts for scalability and reliability in large consumer environments.",
  },
  {
    name: "Ping Identity (CIAM)",
    logo: "/logos/ping.svg",
    intro:
      "Enterprise-grade CIAM capabilities with strong federation and customer access orchestration.",
    gartner:
      "Referenced in analyst research for complex B2C and B2B2C identity deployments.",
  },
  {
    name: "ForgeRock",
    logo: "/logos/forgerock.svg",
    intro:
      "CIAM platform built for large-scale digital identity journeys and omnichannel customer access.",
    gartner:
      "Noted in market guides for advanced customer identity orchestration.",
  },
];

export default function CiamPage() {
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
            Customer Identity
            <span className="block text-orange-500">
              secure, scalable, privacy-aware
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
            WillWing designs CIAM architectures that protect customer identities
            while enabling seamless digital experiences.
          </p>
        </div>

        <div className="hidden md:flex items-center justify-center">
          <div className="relative w-full max-w-md rounded-3xl border border-gray-800 bg-gradient-to-b from-gray-900 to-black p-6">
            <div className="space-y-4">
              <div className="rounded-2xl border border-red-500/30 bg-black/50 p-4">
                <div className="flex items-center gap-2 text-red-400 text-xs uppercase tracking-wide">
                  <AlertTriangle className="h-4 w-4" /> Weak customer identity
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-400">
                  <li>• Account takeover</li>
                  <li>• Poor onboarding</li>
                  <li>• Privacy risk</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-emerald-500/40 bg-black p-4">
                <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-wide">
                  <CheckCircle2 className="h-4 w-4" /> Trusted identity
                </div>
                <ul className="mt-3 space-y-1 text-[12px] text-gray-200">
                  <li>• Secure sign-up</li>
                  <li>• Frictionless login</li>
                  <li>• Privacy by design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CIAM PRODUCTS */}
      <section className="py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            CIAM platforms we implement
          </h2>
          <p className="text-gray-400 max-w-2xl mb-12">
            We help organizations select and implement CIAM platforms aligned to
            scale, security, and privacy needs.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {CIAM_PRODUCTS.map((p) => (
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
              Referenced from Gartner CIAM Magic Quadrant and Market Guides.
              Gartner does not endorse any vendor.
            </p>
          </div>
        </div>
      )}

      {/* CAPABILITIES */}
      <section className="py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-4">
            Core CIAM capabilities
          </h2>
          <p className="text-gray-400 max-w-2xl mb-14">
            Customer identity must scale securely without compromising
            experience.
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
            Why enterprises choose WillWing for CIAM
          </h2>
          <p className="text-gray-400 max-w-3xl mb-10">
            CIAM failures directly impact revenue, trust, and brand reputation.
            WillWing builds customer identity platforms that scale securely.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-300">
            <li>— Secure onboarding and authentication journeys</li>
            <li>— Privacy-first identity designs</li>
            <li>— High-scale architectures for consumer workloads</li>
            <li>— Fraud-aware access enforcement</li>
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
                Reduced fraud
              </h3>
              <p className="text-sm">
                Account takeover and bot attacks are significantly reduced.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Improved conversion
              </h3>
              <p className="text-sm">
                Frictionless onboarding increases sign-up completion rates.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Regulatory compliance
              </h3>
              <p className="text-sm">
                Consent and privacy controls align with global regulations.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-black/40 p-6">
              <h3 className="text-lg font-medium text-orange-500 mb-2">
                Brand trust
              </h3>
              <p className="text-sm">
                Customers trust platforms that protect their identities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-semibold mb-4">
            Build customer identity that scales
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Customer identity is part of your digital product. Design it with
            security and experience in mind.
          </p>
          <button className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 text-base font-medium text-black hover:bg-orange-400 transition">
            Start a CIAM discovery
          </button>
        </div>
      </section>
    </main>
  );
}
