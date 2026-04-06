'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-subtle'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <AppLogo
          text="Canvas & Co."
          size={32}
          iconName="SwatchIcon"
          className="text-primary"
        />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
          <a href="#tutors" className="elegant-underline hover:text-text transition-colors">
            Instructors
          </a>
          <a href="#programs" className="elegant-underline hover:text-text transition-colors">
            Programs
          </a>
          <a href="#booking" className="elegant-underline hover:text-text transition-colors">
            Schedule Session
          </a>
        </nav>
        <button
          onClick={onBookClick}
          className="btn-primary px-5 py-2.5 rounded-lg text-sm hidden md:block"
        >
          Start Free Session
        </button>
        <button
          onClick={onBookClick}
          className="btn-primary px-4 py-2 rounded-lg text-sm md:hidden"
        >
          Book Free
        </button>
      </div>
    </header>
  );
}