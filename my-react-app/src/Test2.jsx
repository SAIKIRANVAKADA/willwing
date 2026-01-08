
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// ---------------- NAV CONFIG ----------------

const NAV = [
  { id: "services",   label: "Services",      href: "#/services",      dropdown: true },
  { id: "technology", label: "Technology",    href: "#/technology",    dropdown: true },
  { id: "iam",        label: "IAM Solutions", href: "#/iam-solutions", dropdown: true },
  { id: "pricing",    label: "Pricing",       href: "#/pricing",       dropdown: false },
  { id: "careers",    label: "Careers",       href: "#/careers",       dropdown: false },
];

const SERVICES = [
  { label: "Advisory & Assessment",  href: "#/advisory",           desc: "Strategy, roadmaps & architecture" },
  { label: "Professional Services", href: "#/implementation",     desc: "Implementations & integrations" },
  { label: "Managed Services",       href: "#/managed",            desc: "SLA-backed operations & monitoring" },
  { label: "Staff Augmentation",     href: "#/staff-augmentation", desc: "Vetted engineers and specialists" },
];

const TECHNOLOGY = [
  { label: "Identity Platforms",     href: "#/tech/identity-platforms",  desc: "SailPoint, Okta, Ping, CyberArk" },
  { label: "Security Engineering",   href: "#/tech/security-engineering", desc: "Zero Trust, PAM, SSO, MFA" },
  { label: "Cloud & DevOps",         href: "#/tech/cloud-devops",         desc: "Azure, AWS, GCP and automation" },
  { label: "Data & Analytics",       href: "#/tech/data-analytics",       desc: "Dashboards, observability & insights" },
];

const IAM_SOLUTIONS = [
  { label: "Access Governance",      href: "#/iam/governance",     desc: "Certifications, SoD, policy controls" },
  { label: "Lifecycle Management",   href: "#/iam/lcm",            desc: "Joiner–Mover–Leaver automation" },
  { label: "Role Engineering",       href: "#/iam/roles",          desc: "Role mining, modeling & optimization" },
  { label: "Application Onboarding", href: "#/iam/app-onboarding", desc: "Connectors and target systems" },
];

const MEGA_CONTENT = {
  services: {
    intro: "Explore our key services for digital identity and enterprise security.",
    items: SERVICES,
    quickLinks: [
      { label: "Case Studies",  href: "#/case-studies" },
      { label: "Contact Sales", href: "#/contact" },
      { label: "Resources",     href: "#/resources" },
    ],
  },
  technology: {
    intro: "Discover the technologies and platforms we build and operate on.",
    items: TECHNOLOGY,
    quickLinks: [
      { label: "Tech Stack Overview",     href: "#/tech/overview" },
      { label: "Architecture Blueprints", href: "#/tech/blueprints" },
      { label: "Platform Integrations",   href: "#/tech/integrations" },
    ],
  },
  iam: {
    intro: "See how our IAM solutions secure identities across your enterprise.",
    items: IAM_SOLUTIONS,
    quickLinks: [
      { label: "Solution Overview",        href: "#/iam/overview" },
      { label: "Implementation Playbooks", href: "#/iam/playbooks" },
      { label: "Best Practices",           href: "#/iam/best-practices" },
    ],
  },
};

// --------------- NAVBAR ----------------

function NavbarAnimated() {
  const wrapperRef = useRef(null);
  const haloRef = useRef(null);
  const underlineRef = useRef(null);
  const dropdownRef = useRef(null);
  const tlRef = useRef(null);

  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState(null);

  // Effects
  useEffect(() => {
    if (underlineRef.current) gsap.set(underlineRef.current, { autoAlpha: 0 });
    if (haloRef.current) gsap.set(haloRef.current, { autoAlpha: 0, scale: 0.85 });

    if (dropdownRef.current) {
      const tl = gsap.timeline({ paused: true });
      tl.set(dropdownRef.current, {
        display: "block",
        rotationX: -60,
        autoAlpha: 0,
        transformOrigin: "top center",
      });
      tl.to(dropdownRef.current, {
        rotationX: 0,
        autoAlpha: 1,
        duration: 0.45,
        ease: "power3.out",
      });
      tlRef.current = tl;
    }
  }, []);

  function positionHalo(el) {
    if (!wrapperRef.current || !el) return;
    const parent = wrapperRef.current.getBoundingClientRect();
    const rect = el.getBoundingClientRect();

    gsap.to(haloRef.current, {
      x: rect.left - parent.left + rect.width / 2 - 112,
      y: rect.top - parent.top + rect.height / 2 - 24,
      autoAlpha: 1,
      scale: 1,
      duration: 0.2,
      ease: "power3.out",
    });

    gsap.to(underlineRef.current, {
      x: rect.left - parent.left,
      width: rect.width,
      autoAlpha: 1,
      duration: 0.2,
      ease: "power3.out",
    });
  }

  function openMenu(id, trigger) {
    setActiveMenu(id);
    positionHalo(trigger);
    tlRef.current?.restart();
  }

  function closeMenu() {
    gsap.to([haloRef.current, underlineRef.current], {
      autoAlpha: 0,
      duration: 0.2,
      ease: "power2.out",
    });
    tlRef.current?.reverse();
    setActiveMenu(null);
  }

  const mega = activeMenu ? MEGA_CONTENT[activeMenu] : null;

  // Render
  return (
    <header className="sticky top-0 z-50 bg-[#0F0F0F]/95 backdrop-blur border-b border-black relative">
      <div onMouseLeave={closeMenu} className="mx-auto max-w-7xl relative">
        <nav
          ref={wrapperRef}
          className="flex items-center justify-between px-4 sm:px-6 h-16 sm:h-20"
        >
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-[rgba(232,118,48,0.18)] flex items-center justify-center text-xs font-semibold text-[rgb(232,118,48)]">W</div>
            <span className="hidden sm:inline font-semibold text-slate-100 tracking-tight">WillWing</span>
          </div>

          {/* Desktop Nav (lg and up) */}
          <div className="hidden  lg:flex items-center gap-1 relative">
            <div ref={haloRef} className="pointer-events-none absolute -z-10 h-12 w-56 rounded-full bg-[rgba(232,118,48,0.22)] blur-2xl" />
            <span ref={underlineRef} className="absolute -bottom-1 h-0.5 bg-[rgb(232,118,48)] rounded-full" />

            {NAV.map((n) => (
              <div
                key={n.id}
                onMouseEnter={(e) =>
                  n.dropdown && openMenu(n.id, e.currentTarget.querySelector("[data-nav-item]"))
                }
              >
                {n.dropdown ? (
                  <button
                    data-nav-item
                    className="px-3 py-2 text-slate-200 hover:text-[rgb(232,118,48)] font-medium tracking-tight"
                  >
                    {n.label}
                  </button>
                ) : (
                  <a
                    href={n.href}
                    className="px-3 py-2 text-slate-200 hover:text-[rgb(232,118,48)] font-medium tracking-tight"
                  >
                    {n.label}
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Mobile toggle (show until lg) */}
          <button
            className="lg:hidden text-slate-200"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <span className="block h-0.5 w-5 bg-slate-200" />
              <span className="block h-0.5 w-5 bg-slate-200" />
              <span className="block h-0.5 w-5 bg-slate-200" />
            </div>
          </button>
        </nav>

        {/* Desktop Dropdown (absolute overlay, does not push content) */}
        {mega && (
          <div
            ref={dropdownRef}
            className="absolute left-0 right-0 top-full bg-[#0F0F0F] border-t border-slate-800 shadow-[0_26px_50px_rgba(0,0,0,0.6)]"
            onMouseEnter={() => tlRef.current?.play()}
          >
            <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
              <div>
                <p className="text-sm text-slate-400 mb-3">{mega.intro}</p>
                <ul className="space-y-2">
                  {mega.items.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="block px-2 py-2 rounded-md hover:bg-[#151515] text-slate-100"
                      >
                        <div className="font-medium">{item.label}</div>
                        <div className="text-xs text-slate-400">{item.desc}</div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#151515] p-6 rounded-lg">
                <h4 className="text-sm font-semibold text-slate-300">Quick Links</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {mega.quickLinks.map((q) => (
                    <li key={q.href}>
                      <a href={q.href} className="hover:text-[rgb(232,118,48)]">
                        {q.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu (for sm/md, up to lg) */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0F0F0F] border-t border-slate-800">
          <div className="px-4 py-4 space-y-2">
            {NAV.map((n) => (
              <div key={n.id}>
                {!n.dropdown && (
                  <a href={n.href} className="block py-2 text-slate-200">
                    {n.label}
                  </a>
                )}
                {n.dropdown && (
                  <button
                    className="w-full text-left py-2 text-slate-200"
                    onClick={() => setMobileSection((s) => (s === n.id ? null : n.id))}
                  >
                    {n.label}
                  </button>
                )}
                {n.dropdown && mobileSection === n.id && (
                  <div className="pl-3 space-y-1">
                    {MEGA_CONTENT[n.id].items.map((i) => (
                      <a key={i.href} href={i.href} className="block py-1 text-sm text-slate-400">
                        {i.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default function App() {
  return <NavbarAnimated />;
}

// ---------------- RUNTIME TESTS ----------------
// if (typeof window !== "undefined") {
//   console.assert(NAV.length === 5, "NAV length should be 5");
//   console.assert(SERVICES.length === 4, "Services count should be 4");
//   console.assert(TECHNOLOGY.length === 4, "Technology count should be 4");
//   console.assert(IAM_SOLUTIONS.length === 4, "IAM count should be 4");
// }
