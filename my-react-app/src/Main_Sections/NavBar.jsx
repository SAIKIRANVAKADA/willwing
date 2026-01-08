import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Link } from "react-router-dom";

// ---------------- NAV CONFIG ----------------

const NAV = [
  { id: "services", label: "Services", to: "/services", dropdown: true },
  { id: "technology", label: "Technology", to: "/technology", dropdown: true },
  { id: "iam", label: "IAM Solutions", to: "/iam-solutions", dropdown: true },
  { id: "about", label: "About Us", to: "/about", dropdown: false },
  { id: "careers", label: "Careers", to: "/careers", dropdown: false },
];

const SERVICES = [
  { label: "Advisory & Assessment", to: "/services/advisory", desc: "Strategy, roadmaps & architecture" },
  { label: "Professional Services", to: "/services/implementation", desc: "Implementations & integrations" },
  { label: "Managed Services", to: "/services/managed", desc: "SLA-backed operations & monitoring" },
  { label: "Staff Augmentation", to: "/services/staff-augmentation", desc: "Vetted engineers and specialists" },
];

const TECHNOLOGY = [
  { label: "Web Technology", to: "/technology/web", desc: "Frontend, backend & platforms" },
  { label: "AI Technology", to: "/technology/ai", desc: "ML, automation & intelligence" },
  { label: "IAM & Cybersecurity", to: "/technology/iam-cybersecurity", desc: "Zero Trust, PAM, IAM" },
  { label: "Mobility & Cloud", to: "/technology/mobility-cloud", desc: "Cloud-native & mobility solutions" },
];

const IAM_SOLUTIONS = [
  { label: "IGA", to: "/iam-solutions/iga", desc: "Certifications & SoD" },
  { label: "AM", to: "/iam-solutions/am", desc: "SSO, MFA & federation" },
  { label: "CIAM", to: "/iam-solutions/ciam", desc: "Customer identity platforms" },
  { label: "PAM", to: "/iam-solutions/pam", desc: "Privileged access security" },
];


const MEGA_CONTENT = {
  services: {
    intro: "Explore our key services for digital identity and enterprise security.",
    items: SERVICES,
    quickLinks: [
      { label: "Case Studies", to: "/case-studies" },
      { label: "Contact Sales", to: "/contact" },
      { label: "Resources", to: "/resources" },
    ],
  },
  technology: {
    intro: "Discover the technologies and platforms we build and operate on.",
    items: TECHNOLOGY,
    quickLinks: [
      { label: "Tech Stack Overview", to: "/technology" },
      { label: "Architecture Blueprints", to: "/technology/blueprints" },
      { label: "Platform Integrations", to: "/technology/integrations" },
    ],
  },
  iam: {
    intro: "See how our IAM solutions secure identities across your enterprise.",
    items: IAM_SOLUTIONS,
    quickLinks: [
      { label: "Solution Overview", to: "/iam-solutions" },
      { label: "Implementation Playbooks", to: "/iam/playbooks" },
      { label: "Best Practices", to: "/iam/best-practices" },
    ],
  },
};

// ---------------- NAVBAR ----------------

export default function NavBar() {
  const wrapperRef = useRef(null);
  const haloRef = useRef(null);
  const underlineRef = useRef(null);
  const dropdownRef = useRef(null);
  const tlRef = useRef(null);
  const closeTimer = useRef(null);
  const switchRef = useRef({ pendingMenu: null, pendingTrigger: null });

  const [activeMenu, setActiveMenu] = useState(null);

  // Init halo + underline
  useEffect(() => {
    gsap.set(underlineRef.current, { scaleX: 0, autoAlpha: 0, transformOrigin: "left center" });
    gsap.set(haloRef.current, { autoAlpha: 0, scale: 0.85 });
  }, []);

  function positionHalo(el) {
    if (!wrapperRef.current || !el) return;
    const parent = wrapperRef.current.getBoundingClientRect();
    const rect = el.getBoundingClientRect();

    const x = rect.left - parent.left + rect.width / 2 - 112;
    const y = rect.top - parent.top + rect.height / 2 - 24;

    gsap.to(haloRef.current, { x, y, autoAlpha: 1, scale: 1, duration: 0.18, ease: "power3.out", overwrite: true });
    gsap.to(underlineRef.current, {
      x: rect.left - parent.left,
      width: rect.width,
      autoAlpha: 1,
      duration: 0.18,
      ease: "power3.out",
      overwrite: true,
    });
  }

  function hideHalo() {
    gsap.to(haloRef.current, { autoAlpha: 0, scale: 0.85, duration: 0.18, ease: "power2.out" });
    gsap.to(underlineRef.current, { autoAlpha: 0, width: 0, duration: 0.18, ease: "power2.out" });
  }

  // Dropdown timeline (single instance)
  useEffect(() => {
    if (!dropdownRef.current || tlRef.current) return;

    const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

    tl.set(dropdownRef.current, {
      display: "block",
      rotationX: -85,
      transformOrigin: "top center",
      autoAlpha: 0,
    });

    tl.to(dropdownRef.current, { rotationX: 0, autoAlpha: 1, duration: 0.55 }, 0);

    tl.eventCallback("onReverseComplete", () => {
      const { pendingMenu, pendingTrigger } = switchRef.current;

      if (pendingMenu && pendingTrigger) {
        switchRef.current = { pendingMenu: null, pendingTrigger: null };
        setActiveMenu(pendingMenu);
        positionHalo(pendingTrigger);
        tl.play(0);
      } else {
        gsap.set(dropdownRef.current, { display: "none" });
        setActiveMenu(null);
        hideHalo();
      }
    });

    tlRef.current = tl;
  }, []);

  function openMenu(menuId, trigger) {
    if (closeTimer.current) clearTimeout(closeTimer.current);

    if (!activeMenu) {
      setActiveMenu(menuId);
      positionHalo(trigger);
      tlRef.current.play(0);
      return;
    }

    if (activeMenu === menuId) {
      positionHalo(trigger);
      return;
    }

    switchRef.current = { pendingMenu: menuId, pendingTrigger: trigger };
    tlRef.current.reverse();
  }

  function scheduleClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      switchRef.current = { pendingMenu: null, pendingTrigger: null };
      tlRef.current.reverse();
    }, 120);
  }

  const mega = activeMenu ? MEGA_CONTENT[activeMenu] : null;

  return (
    <header className="bg-[#0F0F0F]/95 backdrop-blur sticky top-0 z-50 border-b border-black">
      <nav
        ref={wrapperRef}
        className="relative mx-auto max-w-7xl flex items-center justify-between gap-4 px-4 sm:px-6 py-3"
        onMouseLeave={scheduleClose}
      >
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-[rgba(232,118,48,0.18)] flex items-center justify-center text-xs font-semibold text-[rgb(232,118,48)]">
            W
          </div>
          <span className="hidden sm:inline font-semibold text-slate-100">Will<span className="text-orange-400">Wing</span></span>
        </Link>

        {/* Halo + underline */}
        <div ref={haloRef} className="pointer-events-none absolute -z-10 h-12 w-56 rounded-full bg-[rgba(232,118,48,0.22)] blur-2xl" />
        <span ref={underlineRef} className="absolute -bottom-1 h-0.5 bg-[rgb(232,118,48)] rounded-full" />

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV.map((n) => (
            <div
              key={n.id}
              onMouseEnter={(e) => n.dropdown && openMenu(n.id, e.currentTarget.querySelector("[data-nav-item]"))}
            >
              <Link
                data-nav-item
                to={n.to}
                className="px-3 py-2 font-medium text-slate-200 hover:text-[rgb(232,118,48)]"
              >
                {n.label}
              </Link>
            </div>
          ))}
        </div>

        {/* Dropdown */}
        <div className="pointer-events-none absolute left-0 right-0 top-full z-40" style={{ perspective: 1200 }}>
          <div
            ref={dropdownRef}
            className="pointer-events-auto mx-auto max-w-7xl bg-[#0F0F0F] shadow-[0_26px_50px_rgba(0,0,0,0.65)] ring-1 ring-black"
            style={{ display: "none", transformStyle: "preserve-3d" }}
            onMouseLeave={scheduleClose}
          >
            {mega && (
              <div className="grid grid-cols-1 md:grid-cols-3">
                <div className="md:col-span-2 p-6 border-b md:border-b-0 md:border-r border-slate-800">
                  <p className="text-sm text-slate-400 mb-4">{mega.intro}</p>
                  <ul className="space-y-2">
                    {mega.items.map((item) => (
                      <li key={item.to}>
                        <Link to={item.to} className="block rounded-lg px-3 py-2 text-sm text-slate-100 hover:bg-[#151515]">
                          <div className="font-medium">{item.label}</div>
                          <div className="text-xs text-slate-400">{item.desc}</div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-6 bg-[#141414]">
                  <h4 className="text-sm font-semibold text-slate-300">Quick Links</h4>
                  <ul className="mt-3 space-y-2 text-sm">
                    {mega.quickLinks.map((q) => (
                      <li key={q.to}>
                        <Link to={q.to} className="hover:text-[rgb(232,118,48)]">
                          {q.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
