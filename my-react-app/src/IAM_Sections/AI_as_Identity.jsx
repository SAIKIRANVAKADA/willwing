import React, { useEffect, useRef } from "react";
import { Shield, AlertTriangle, CheckCircle2, Layers, Network, Brain } from "lucide-react";
import gsap from "gsap";

/**
 * IAM as Identity – Master Narrative Page
 * Inspired by willwingtech.com/ai-as-identity
 * Concept-led, not product-led
 */

export default function IamAsIdentityPage() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.fromTo(
      heroRef.current.children,
      { opacity: 0, y: 36 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" }
    );
  }, []);

  return (
    <main className="bg-black text-gray-100 overflow-hidden">

      {/* HERO – THESIS */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-36">
        <div ref={heroRef} className="space-y-10">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight">
            Smarter Access Starts with AI-Driven IAM
            <span className="block text-orange-500">IAM as Identity</span>
            <span className="block">The control plane for modern enterprises.</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            AI-driven Identity and Access Management (IAM) empowers organizations to manage digital identities and control access with greater intelligence, speed, and security. By combining behavior analytics, risk signals, and automation, identity evolves from static rules into a proactive control layer that adapts continuously to how the business operates.
          </p>
        </div>
      </section>

      {/* WHY AI-DRIVEN IAM MATTERS */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Why AI-Driven IAM Matters</h2>
          <div className="grid sm:grid-cols-2 gap-10">

            <div className="p-6 rounded-2xl border border-red-500/30 bg-black/40">
              <div className="flex items-center gap-2 text-red-400 text-xs uppercase">
                <AlertTriangle className="h-4 w-4" /> Without AI-driven IAM
              </div>
              <ul className="mt-4 space-y-2 text-sm text-gray-400 list-disc list-inside">
                <li>Static, rule-based access decisions</li>
                <li>Manual provisioning and reviews</li>
                <li>Delayed threat detection</li>
                <li>High operational overhead</li>
              </ul>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-500/40 bg-black/40">
              <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase">
                <CheckCircle2 className="h-4 w-4" /> With AI-driven IAM
              </div>
              <ul className="mt-4 space-y-2 text-sm text-gray-200 list-disc list-inside">
                <li>Risk-based access decisions in real time</li>
                <li>Faster onboarding and role assignment</li>
                <li>Proactive threat detection</li>
                <li>Continuous compliance evidence</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* CONTROL PLANE CONCEPT */}
      <section className="py-32 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold">AI as the intelligence layer for identity</h2>
            <p className="text-gray-400 max-w-xl">
              AI-enhanced IAM continuously evaluates identity context — user behavior, device posture, location, and access patterns — to make dynamic access decisions across workforce, customers, and privileged users.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-gray-800 p-4 text-sm flex items-center gap-2">
              <Layers className="h-4 w-4 text-orange-400" /> IGA
            </div>
            <div className="rounded-xl border border-gray-800 p-4 text-sm flex items-center gap-2">
              <Network className="h-4 w-4 text-orange-400" /> AM
            </div>
            <div className="rounded-xl border border-gray-800 p-4 text-sm flex items-center gap-2">
              <Shield className="h-4 w-4 text-orange-400" /> PAM
            </div>
            <div className="rounded-xl border border-gray-800 p-4 text-sm flex items-center gap-2">
              <Brain className="h-4 w-4 text-orange-400" /> CIAM
            </div>
          </div>
        </div>
      </section>

      {/* HOW WILLWING BUILDS IT */}
      <section className="py-28 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-10">How WillWing delivers AI-driven IAM</h2>
          <div className="grid sm:grid-cols-3 gap-8 text-gray-300">
            <div className="p-6 rounded-2xl border border-gray-800 bg-black/40">
              <h3 className="text-lg font-medium text-orange-500 mb-2">Design-first</h3>
              <p className="text-sm">We design intelligent identity architectures where AI enhances access decisions, not just automates tasks.</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-800 bg-black/40">
              <h3 className="text-lg font-medium text-orange-500 mb-2">Platform-agnostic</h3>
              <p className="text-sm">We implement across leading IAM platforms without vendor lock-in.</p>
            </div>
            <div className="p-6 rounded-2xl border border-gray-800 bg-black/40">
              <h3 className="text-lg font-medium text-orange-500 mb-2">Operationalized</h3>
              <p className="text-sm">AI-powered controls operate continuously and adapt as usage patterns change, without increasing manual effort.</p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="py-28 border-t border-gray-800 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold mb-6">Business outcomes of AI-driven IAM</h2>
          <ul className="grid sm:grid-cols-2 gap-6 text-gray-300">
            <li className="rounded-2xl border border-gray-800 p-6">Smarter, risk-based access control</li>
            <li className="rounded-2xl border border-gray-800 p-6">Enhanced compliance and audit readiness</li>
            <li className="rounded-2xl border border-gray-800 p-6">Faster onboarding and access changes</li>
            <li className="rounded-2xl border border-gray-800 p-6">Reduced operational costs through automation</li>
          </ul>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-semibold mb-4">Transform IAM with AI</h2>
          <p className="text-gray-400 text-lg mb-10">
            AI transforms IAM into a proactive, adaptive security layer that supports business agility, resilience, and growth.
          </p>
          <button className="inline-flex items-center justify-center rounded-xl bg-orange-500 px-8 py-4 text-base font-medium text-black hover:bg-orange-400 transition">
            Start an IAM discovery
          </button>
        </div>
      </section>

    </main>
  );
}
