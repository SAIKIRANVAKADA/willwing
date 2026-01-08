import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ScrollTrigger from 'gsap/ScrollTrigger';
import {
  Sparkles,
  Gauge,
  Layers,
  Code2,
  BarChart3,
  Infinity,
  Lightbulb,
  Rocket,
  CheckCircle2,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ---------- UI ----------
function MagneticButton({ children }) {
  return (
    <button className="bg-orange-500 text-white hover:bg-orange-400 px-6 sm:px-8 md:px-10 py-4 sm:py-5 text-base sm:text-lg font-semibold rounded-xl transition-transform hover:scale-105">
      {children}
    </button>
  );
}

// ---------- DATA ----------
const capabilities = [
  {
    title: 'Cinematic Animations',
    description:
      'GSAP-powered motion design that captivates. Every interaction feels intentional, responsive, and beautiful.',
    features: ['Scroll-pinned sequences', 'Parallax depth', 'Magnetic interactions', 'Staggered reveals'],
    icon: Sparkles,
  },
  {
    title: 'Performance Engineering',
    description: 'Built for speed. Optimized delivery ensures smooth 60fps experiences.',
    features: ['Core Web Vitals', 'Code splitting', 'GPU acceleration'],
    icon: Gauge,
  },
  {
    title: 'Design Systems',
    description: 'Component-based architecture with Tailwind and strict consistency.',
    features: ['Reusable components', 'Accessibility', 'Brand tokens'],
    icon: Layers,
  },
  {
    title: 'Interactive Excellence',
    description: 'Micro-interactions and UX polish for enterprise products.',
    features: ['Hover animations', 'Motion feedback', 'Loading states'],
    icon: Code2,
  },
  {
    title: 'Data Visualization',
    description: 'Complex data transformed into animated dashboards and charts.',
    features: ['Charts', 'Dashboards', 'Real-time updates'],
    icon: BarChart3,
  },
  {
    title: 'Enterprise Scale',
    description: 'Security-first, audit-ready, production-hardened delivery.',
    features: ['Compliance', 'Observability', 'Reliability'],
    icon: Infinity,
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Discovery & Strategy',
    desc: 'We define the experience and technical architecture.',
    icon: Lightbulb,
  },
  {
    num: '02',
    title: 'Design Systems',
    desc: 'Scalable UI foundations tailored to your brand.',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Prototyping',
    desc: 'High-fidelity interactive prototypes.',
    icon: Sparkles,
  },
  {
    num: '04',
    title: 'Engineering',
    desc: 'Production-grade performance and quality.',
    icon: Code2,
  },
  {
    num: '05',
    title: 'Launch & Scale',
    desc: 'Confident deployment and optimization.',
    icon: Rocket,
  },
];

export default function WebTechnology() {
  const heroRef = useRef(null);
  const metricsRef = useRef(null);
  const capabilitiesRef = useRef(null);
  const processRef = useRef(null);

  // ---------- HERO ----------
  useGSAP(
    () => {
      const titleEl = heroRef.current?.querySelector('[data-hero-title]');
      if (!titleEl) return;

      const text = titleEl.textContent || '';
      titleEl.innerHTML = text
        .split('')
        .map((c) => `<span class=\"inline-block\">${c === ' ' ? '&nbsp;' : c}</span>`)
        .join('');

      gsap.from(titleEl.querySelectorAll('span'), {
        opacity: 0,
        y: 80,
        rotationZ: -25,
        duration: 0.8,
        stagger: 0.02,
        ease: 'back.out',
      });

      gsap.to('[data-float-orb]', {
        y: (i) => (i % 2 === 0 ? -60 : 60),
        x: (i) => (i % 2 === 0 ? 40 : -40),
        duration: (i) => 6 + i * 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: heroRef }
  );

  // ---------- METRICS ----------
  useGSAP(
    () => {
      const items = gsap.utils.toArray('[data-metric-item]');
      items.forEach((item, i) => {
        const bar = item.querySelector('[data-metric-bar]');
        const num = item.querySelector('[data-metric-number]');
        const target = Number(num?.dataset.value || 0);

        ScrollTrigger.create({
          trigger: item,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(item, { opacity: 1, y: 0, duration: 0.5, delay: i * 0.1 });
            if (bar) {
              gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', duration: 1 });
            }
            if (num) {
              gsap.fromTo(
                { v: 0 },
                { v: target },
                {
                  duration: 1,
                  onUpdate() {
                    num.textContent = Math.round(this.targets()[0].v);
                  },
                }
              );
            }
          },
        });

        gsap.set(item, { opacity: 0, y: 30 });
      });
    },
    { scope: metricsRef }
  );

  // ---------- CAPABILITIES ----------
  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-capability-card]');

      cards.forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 85%',
          onEnter: () => {
            gsap.to(card, { opacity: 1, y: 0, rotationY: 0, duration: 0.7, delay: i * 0.08 });
            gsap.to(card.querySelectorAll('[data-feature-item]'), {
              opacity: 1,
              x: 0,
              stagger: 0.05,
              duration: 0.4,
            });
          },
        });

        gsap.set(card, { opacity: 0, y: 40, rotationY: 30 });
        gsap.set(card.querySelectorAll('[data-feature-item]'), { opacity: 0, x: -12 });

        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            scale: 1.04,
            boxShadow: '0 25px 60px rgba(255,136,34,0.3)',
            duration: 0.3,
          });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            scale: 1,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            duration: 0.3,
          });
        });
      });
    },
    { scope: capabilitiesRef }
  );

  // ---------- PROCESS (hover-only glow) ----------
  useGSAP(
    () => {
      const steps = gsap.utils.toArray('[data-process-card]');

      steps.forEach((step, i) => {
        const numberEl = step.querySelector('[data-step-number]');

        ScrollTrigger.create({
          trigger: step,
          start: 'top 80%',
          onEnter: () => {
            gsap.to(step, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              delay: i * 0.12,
              ease: 'elastic.out(1.1,0.5)',
            });
          },
          onLeaveBack: () => {
            gsap.to(step, {
              opacity: 0,
              y: 40,
              scale: 0.9,
              duration: 0.4,
              ease: 'power2.in',
            });
          },
        });

        gsap.set(step, {
          opacity: 0,
          y: 40,
          scale: 0.9,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
        });

        step.addEventListener('mouseenter', () => {
          gsap.to(step, {
            scale: 1.05,
            boxShadow: '0 25px 60px rgba(255,136,34,0.35)',
            duration: 0.3,
          });
          if (numberEl) {
            gsap.to(numberEl, { scale: 1.15, color: '#fb923c', duration: 0.25 });
          }
        });

        step.addEventListener('mouseleave', () => {
          gsap.to(step, {
            scale: 1,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            duration: 0.3,
          });
          if (numberEl) {
            gsap.to(numberEl, { scale: 1, color: 'rgba(251,146,60,0.7)', duration: 0.25 });
          }
        });
      });
    },
    { scope: processRef }
  );

  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center px-4 sm:px-6">
        <div className="absolute inset-0">
          <div data-float-orb className="absolute -top-32 -right-32 w-72 sm:w-96 h-72 sm:h-96 bg-orange-500/20 rounded-full blur-3xl" />
          <div data-float-orb className="absolute top-1/2 -left-32 w-72 sm:w-96 h-72 sm:h-96 bg-purple-500/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 text-center max-w-5xl">
          <h1
            data-hero-title
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 sm:mb-8 leading-tight"
          >
            We Build Experiences
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/70 mb-8 sm:mb-12">
            Cinematic animations. Enterprise performance. Precision engineering.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <MagneticButton>Start a Project</MagneticButton>
            <button className="border border-white/30 px-6 sm:px-8 py-4 sm:py-5 rounded-xl">See Work</button>
          </div>
        </div>
      </section>

      <section ref={metricsRef} className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            { label: 'Performance Score', value: 95 },
            { label: 'Page Load (s)', value: 3 },
            { label: 'Client Satisfaction', value: 100 },
          ].map((m, i) => (
            <div key={i} data-metric-item className="p-6 sm:p-8 border border-white/10 rounded-2xl">
              <div className="h-2 bg-white/10 rounded mb-4 overflow-hidden">
                <div data-metric-bar className="h-full bg-orange-400 scale-x-0" />
              </div>
              <div data-metric-number data-value={m.value} className="text-3xl sm:text-4xl font-bold text-orange-400">
                0
              </div>
              <p className="text-white/60 mt-2 text-sm sm:text-base">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section ref={capabilitiesRef} className="py-20 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {capabilities.map((c, i) => (
            <div key={i} data-capability-card className="p-6 sm:p-8 border border-white/10 rounded-2xl bg-white/5 cursor-pointer">
              <c.icon className="w-7 h-7 sm:w-8 sm:h-8 text-orange-400 mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold mb-3">{c.title}</h3>
              <p className="text-white/70 mb-4 text-sm sm:text-base">{c.description}</p>
              <ul className="space-y-2">
                {c.features.map((f) => (
                  <li key={f} data-feature-item className="flex items-center gap-2 text-white/60 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-orange-400" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section ref={processRef} className="py-20 sm:py-28 px-4 sm:px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto mb-12 sm:mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Engagement Process</h2>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            A structured, collaborative approach that guides each engagement from discovery to delivery and scale.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {processSteps.map((s, i) => (
            <div key={i} data-process-card className="p-6 border border-white/10 rounded-2xl">
              <div data-step-number className="text-3xl sm:text-4xl text-orange-400 mb-4">
                {s.num}
              </div>
              <s.icon className="w-6 h-6 text-orange-400 mb-3" />
              <h4 className="font-bold mb-2">{s.title}</h4>
              <p className="text-white/60 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

