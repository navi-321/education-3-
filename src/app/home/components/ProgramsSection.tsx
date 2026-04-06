'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const programs = [
{
  level: 'Discovery',
  age: 'Ages 6–9',
  title: 'Creative Foundations',
  description:
  'Young artists explore basic shapes, lines, and colors through playful exercises. We focus on building confidence with a brush and pencil while encouraging each child\'s natural creative instincts. Perfect for beginners.',
  media: 'Colored Pencils · Watercolor · Pastels',
  duration: '45-minute sessions',
  photo:
  "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80",
  photoAlt: 'Young child creating art with colorful pencils, focused expression, bright natural lighting',
  color: 'bg-muted',
  accent: 'text-accent'
},
{
  level: 'Development',
  age: 'Ages 10–13',
  title: 'Technique & Expression',
  description:
  'Students deepen their skills with structured lessons in perspective, shading, and color theory. We introduce multiple mediums—acrylics, charcoal, ink—helping each artist discover their preferred forms of expression.',
  media: 'Acrylics · Charcoal · Ink · Watercolor',
  duration: '60-minute sessions',
  photo:
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80",
  photoAlt: 'Pre-teen student working on canvas painting, mixing colors on a palette',
  color: 'bg-surface',
  accent: 'text-accent'
},
{
  level: 'Mastery',
  age: 'Ages 14–17',
  title: 'Advanced Portfolio',
  description:
  'For serious young artists preparing for art school or professional work. Students develop a cohesive body of 12–20 pieces, master documentation, and craft artist statements that communicate their unique vision.',
  media: 'Oil Paint · Mixed Media · Digital Tools',
  duration: '90-minute sessions',
  photo:
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80",
  photoAlt: 'Teenage artist arranging completed works, preparing portfolio presentation',
  color: 'bg-muted',
  accent: 'text-accent'
}];


export default function ProgramsSection({ onBookClick }: {onBookClick: () => void;}) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="programs" className="bg-muted py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <div className="section-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl font-medium text-text mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
            
            Programs designed for growth
          </h2>
          <p className="text-base text-text-muted leading-relaxed font-normal">
            From first crayon strokes to polished portfolio pieces — each program 
            meets students exactly where they are in their artistic journey.
          </p>
        </div>

        <div className="space-y-8">
          {programs.map((prog, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={prog.level}
                ref={(el) => {cardRefs.current[i] = el;}}
                className={`reveal-hidden program-card rounded-2xl overflow-hidden grid lg:grid-cols-2 bg-white shadow-sm delay-${(i + 1) * 100}`}>
                
                {/* Image */}
                <div
                  className={`relative img-zoom min-h-[300px] ${
                  isEven ? 'lg:order-2' : 'lg:order-1'}`
                  }>
                  
                  <AppImage
                    src={prog.photo}
                    alt={prog.photoAlt}
                    fill
                    className="object-cover object-center" />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-md bg-white/95 text-accent shadow-sm">
                      {prog.age}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`flex flex-col justify-center p-10 lg:p-14 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'} ${
                  prog.color}`}>
                  
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-3">
                    {prog.level}
                  </p>
                  <h3
                    className="text-2xl md:text-3xl font-medium text-text mb-4"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    
                    {prog.title}
                  </h3>
                  <p className="text-base text-text-muted leading-relaxed mb-6 font-normal">
                    {prog.description}
                  </p>
                  <div className="flex flex-wrap gap-3 mb-8">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-text-muted bg-white rounded-md px-3 py-1.5 border border-subtle">
                      <Icon name="PaintBrushIcon" size={14} className="text-accent" />
                      {prog.media}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-text-muted bg-white rounded-md px-3 py-1.5 border border-subtle">
                      <Icon name="ClockIcon" size={14} className="text-accent" />
                      {prog.duration}
                    </span>
                  </div>
                  <button
                    onClick={onBookClick}
                    className="btn-primary px-6 py-3 rounded-lg text-sm font-semibold self-start">
                    
                    Try a Free Session
                  </button>
                </div>
              </div>);

          })}
        </div>
      </div>
    </section>);

}