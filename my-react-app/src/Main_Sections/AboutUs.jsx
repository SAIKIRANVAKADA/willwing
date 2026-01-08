import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutUs = () => {
  const sectionRef = useRef();
  const cardRefs = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current.querySelector('h1'), {
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('h1'),
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        y: -30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });

      gsap.from(sectionRef.current.querySelector('p'), {
        scrollTrigger: {
          trigger: sectionRef.current.querySelector('p'),
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
        y: 20,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        ease: 'power3.out',
      });

      cardRefs.current.forEach((card, i) => {
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none restart',
          },
          y: 40,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const services = [
    { icon: '🤖', title: 'Artificial Intelligence', desc: 'Smart systems that learn, adapt, and automate.' },
    { icon: '🔐', title: 'Identity & Access Management', desc: 'Secure user access across platforms.' },
    { icon: '☁️', title: 'Cloud Technologies', desc: 'Scalable infrastructure for modern apps.' },
    { icon: '📱', title: 'Mobile Development', desc: 'Intuitive apps for Android and iOS.' },
    { icon: '🔧', title: 'Automation Testing', desc: 'Reliable testing for storage systems.' },
    { icon: '🚀', title: 'Digital Transformation', desc: 'Innovative solutions for real-world impact.' },
  ];

  return (
    <section ref={sectionRef} className="bg-white text-slate-900 py-20 px-6">
 
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900">About WillWing</h1>
        <p className="text-lg md:text-xl text-slate-800 max-w-3xl mx-auto">
          We’re a fast-growing tech startup helping businesses overcome digital challenges with smart, secure, and scalable solutions.
        </p>
      </div>

 
      <div className="mt-16 max-w-5xl mx-auto text-center space-y-4">
        <h2 className="text-2xl font-semibold text-blue-800">Our Story</h2>
        <p className="text-slate-800 text-lg leading-relaxed">
          WillWing began as a small team of IT enthusiasts with a shared vision: to empower organizations through technology. Today, we deliver cutting-edge solutions across AI, IAM, Cloud, Mobile, and Storage Automation — helping businesses thrive in a digital-first world.
        </p>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto text-center">
     
        {services.map((service, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            className="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <div className='hidden hover:visible'>hi</div>
            <div className="text-4xl mb-3">{service.icon}</div>
            <h3 className="text-xl font-semibold text-blue-900 mb-2">{service.title}</h3>
            <p className="text-slate-800">{service.desc}</p>
            </div>
       
        ))}
      </div>


      <div className="mt-20 max-w-4xl mx-auto text-center space-y-4">
        <h2 className="text-2xl font-semibold text-blue-800">Our Mission</h2>
        <p className="text-lg text-slate-800 leading-relaxed">
          We believe in building technology that’s not just powerful — but purposeful. Our mission is to help organizations unlock their full potential through innovation, agility, and excellence.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;