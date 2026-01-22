import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const AboutUs = () => {
  // Refs for animations
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const servicesRef = useRef(null);
  const valuesRef = useRef(null);
  const ctaRef = useRef(null);
  
  // Floating particles effect
  useEffect(() => {
    // Hero section animation
    const heroTl = gsap.timeline();
    heroTl.fromTo(
      heroRef.current.querySelector('.hero-badge'),
      { opacity: 0, y: 20, scale: 0.9 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
    )
    .fromTo(
      heroRef.current.querySelector('.hero-title'),
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      heroRef.current.querySelectorAll('.hero-desc span'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, ease: 'power3.out' },
      '-=0.6'
    )
    .fromTo(
      heroRef.current.querySelectorAll('.hero-cta'),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' },
      '-=0.4'
    );

    // Create floating particles
    const particlesContainer = heroRef.current.querySelector('.particles-container');
    for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-orange-500/10';
      particle.style.width = `${Math.random() * 40 + 10}px`;
      particle.style.height = particle.style.width;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particlesContainer.appendChild(particle);
      
      // Animate particle
      gsap.to(particle, {
        x: Math.random() * 100 - 50,
        y: Math.random() * 100 - 50,
        duration: Math.random() * 10 + 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    // Story section animations
    gsap.fromTo(
      storyRef.current.querySelector('.story-image'),
      { opacity: 0, scale: 0.95, x: -30 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 75%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse',
          scrub: 0.5
        }
      }
    );

    gsap.fromTo(
      storyRef.current.querySelector('.story-content'),
      { opacity: 0, x: 30 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: storyRef.current,
          start: 'top 75%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse',
          scrub: 0.5
        }
      }
    );

    // Services cards animation
    gsap.fromTo(
      servicesRef.current.querySelectorAll('.service-card'),
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: servicesRef.current,
          start: 'top 70%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Values animation
    gsap.fromTo(
      valuesRef.current.querySelectorAll('.value-item'),
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: valuesRef.current,
          start: 'top 80%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // CTA section animation
    gsap.fromTo(
      ctaRef.current.querySelector('.cta-card'),
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: ctaRef.current,
          start: 'top 85%',
          end: 'bottom 60%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Hover effects for cards
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -10,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
      
      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Services data
  const services = [
    {
      icon: '🤖',
      title: 'Artificial Intelligence',
      description: 'Building intelligent solutions that learn and adapt to your business needs.',
      gradient: 'from-orange-500 to-amber-500'
    },
    {
      icon: '🔐',
      title: 'Identity & Access Management',
      description: 'Secure, seamless access control systems for modern enterprises.',
      gradient: 'from-gray-900 to-gray-800'
    },
    {
      icon: '☁️',
      title: 'Cloud Technologies',
      description: 'Scalable cloud infrastructure and migration strategies.',
      gradient: 'from-orange-600 to-orange-500'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Intuitive mobile applications for iOS and Android platforms.',
      gradient: 'from-gray-900 to-gray-800'
    },
    {
      icon: '⚙️',
      title: 'Automation Testing',
      description: 'Comprehensive testing solutions for storage systems and beyond.',
      gradient: 'from-orange-500 to-amber-500'
    },
    {
      icon: '🚀',
      title: 'Digital Transformation',
      description: 'End-to-end strategy and implementation for your digital journey.',
      gradient: 'from-gray-900 via-orange-600 to-gray-900'
    }
  ];

  // Values data
  const values = [
    {
      title: 'Authenticity',
      description: 'We believe in genuine relationships and transparent communication.',
      icon: '✨'
    },
    {
      title: 'Innovation',
      description: 'Curiosity drives us to explore new solutions to complex problems.',
      icon: '💡'
    },
    {
      title: 'Excellence',
      description: 'Committed to delivering exceptional quality in everything we do.',
      icon: '⭐'
    },
    {
      title: 'Agility',
      description: 'We move quickly and adapt to changing needs with precision.',
      icon: '⚡'
    }
  ];

  // Fixed SVG pattern - using template literal to avoid quote issues
  const svgPattern = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-black to-gray-900 font-sans text-white overflow-hidden">
      {/* Hero Section */}
      <section 
        ref={heroRef} 
        className="relative pt-28 pb-32 px-6 md:px-12 lg:px-24 overflow-hidden"
      >
        {/* Background Elements */}
        <div className="particles-container absolute inset-0"></div>
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-gradient-to-r from-orange-600/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-gradient-to-l from-orange-500/10 to-transparent rounded-full blur-3xl"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="h-full w-full" style={{
            backgroundImage: `linear-gradient(to right, #f97316 1px, transparent 1px),
                             linear-gradient(to bottom, #f97316 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-orange-600/10 border border-orange-500/30 text-orange-400 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            Fast-Growing Tech Startup
          </div>
          
          <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
            <span className="block text-white">Building the future</span>
            <span className="block bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              of technology
            </span>
          </h1>
          
          <div className="hero-desc text-xl md:text-2xl text-gray-300 max-w-4xl mb-12 leading-relaxed">
            <span className="block">
              We're a passionate team of IT enthusiasts transforming complex challenges into
            </span>
            <span className="block">
              <span className="text-orange-400 font-semibold">smart, secure, and scalable</span> solutions for businesses.
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="hero-cta group relative px-10 py-5 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/30 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative flex items-center gap-3">
                Start Your Transformation
                <svg className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m5-5H3" />
                </svg>
              </span>
            </button>
            
            <button className="hero-cta group px-10 py-5 bg-gray-900/50 hover:bg-gray-800/50 text-white font-semibold rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm">
              <span className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Watch Our Story
              </span>
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 rounded-full border-2 border-orange-500/50 flex justify-center">
            <div className="w-1 h-3 mt-2 rounded-full bg-orange-500 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section 
        ref={storyRef}
        className="py-32 px-6 md:px-12 lg:px-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="story-image relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-900 via-black to-gray-900">
                  {/* Team Collaboration Visual */}
                  <div className="absolute inset-0 flex items-center justify-center p-12">
                    <div className="relative w-full h-full">
                      {/* Abstract representation of team collaboration */}
                      <div className="absolute top-1/4 left-1/4 w-24 h-24 rounded-2xl bg-gradient-to-br from-orange-600 to-orange-400 rotate-12 shadow-xl"></div>
                      <div className="absolute top-1/3 right-1/4 w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-700 -rotate-12 shadow-xl"></div>
                      <div className="absolute bottom-1/3 left-1/3 w-28 h-28 rounded-full bg-gradient-to-br from-black to-gray-900 border-2 border-orange-500/30 shadow-xl"></div>
                      <div className="absolute bottom-1/4 right-1/3 w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 rotate-45 shadow-xl"></div>
                      
                      {/* Connecting lines */}
                      <svg className="absolute inset-0 w-full h-full">
                        <path d="M25% 25% L50% 40%" stroke="#f97316" strokeWidth="2" strokeDasharray="5,5" fill="none" opacity="0.6" />
                        <path d="M75% 33% L50% 40%" stroke="#f97316" strokeWidth="2" strokeDasharray="5,5" fill="none" opacity="0.6" />
                        <path d="M33% 67% L50% 40%" stroke="#f97316" strokeWidth="2" strokeDasharray="5,5" fill="none" opacity="0.6" />
                        <path d="M67% 58% L50% 40%" stroke="#f97316" strokeWidth="2" strokeDasharray="5,5" fill="none" opacity="0.6" />
                      </svg>
                    </div>
                  </div>
                  
                  {/* Overlay text */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="text-orange-400 font-semibold text-lg">Team WillWing · 2024</p>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gray-800/30 rounded-full blur-2xl"></div>
            </div>
            
            <div className="story-content">
              <div className="inline-block mb-6">
                <span className="text-orange-500 font-semibold tracking-wider uppercase text-sm">Our Origin</span>
                <div className="h-1 w-full bg-gradient-to-r from-orange-600 to-transparent rounded-full mt-2"></div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-10">
                From late-night{' '}
                <span className="text-orange-400">code sessions</span> to enterprise solutions
              </h2>
              
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed mb-12">
                <p>
                  WillWing was born from a simple realization: businesses were being held back by technology, not empowered by it. What started as a small team of passionate IT enthusiasts has evolved into a dynamic force for digital transformation.
                </p>
                
                <p>
                  We began by solving real problems for local businesses—streamlining processes, securing data, and building custom solutions. Word spread, and our passion project became our purpose.
                </p>
                
                <p>
                  Today, we combine <span className="text-orange-400 font-medium">youthful agility</span> with <span className="text-orange-400 font-medium">deep technical expertise</span>, bringing fresh perspectives to every challenge while maintaining enterprise-grade quality.
                </p>
              </div>
              
              <div className="p-8 bg-gradient-to-r from-gray-900/80 to-black/80 rounded-2xl border border-gray-800 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-600 to-orange-400 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">💫</span>
                  </div>
                  <div>
                    <p className="text-white text-lg italic">
                      "Our goal is to empower organizations with the tools they need to thrive in a digital-first world."
                    </p>
                    <p className="text-orange-400 font-medium mt-4">— WillWing Mission</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        ref={servicesRef}
        className="py-32 px-6 md:px-12 lg:px-24 relative"
      >
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent"></div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-white">Our </span>
              <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">Core Expertise</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We help businesses embrace digital transformation by delivering innovative solutions that solve real-world problems.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`service-card group relative p-8 rounded-2xl border border-gray-800 bg-gradient-to-br ${service.gradient.includes('orange') ? 'from-gray-900 to-black' : 'from-gray-900 to-black'} hover:border-orange-500/50 transition-all duration-500 overflow-hidden`}
              >
                {/* Hover effect overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="text-4xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-300 mb-6">{service.description}</p>
                  <div className="flex items-center text-orange-400 font-medium">
                    <span>Learn more</span>
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
                
                {/* Corner accent */}
                <div className={`absolute top-0 right-0 w-16 h-16 overflow-hidden`}>
                  <div className={`absolute top-0 right-0 w-32 h-32 rotate-45 transform translate-x-1/2 -translate-y-1/2 bg-gradient-to-br ${service.gradient} opacity-20`}></div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Stats Section */}
          <div className="mt-24 grid md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Projects Delivered', suffix: '' },
              { value: '100%', label: 'Client Satisfaction', suffix: '' },
              { value: '24/7', label: 'Support', suffix: '' },
              { value: '∞', label: 'Passion for Innovation', suffix: '' }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-5xl md:text-6xl font-bold text-white mb-4">
                  <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                </div>
                <p className="text-gray-300 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section 
        ref={valuesRef}
        className="py-32 px-6 md:px-12 lg:px-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-orange-400">Core Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The principles that guide every decision we make and every solution we build.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="value-item group relative p-8 rounded-2xl bg-gradient-to-b from-gray-900/50 to-black/50 border border-gray-800 hover:border-orange-500/50 transition-all duration-500 backdrop-blur-sm"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/0 to-orange-500/0 group-hover:from-orange-600/5 group-hover:to-orange-500/10 transition-all duration-500 rounded-2xl"></div>
                
                <div className="relative z-10">
                  <div className="text-3xl mb-6 transform group-hover:scale-125 transition-transform duration-500">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{value.title}</h3>
                  <p className="text-gray-300">{value.description}</p>
                </div>
                
                {/* Animated border on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 rounded-2xl border border-orange-500/30 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Quote */}
          <div className="mt-24 text-center">
            <div className="inline-block p-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-500">
              <div className="bg-black rounded-full p-8">
                <p className="text-2xl text-white italic max-w-3xl mx-auto">
                  "Technology should simplify complexity, not add to it. That's the philosophy behind everything we build at WillWing."
                </p>
                <p className="text-orange-400 font-semibold mt-6">— WillWing Team</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        ref={ctaRef}
        className="py-32 px-6 md:px-12 lg:px-24 relative"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black"></div>
        <div className="max-w-5xl mx-auto relative">
          <div className="cta-card relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900"></div>
            
            {/* Fixed SVG background using style attribute */}
            <div 
              className="absolute inset-0 opacity-50"
              style={{ backgroundImage: svgPattern }}
            ></div>
            
            <div className="relative p-12 md:p-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                Ready to <span className="text-orange-400">transform</span> your business?
              </h2>
              <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                Let's build something extraordinary together. Our team is ready to help you navigate the digital landscape.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button className="group relative px-12 py-6 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-orange-500/40 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative flex items-center justify-center gap-3 text-lg">
                    Start Your Journey
                    <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </button>
                
                <button className="px-12 py-6 bg-transparent hover:bg-gray-900/50 text-white font-semibold rounded-xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300 backdrop-blur-sm">
                  <span className="flex items-center justify-center gap-3 text-lg">
                    Schedule a Call
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
   
    </div>
  );
};

export default AboutUs;