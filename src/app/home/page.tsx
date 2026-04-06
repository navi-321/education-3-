'use client';
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import TutorSection from './components/TutorSection';
import ProgramsSection from './components/ProgramsSection';
import BookingModal from './components/BookingModal';
import StickyMobileBar from './components/StickyMobileBar';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="texture min-h-screen bg-surface">
      <Header onBookClick={openModal} />

      <main>
        <HeroSection onBookClick={openModal} />
        <TutorSection onBookClick={openModal} />
        <ProgramsSection onBookClick={openModal} />

        {/* Final CTA strip */}
        <section
          id="booking"
          className="bg-primary py-24 px-6 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <div className="w-12 h-0.5 bg-accent mx-auto mb-8" />
            <h2
              className="text-4xl md:text-5xl font-medium text-white mb-4"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Begin with a complimentary session.
            </h2>
            <p className="text-base text-white/70 leading-relaxed mb-10 font-normal">
              Forty-five minutes, no obligation. Your young artist creates something they\'re proud of — 
              and you discover if our approach resonates with your family.
            </p>
            <button
              onClick={openModal}
              className="btn-primary px-10 py-4 rounded-lg text-base font-semibold"
            >
              Schedule Free Session
            </button>
            <p className="text-xs text-white/40 mt-4 uppercase tracking-wider">
              Available Tuesday–Saturday · Online or In-Person
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <StickyMobileBar onBookClick={openModal} />
      <BookingModal isOpen={modalOpen} onClose={closeModal} />
    </div>
  );
}