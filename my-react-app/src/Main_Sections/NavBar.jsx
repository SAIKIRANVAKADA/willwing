import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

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

// Desktop dropdown content
const DESKTOP_DROPDOWN_CONTENT = {
  services: {
    intro: "Explore our key services for digital identity and enterprise security.",
    items: SERVICES
  },
  technology: {
    intro: "Discover the technologies and platforms we build and operate on.",
    items: TECHNOLOGY
  },
  iam: {
    intro: "See how our IAM solutions secure identities across your enterprise.",
    items: IAM_SOLUTIONS
  },
};

// Mobile content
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

// Helper function to determine if path matches
const isPathActive = (path, currentPath) => {
  if (path === '/') return currentPath === '/';
  
  if (currentPath === path) return true;
  
  if (currentPath.startsWith(path + '/')) return true;
  
  if (path === '/services' && currentPath.startsWith('/services/')) return true;
  
  if (path === '/technology' && currentPath.startsWith('/technology/')) return true;
  
  if (path === '/iam-solutions' && currentPath.startsWith('/iam-solutions/')) return true;
  
  return false;
};

// Helper function to get active main nav ID from path
const getActiveNavIdFromPath = (path) => {
  for (const nav of NAV) {
    if (isPathActive(nav.to, path)) {
      return nav.id;
    }
  }
  return null;
};

// ---------------- MAIN NAVBAR COMPONENT ----------------
export default function NavBar() {
  const wrapperRef = useRef(null);
  const dropdownRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const mobileOverlayRef = useRef(null);
  const accordionContentRefs = useRef({});
  const accordionWrapperRefs = useRef({});
  const closeTimer = useRef(null);

  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [activeNavId, setActiveNavId] = useState(null);
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // Update active nav based on current path
  useEffect(() => {
    const activeId = getActiveNavIdFromPath(location.pathname);
    setActiveNavId(activeId);
  }, [location.pathname]);

  // Handle dropdown visibility with timeout
  const handleMouseEnter = (menuId) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(menuId);
    setIsDropdownVisible(true);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setIsDropdownVisible(false);
      setActiveMenu(null);
    }, 150);
  };

  const handleDropdownMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  // Mobile functions
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setExpandedAccordion(null);
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleAccordion = (menuId) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    const content = accordionContentRefs.current[menuId];
    const wrapper = accordionWrapperRefs.current[menuId];
    
    if (!content || !wrapper) {
      setIsAnimating(false);
      return;
    }

    if (expandedAccordion === menuId) {
      // Close accordion
      wrapper.style.height = '0px';
      wrapper.style.opacity = '0';
      wrapper.style.overflow = 'hidden';
      
      setTimeout(() => {
        setExpandedAccordion(null);
        setIsAnimating(false);
      }, 300);
    } else {
      // Close any open accordion first
      if (expandedAccordion && accordionWrapperRefs.current[expandedAccordion]) {
        const prevWrapper = accordionWrapperRefs.current[expandedAccordion];
        prevWrapper.style.height = '0px';
        prevWrapper.style.opacity = '0';
        prevWrapper.style.overflow = 'hidden';
      }

      // Open new accordion
      setExpandedAccordion(menuId);
      
      // Get content height
      const contentHeight = content.scrollHeight;
      
      // Animate opening
      setTimeout(() => {
        wrapper.style.height = contentHeight + 'px';
        wrapper.style.opacity = '1';
        
        setTimeout(() => {
          wrapper.style.overflow = 'visible';
          wrapper.style.height = 'auto';
          setIsAnimating(false);
        }, 300);
      }, 50);
    }
  };

  const desktopContent = activeMenu ? DESKTOP_DROPDOWN_CONTENT[activeMenu] : null;

  return (
    <>
      <header className="bg-[#0F0F0F]/95 backdrop-blur sticky top-0 z-50 border-b border-black">
        <nav
          ref={wrapperRef}
          className="relative mx-auto max-w-7xl flex items-center justify-between gap-4 px-4 sm:px-6 py-3"
          onMouseLeave={handleMouseLeave}
        >
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-9 w-9 rounded-lg bg-[rgba(232,118,48,0.18)] flex items-center justify-center text-xs font-semibold text-[rgb(232,118,48)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
              W
            </div>
            <span className="hidden sm:inline font-semibold text-slate-100 transition-all duration-300 group-hover:text-[rgb(232,118,48)]">
              Will<span className="text-orange-400">Wing</span>
            </span>
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col justify-center items-center group"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 rounded-sm group-hover:bg-[rgb(232,118,48)] ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`} />
            <span className={`block w-6 h-0.5 bg-white my-1 transition-all duration-300 rounded-sm group-hover:bg-[rgb(232,118,48)] ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 rounded-sm group-hover:bg-[rgb(232,118,48)] ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'}`} />
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => {
              const isActive = activeNavId === n.id;
              return (
                <div
                  key={n.id}
                  onMouseEnter={() => n.dropdown && handleMouseEnter(n.id)}
                  className="relative"
                >
                  <Link
                    to={n.to}
                    className={`px-3 py-2 font-medium transition-all duration-150 relative group/nav-item ${
                      isActive 
                        ? 'text-[rgb(232,118,48)]' 
                        : 'text-slate-200 hover:text-[rgb(232,118,48)]'
                    }`}
                  >
                    {n.label}
                    {/* Hover Underline Effect */}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[rgb(232,118,48)] to-orange-300 transition-all duration-300 group-hover/nav-item:w-full"></span>
                    
                    {/* Active Page Indicator */}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-[rgb(232,118,48)] rounded-full"></span>
                    )}
                  </Link>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Desktop Dropdown */}
        {isDropdownVisible && desktopContent && (
          <div 
            className="absolute left-0 right-0 top-full z-40"
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div
              ref={dropdownRef}
              className="mx-auto max-w-7xl bg-[#0F0F0F] shadow-[0_26px_50px_rgba(0,0,0,0.65)] ring-1 ring-black overflow-hidden animate-fade-in"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Left Column */}
                <div className="p-8 border-b lg:border-b-0 lg:border-r border-slate-800">
                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-3">{NAV.find(n => n.id === activeMenu)?.label}</h3>
                    <p className="text-slate-300 leading-relaxed">
                      {activeMenu === 'services' && "WillWing offers comprehensive IT services designed to transform your digital infrastructure."}
                      {activeMenu === 'technology' && "We specialize in cutting-edge technologies that power modern enterprises."}
                      {activeMenu === 'iam' && "Identity and Access Management is critical in today's digital landscape."}
                    </p>
                  </div>
                  
                  <div className="mt-8">
                    <h4 className="text-sm font-semibold text-slate-300 mb-3">KEY FEATURES</h4>
                    <ul className="space-y-2">
                      {activeMenu === 'services' && (
                        <>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">End-to-end digital transformation services</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">Industry-specific expertise and best practices</span>
                          </li>
                        </>
                      )}
                      {activeMenu === 'technology' && (
                        <>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">Modern tech stack with latest frameworks</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">AI/ML integration and automation</span>
                          </li>
                        </>
                      )}
                      {activeMenu === 'iam' && (
                        <>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">Complete identity lifecycle management</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-6 h-6 rounded-full bg-[rgba(232,118,48,0.1)] flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                              <svg className="w-3 h-3 text-[rgb(232,118,48)]" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm text-slate-200">Multi-factor authentication and SSO</span>
                          </li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>
                
                {/* Right Column: Navigation Items */}
                <div className="p-8">
                  <p className="text-sm text-slate-400 mb-6">{desktopContent.intro}</p>
                  <ul className="space-y-3">
                    {desktopContent.items.map((item) => {
                      const isItemActive = isPathActive(item.to, location.pathname);
                      return (
                        <li key={item.to}>
                          <Link 
                            to={item.to} 
                            className={`block rounded-lg px-4 py-3 text-sm transition-all duration-150 group ${
                              isItemActive
                                ? 'bg-[rgba(232,118,48,0.15)] text-[rgb(232,118,48)] border-l-3 border-[rgb(232,118,48)]'
                                : 'text-slate-100 hover:bg-[#151515] hover:border-l-3 hover:border-[rgb(232,118,48)]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="font-medium">{item.label}</div>
                              <svg 
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isItemActive ? 'text-[rgb(232,118,48)]' : 'text-slate-400 group-hover:text-[rgb(232,118,48)] group-hover:translate-x-1'
                                }`} 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </div>
                            <div className={`text-xs mt-1 ${
                              isItemActive ? 'text-[rgb(232,118,48,0.8)]' : 'text-slate-400 group-hover:text-slate-300'
                            }`}>
                              {item.desc}
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          ref={mobileMenuRef}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          {/* Overlay */}
          <div
            ref={mobileOverlayRef}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={closeMobileMenu}
          />
          
          {/* Menu Content */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="h-full flex flex-col bg-gradient-to-b from-[#0a0a0a] to-[#0F0F0F]">
              {/* Header with close button */}
              <div className="flex-shrink-0 p-4 flex justify-end">
                <button
                  onClick={closeMobileMenu}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors duration-200"
                  aria-label="Close menu"
                >
                  <span className="text-2xl text-white">×</span>
                </button>
              </div>
              
              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-4 pb-20">
                <div className="max-w-md mx-auto">
                  {/* Menu Title */}
                  <div className="text-center mb-8 pt-4">
                    <h2 className="text-2xl font-bold text-white">Menu</h2>
                  </div>
                  
                  {/* Navigation Items with Accordion */}
                  <div className="space-y-3">
                    {NAV.map((n) => {
                      const isActive = activeNavId === n.id;
                      return (
                        <div 
                          key={n.id} 
                          className={`bg-[#1a1a1a] rounded-xl border ${
                            isActive ? 'border-[rgb(232,118,48,0.5)]' : 'border-slate-800'
                          } overflow-hidden`}
                        >
                          {n.dropdown ? (
                            <>
                              {/* Accordion Header */}
                              <button
                                onClick={() => toggleAccordion(n.id)}
                                disabled={isAnimating}
                                className={`w-full p-4 flex items-center justify-between text-left transition-all duration-300 ${
                                  expandedAccordion === n.id || isActive
                                    ? 'bg-gradient-to-r from-[rgba(232,118,48,0.1)] to-transparent' 
                                    : 'hover:bg-[#252525]'
                                }`}
                              >
                                <div className="flex-1">
                                  <h3 className={`text-lg font-bold transition-colors duration-300 ${
                                    expandedAccordion === n.id || isActive 
                                      ? 'text-[rgb(232,118,48)]' 
                                      : 'text-white'
                                  }`}>
                                    {n.label}
                                    {isActive && (
                                      <span className="ml-2 text-xs bg-[rgb(232,118,48,0.2)] text-[rgb(232,118,48)] px-2 py-1 rounded">
                                        Active
                                      </span>
                                    )}
                                  </h3>
                                  <p className="text-sm text-slate-400 mt-1">
                                    {expandedAccordion === n.id ? 'Tap to collapse' : 'Tap to expand'}
                                  </p>
                                </div>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                  expandedAccordion === n.id || isActive
                                    ? 'bg-[rgba(232,118,48,0.15)]' 
                                    : 'bg-[#252525]'
                                } ${expandedAccordion === n.id ? 'rotate-180' : ''}`}>
                                  <svg 
                                    className={`w-5 h-5 transition-all duration-300 ${
                                      expandedAccordion === n.id || isActive
                                        ? 'text-[rgb(232,118,48)]' 
                                        : 'text-slate-400'
                                    }`}
                                    fill="none" 
                                    stroke="currentColor" 
                                    viewBox="0 0 24 24"
                                  >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </div>
                              </button>
                              
                              {/* Accordion Content */}
                              <div
                                ref={el => accordionWrapperRefs.current[n.id] = el}
                                className="overflow-hidden transition-all duration-300"
                                style={{
                                  height: expandedAccordion === n.id ? 'auto' : '0px',
                                  opacity: expandedAccordion === n.id ? 1 : 0
                                }}
                              >
                                <div 
                                  ref={el => accordionContentRefs.current[n.id] = el}
                                  className="px-4 pb-4 border-t border-slate-800"
                                >
                                  {/* Intro */}
                                  <div className="mt-4 mb-6">
                                    <p className="text-sm text-slate-300">
                                      {MEGA_CONTENT[n.id]?.intro}
                                    </p>
                                  </div>
                                  
                                  {/* Items */}
                                  <div className="space-y-3 mb-6">
                                    {MEGA_CONTENT[n.id]?.items.map((item) => {
                                      const isItemActive = isPathActive(item.to, location.pathname);
                                      return (
                                        <Link
                                          key={item.to}
                                          to={item.to}
                                          onClick={closeMobileMenu}
                                          className={`block p-4 rounded-lg border transition-colors duration-200 ${
                                            isItemActive
                                              ? 'bg-[rgba(232,118,48,0.1)] border-[rgb(232,118,48,0.3)] hover:bg-[rgba(232,118,48,0.15)]'
                                              : 'bg-[#252525] border-slate-700 hover:bg-[#303030] hover:border-[rgb(232,118,48)]'
                                          }`}
                                        >
                                          <div className="font-bold text-white mb-1">
                                            {item.label}
                                            {isItemActive && (
                                              <span className="ml-2 text-xs bg-[rgb(232,118,48,0.2)] text-[rgb(232,118,48)] px-2 py-1 rounded">
                                                Current
                                              </span>
                                            )}
                                          </div>
                                          <div className={`text-sm ${
                                            isItemActive ? 'text-[rgb(232,118,48,0.8)]' : 'text-slate-400'
                                          }`}>
                                            {item.desc}
                                          </div>
                                        </Link>
                                      );
                                    })}
                                  </div>
                                  
                                  {/* Quick Links */}
                                  <div className="pt-4 border-t border-slate-800">
                                    <h4 className="text-sm font-semibold text-slate-300 mb-3">Quick Links</h4>
                                    <div className="space-y-2">
                                      {MEGA_CONTENT[n.id]?.quickLinks.map((q) => {
                                        const isQuickLinkActive = isPathActive(q.to, location.pathname);
                                        return (
                                          <Link
                                            key={q.to}
                                            to={q.to}
                                            onClick={closeMobileMenu}
                                            className={`block py-2 text-sm transition-colors duration-200 ${
                                              isQuickLinkActive 
                                                ? 'text-[rgb(232,118,48)] font-medium' 
                                                : 'text-slate-300 hover:text-[rgb(232,118,48)]'
                                            }`}
                                          >
                                            {q.label}
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </>
                          ) : (
                            /* Simple Link Item */
                            <Link
                              to={n.to}
                              onClick={closeMobileMenu}
                              className={`block p-4 transition-colors duration-200 ${
                                isActive 
                                  ? 'bg-gradient-to-r from-[rgba(232,118,48,0.1)] to-transparent' 
                                  : 'hover:bg-[#252525]'
                              }`}
                            >
                              <h3 className={`text-lg font-bold ${
                                isActive ? 'text-[rgb(232,118,48)]' : 'text-white'
                              }`}>
                                {n.label}
                                {isActive && (
                                  <span className="ml-2 text-xs bg-[rgb(232,118,48,0.2)] text-[rgb(232,118,48)] px-2 py-1 rounded">
                                    Active
                                  </span>
                                )}
                              </h3>
                              <p className="text-sm text-slate-400 mt-1">Direct link</p>
                            </Link>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  
                  {/* Contact CTA */}
                  <div className="mt-10 p-4 rounded-xl bg-gradient-to-r from-[rgba(232,118,48,0.1)] to-transparent border border-[rgb(232,118,48,0.3)]">
                    <div className="mb-4">
                      <h4 className="font-bold text-white text-lg">Need Assistance?</h4>
                      <p className="text-sm text-slate-300 mt-1">Our experts are here to help</p>
                    </div>
                    <Link
                      to="/contact"
                      onClick={closeMobileMenu}
                      className="block w-full py-3 px-4 bg-[rgb(232,118,48)] hover:bg-[rgb(232,130,60)] text-white font-bold rounded-lg text-center transition-colors duration-200 transform hover:scale-[1.02] active:scale-95"
                    >
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}