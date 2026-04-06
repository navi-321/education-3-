'use client';
import React, { useState, useEffect } from 'react';

interface StickyMobileBarProps {
  onBookClick: () => void;
}

export default function StickyMobileBar({ onBookClick }: StickyMobileBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`sticky-mobile-bar md:hidden transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <button
        onClick={onBookClick}
        className="btn-primary w-full max-w-sm py-3.5 rounded-lg text-sm font-semibold"
      >
        Start Free Session
      </button>
    </div>
  );
}