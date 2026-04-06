'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TutorPairProps {
  tutor: {
    name: string;
    title: string;
    story: string;
    credentials: string[];
    photo: string;
    photoAlt: string;
    actionPhoto: string;
    actionPhotoAlt: string;
    actionCaption: string;
  };
  index: number;
  onBookClick: () => void;
}

function TutorPair({ tutor, index, onBookClick }: TutorPairProps) {
  const isEven = index % 2 === 0;
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.15 }
    );
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  const portraitBlock =
  <div
    ref={isEven ? leftRef : rightRef}
    className={`${isEven ? 'reveal-hidden-left' : 'reveal-hidden-right'} flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16`}>
    
      <div className="max-w-md">
        <div className="section-divider mb-6" />
        <h3
        className="text-3xl md:text-4xl font-medium text-text mb-2"
        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
        
          {tutor.name}
        </h3>
        <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-6">
          {tutor.title}
        </p>
        <p className="text-base text-text-muted leading-relaxed mb-8 font-normal">
          {tutor.story}
        </p>
        <ul className="space-y-2 mb-8">
          {tutor.credentials.map((c, i) =>
        <li key={i} className="flex items-start gap-3 text-sm text-text-muted">
              <Icon name="CheckCircleIcon" variant="solid" size={18} className="text-accent mt-0.5 shrink-0" />
              {c}
            </li>
        )}
        </ul>
        <button
        onClick={onBookClick}
        className="btn-outline px-6 py-3 rounded-lg text-sm">
        
          Schedule with {tutor.name.split(' ')[0]}
        </button>
      </div>
    </div>;


  const photoBlock =
  <div
    ref={isEven ? rightRef : leftRef}
    className={`${isEven ? 'reveal-hidden-right' : 'reveal-hidden-left'} relative overflow-hidden img-zoom min-h-[420px] lg:min-h-[560px]`}>
    
      <AppImage
      src={tutor.photo}
      alt={tutor.photoAlt}
      fill
      className="object-cover object-top" />
    
      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
    </div>;


  return (
    <div className="grid lg:grid-cols-2 border-b border-subtle">
      {isEven ? portraitBlock : photoBlock}
      {isEven ? photoBlock : portraitBlock}
    </div>);

}

// Action shot section — tutor working with a student
function TutorAction({
  tutor,
  index,
  onBookClick





}: {tutor: TutorPairProps['tutor'];index: number;onBookClick: () => void;}) {
  const isEven = index % 2 === 0;
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.15 }
    );
    if (leftRef.current) observer.observe(leftRef.current);
    if (rightRef.current) observer.observe(rightRef.current);
    return () => observer.disconnect();
  }, []);

  const imgBlock =
  <div
    ref={!isEven ? leftRef : rightRef}
    className={`${!isEven ? 'reveal-hidden-left' : 'reveal-hidden-right'} relative overflow-hidden img-zoom min-h-[420px] lg:min-h-[520px]`}>
    
      <AppImage
      src={tutor.actionPhoto}
      alt={tutor.actionPhotoAlt}
      fill
      className="object-cover object-center" />
    
      <div className="absolute bottom-6 left-6">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl px-5 py-4 shadow-md max-w-[260px]">
          <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-1">
            In Session
          </p>
          <p className="text-sm text-text font-medium leading-snug">
            {tutor.actionCaption}
          </p>
        </div>
      </div>
    </div>;


  const quoteBlock =
  <div
    ref={!isEven ? rightRef : leftRef}
    className={`${!isEven ? 'reveal-hidden-right' : 'reveal-hidden-left'} bg-primary flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16`}>
    
      <div className="max-w-md">
        <Icon name="ChatBubbleLeftRightIcon" size={28} className="text-white/40 mb-6" />
        <blockquote
        className="text-2xl md:text-3xl font-normal text-white leading-relaxed mb-6 italic"
        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
        
          {index === 0 ?
        '"My goal isn\'t to teach technique—it\'s to help students discover what they want to say."' :
        '"A portfolio should tell a story. I help students find theirs."'}
        </blockquote>
        <p className="text-white/60 text-sm font-semibold uppercase tracking-wider mb-8">
          — {tutor.name}
        </p>
        <button
        onClick={onBookClick}
        className="btn-primary px-6 py-3 rounded-lg text-sm font-semibold">
        
          Start Free Session
        </button>
      </div>
    </div>;


  return (
    <div className="grid lg:grid-cols-2 border-b border-subtle">
      {!isEven ? imgBlock : quoteBlock}
      {!isEven ? quoteBlock : imgBlock}
    </div>);

}

const tutors = [
{
  name: 'Elena Vasquez',
  title: 'Contemporary Painter · Former Art Director',
  story:
  'Elena spent a decade in New York\'s advertising world before returning to her true passion: teaching young artists to see the world differently. She brings the precision of a professional and the warmth of a mentor who genuinely believes every child has something worth expressing.',
  credentials: [
  'MFA, Rhode Island School of Design',
  '8 years professional painting experience',
  'Specializes in acrylics, mixed media, and creative storytelling',
  'Featured in Group Gallery Show, Brooklyn 2023'],

  photo:
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
  photoAlt:
  'Portrait of Elena, a confident woman in her thirties with dark hair, in a bright studio space surrounded by artwork',
  actionPhoto:
  "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
  actionPhotoAlt:
  'Elena guiding a young student at an easel, both focused on a colorful painting in progress',
  actionCaption: 'Elena works with a student on color layering techniques.'
},
{
  name: 'Marcus Chen',
  title: 'Illustrator · Digital Arts Specialist',
  story:
  'Marcus grew up sketching in the margins of textbooks before discovering digital art in high school. Now he helps teenagers bridge traditional and digital mediums, showing them how pencil sketches become polished illustrations. He believes technology should amplify creativity, not replace it.',
  credentials: [
  'BFA, California College of the Arts',
  'Published illustrator for 3 children\'s book series',
  'Expert in digital illustration, sketching, and character design',
  'Former teaching artist at SFMOMA youth programs'],

  photo:
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  photoAlt:
  'Portrait of Marcus, a friendly man in his early thirties with glasses, holding a stylus and tablet',
  actionPhoto:
  "https://images.unsplash.com/photo-1515488042361-ee00e0ddd7e4?w=800&q=80",
  actionPhotoAlt:
  'Marcus seated beside a teenage student reviewing digital artwork on a tablet',
  actionCaption: 'Marcus reviews character designs with a student building their portfolio.'
}];


export default function TutorSection({ onBookClick }: {onBookClick: () => void;}) {
  return (
    <section id="tutors" className="bg-surface">
      {/* Section header */}
      <div className="max-w-2xl mx-auto text-center px-6 py-20">
        <div className="section-divider mx-auto mb-6" />
        <h2
          className="text-4xl md:text-5xl font-medium text-text mb-4"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
          
          Meet your mentors
        </h2>
        <p className="text-base text-text-muted leading-relaxed font-normal">
          A curated team of practicing artists — each bringing professional experience 
          and a genuine commitment to nurturing young creative voices.
        </p>
      </div>

      {tutors.map((tutor, i) =>
      <React.Fragment key={tutor.name}>
          <TutorPair tutor={tutor} index={i} onBookClick={onBookClick} />
          <TutorAction tutor={tutor} index={i} onBookClick={onBookClick} />
        </React.Fragment>
      )}
    </section>);

}