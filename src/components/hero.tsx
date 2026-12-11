'use client';

import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

interface HeroProps {
  sectionRefs: { [key: string]: React.RefObject<HTMLDivElement> };
}

export default function Hero({ sectionRefs }: HeroProps) {
  const { eyebrow, headline, subheadline, ctaButtons, trustPoints, chatDemo } = portfolioData.hero;

  const scrollToSection = (sectionId: string) => {
    const ref = sectionRefs[sectionId as keyof typeof sectionRefs];
    if (ref && ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative flex items-center justify-center overflow-hidden py-16 md:py-24">
       <div className="absolute inset-0 z-0 bg-background">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background"></div>
        <div className="absolute -top-32 right-0 w-[28rem] h-[28rem] bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 z-10 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
                <p className="inline-flex items-center gap-2 text-sm font-medium text-primary bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
                  <MessageCircle size={16} />
                  {eyebrow}
                </p>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                    <span className="block">{headline.line1}</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-primary">
                    {headline.line2}
                    </span>
                    <span className="block text-2xl md:text-4xl mt-3 text-foreground/90">{headline.line3}</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg mx-auto md:mx-0">
                  {subheadline}
                </p>
                <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                  <a
                      href={ctaButtons.primary.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gradient-to-r from-blue-500 to-primary hover:opacity-90 text-white font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                  >
                      {ctaButtons.primary.text}
                  </a>
                  <button
                      onClick={() => scrollToSection(ctaButtons.secondary.scrollTo)}
                      className="bg-secondary hover:bg-muted text-foreground font-medium py-3 px-6 rounded-lg transition-all transform hover:scale-105"
                  >
                      {ctaButtons.secondary.text}
                  </button>
                </div>
                <ul className="mt-8 flex flex-col sm:flex-row flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  {trustPoints.map((point) => (
                    <li key={point} className="inline-flex items-center gap-2">
                      <CheckCircle2 size={16} className="text-primary shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
            </div>
            <div className='max-w-md w-full mx-auto md:mx-0 md:justify-self-end'>
                <div className='bg-card p-4 rounded-2xl border border-border shadow-lg'>
                  <div className="flex items-center pb-3 mb-3 border-b border-border/50">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white shrink-0">
                      <MessageCircle size={18} />
                    </div>
                    <div className="ml-3 text-left">
                      <p className="text-sm font-semibold text-foreground leading-tight">{chatDemo.title}</p>
                      <p className="text-xs text-muted-foreground">atendimento automático com passagem para a equipe</p>
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    {chatDemo.messages.map((msg, i) => (
                      <div key={i} className={msg.from === 'cliente' ? 'flex justify-start' : 'flex justify-end'}>
                        <div className={
                          msg.from === 'cliente'
                            ? 'bg-secondary text-foreground rounded-2xl rounded-bl-md px-3.5 py-2.5 max-w-[85%] text-left'
                            : msg.from === 'ia'
                              ? 'bg-primary/15 border border-primary/20 text-foreground rounded-2xl rounded-br-md px-3.5 py-2.5 max-w-[85%] text-left'
                              : 'bg-gradient-to-r from-blue-500 to-primary text-white rounded-2xl rounded-br-md px-3.5 py-2.5 max-w-[85%] text-left'
                        }>
                          <p className="text-[11px] font-semibold uppercase tracking-wide opacity-70 mb-0.5">
                            {msg.from === 'cliente' ? 'Cliente' : msg.from === 'ia' ? 'Atendente IA' : 'Equipe'} · {msg.time}
                          </p>
                          <p className="text-sm leading-snug">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-3 text-left">{chatDemo.note}</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
