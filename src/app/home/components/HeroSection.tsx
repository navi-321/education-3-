import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section className="min-h-screen grid lg:grid-cols-2 pt-16">
      {/* Left: Photo */}
      <div className="relative overflow-hidden img-zoom min-h-[50vh] lg:min-h-screen">
        <AppImage
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=80"
          alt="Young artist working on a canvas in a bright studio, surrounded by paints and brushes"
          fill
          className="object-cover object-center"
          priority />
        
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-transparent" />
        {/* Bottom caption */}
        <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-4 shadow-lg">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider">
            Our Studio Space
          </p>
          <p className="text-sm font-medium text-text mt-1">
            Where creative journeys begin
          </p>
        </div>
      </div>

      {/* Right: Text */}
      <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-20 bg-surface">
        <div className="max-w-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-6">
            Art Mentorship · Ages 6–16
          </p>
          <h1
            className="font-serif-display text-4xl md:text-5xl lg:text-[3.25rem] font-medium leading-[1.1] text-text mb-6"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            
            Every young artist deserves a mentor who sees their{' '}
            <em className="font-normal text-accent">unique vision.</em>
          </h1>
          <p className="text-base text-text-muted leading-relaxed mb-10 font-normal">
            Personalized instruction in drawing, painting, and mixed media — led by professional artists who believe every child&apos;s creative voice matters. Available in-person or online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onBookClick}
              className="btn-primary px-8 py-4 rounded-lg text-base font-semibold">
              
              Begin With a Free Session
            </button>
            <a
              href="#tutors"
              className="btn-secondary px-8 py-4 rounded-lg text-base font-semibold text-center">
              
              Meet Our Instructors
            </a>
          </div>
          {/* Trust signals */}
          <div className="flex items-center gap-6 mt-10 pt-8 border-t border-subtle">
            <div className="text-center">
              <p
                className="text-2xl font-medium text-text"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                
                350+
              </p>
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider mt-1">
                Young Artists
              </p>
            </div>
            <div className="w-px h-10 bg-subtle" />
            <div className="text-center">
              <p
                className="text-2xl font-medium text-text"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                
                10 yrs
              </p>
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider mt-1">
                Experience
              </p>
            </div>
            <div className="w-px h-10 bg-subtle" />
            <div className="text-center">
              <p
                className="text-2xl font-medium text-text"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                
                Free
              </p>
              <p className="text-xs text-text-muted font-medium uppercase tracking-wider mt-1">
                First Session
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}