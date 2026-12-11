'use client'

import React, { useState } from 'react';
import { Menu, X } from "lucide-react";
import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';

interface HeaderProps {
  activeSection: string;
  sectionRefs: { [key: string]: React.RefObject<HTMLDivElement> };
}

export default function Header({ activeSection, sectionRefs }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { brandName, navItems } = portfolioData.header;

  const scrollToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    const ref = sectionRefs[sectionId as keyof typeof sectionRefs];
    if (ref && ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-4 flex justify-between items-center w-full">
        <Link href="/" className="text-xl font-bold text-foreground flex items-center space-x-2">
          <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            <span className='text-primary'>{'< '}</span>
            {brandName}
            <span className='text-primary'>{' />'}</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-muted-foreground hover:text-foreground transition-colors ${
                activeSection === item.id ? '!text-foreground font-medium' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={portfolioData.header.cta.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-500 to-primary text-white text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            {portfolioData.header.cta.text}
          </a>
        </nav>
        
        {/* Mobile menu button */}
        <button
          className="lg:hidden text-foreground"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Abrir menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="lg:hidden bg-background border-t border-border py-4 px-4 flex flex-col space-y-4">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-left py-2 text-muted-foreground hover:text-foreground transition-colors ${
                activeSection === item.id ? '!text-foreground font-medium' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={portfolioData.header.cta.link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-500 to-primary text-white font-medium px-4 py-3 rounded-lg text-center"
          >
            {portfolioData.header.cta.text}
          </a>
        </nav>
      )}
    </header>
  );
}
