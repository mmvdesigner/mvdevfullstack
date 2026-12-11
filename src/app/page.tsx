'use client'

import React, { useState, useEffect, useRef } from 'react'
import Header from '@/components/header';
import Hero from '@/components/hero';
import Services from '@/components/services';
import Demos from '@/components/demos';
import HowItWorks from '@/components/how-it-works';
import Projects from '@/components/projects';
import About from '@/components/about';
import Skills from '@/components/skills';
import Faq from '@/components/faq';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import WhatsAppFloat from '@/components/whatsapp-float';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    servicos: useRef<HTMLDivElement>(null),
    demos: useRef<HTMLDivElement>(null),
    'como-funciona': useRef<HTMLDivElement>(null),
    projetos: useRef<HTMLDivElement>(null),
    sobre: useRef<HTMLDivElement>(null),
    habilidades: useRef<HTMLDivElement>(null),
    faq: useRef<HTMLDivElement>(null),
    contato: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      let currentSection = 'home';

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const offsetTop = ref.current.offsetTop;
          const offsetBottom = offsetTop + ref.current.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            currentSection = section;
            break;
          }
        }
      }
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col min-h-dvh">
      <Header activeSection={activeSection} sectionRefs={sectionRefs} />
      <main className="flex-grow pt-16">
        <div ref={sectionRefs.home}>
          <Hero sectionRefs={sectionRefs} />
        </div>
        <div ref={sectionRefs.servicos}>
          <Services />
        </div>
        <div ref={sectionRefs.demos}>
          <Demos />
        </div>
        <div ref={sectionRefs['como-funciona']}>
          <HowItWorks />
        </div>
        <div ref={sectionRefs.projetos}>
          <Projects />
        </div>
        <div ref={sectionRefs.sobre}>
          <About />
        </div>
        <div ref={sectionRefs.habilidades}>
          <Skills />
        </div>
        <div ref={sectionRefs.faq}>
          <Faq />
        </div>
        <div ref={sectionRefs.contato}>
          <Contact />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
