'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MEDIA_OPTIONS = [
  { value: 'drawing', label: 'Drawing & Sketching' },
  { value: 'painting', label: 'Painting' },
  { value: 'digital', label: 'Digital Art' },
  { value: 'mixed', label: 'Mixed Media' },
  { value: 'unsure', label: "Not Sure Yet" },
];

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

function generateCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return { firstDay, daysInMonth };
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [medium, setMedium] = useState('');
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [emailCapture, setEmailCapture] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [pdfSubmitted, setPdfSubmitted] = useState(false);

  const today = new Date();
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  const { firstDay, daysInMonth } = generateCalendarDays(calYear, calMonth);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setPdfSubmitted(false);
      setChildName('');
      setChildAge('');
      setMedium('');
      setSelectedDate(null);
      setSelectedTime('');
      setEmailCapture('');
    }, 300);
  }, [onClose]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const isDisabledDay = (day: number) => {
    const d = new Date(calYear, calMonth, day);
    return d.getDay() === 0 || d < today;
  };

  const handleBookingSubmit = () => {
    // Form submission handler — connect to backend/CRM here
    setSubmitted(true);
  };

  const handlePdfSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // PDF lead capture — connect to email marketing service here
    setPdfSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative bg-white rounded-t-2xl sm:rounded-2xl w-full sm:max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-subtle px-6 py-4 flex items-center justify-between rounded-t-2xl sm:rounded-t-2xl z-10">
          <div>
            <h3
              className="text-xl font-medium text-text"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              {submitted ? 'You\'re all set!' : 'Schedule Your Free Session'}
            </h3>
            {!submitted && (
              <p className="text-xs text-text-muted mt-0.5">45-minute trial · No commitment</p>
            )}
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-subtle transition-colors"
            aria-label="Close"
          >
            <Icon name="XMarkIcon" size={16} className="text-text" />
          </button>
        </div>

        <div className="px-6 pb-6 pt-4">
          {submitted ? (
            /* Success state */
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="CheckCircleIcon" variant="solid" size={32} className="text-accent" />
              </div>
              <h4
                className="text-2xl font-medium text-text mb-2"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                See you soon!
              </h4>
              <p className="text-sm text-text-muted leading-relaxed mb-6">
                We\'ve sent a confirmation to your email with everything you need for{' '}
                {childName}\'s first session on {MONTH_NAMES[calMonth]} {selectedDate}.
              </p>
              {!pdfSubmitted ? (
                <div className="bg-muted rounded-xl p-5 text-left">
                  <p className="text-sm font-semibold text-text mb-1">
                    While you wait — download our Parent Guide
                  </p>
                  <p className="text-xs text-text-muted mb-4">
                    "Nurturing Young Artists" — practical tips for supporting creativity at home.
                  </p>
                  <form onSubmit={handlePdfSubmit} className="flex gap-2">
                    <input
                      type="email"
                      className="form-input flex-1 text-sm py-2.5"
                      placeholder="your@email.com"
                      value={emailCapture}
                      onChange={(e) => setEmailCapture(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn-primary px-4 py-2.5 rounded-lg text-sm whitespace-nowrap">
                      Send Guide
                    </button>
                  </form>
                </div>
              ) : (
                <div className="bg-accent/5 rounded-xl p-4 text-center">
                  <p className="text-sm text-text font-medium">
                    Guide sent! Check your inbox.
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Step indicators */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <React.Fragment key={s}>
                    <div
                      className={`step-dot ${
                        s < step ? 'completed' : s === step ? 'active' : 'inactive'
                      }`}
                    >
                      {s < step ? (
                        <Icon name="CheckIcon" size={14} className="text-white" />
                      ) : (
                        s
                      )}
                    </div>
                    {s < 3 && (
                      <div
                        className={`flex-1 h-px transition-colors duration-300 ${
                          s < step ? 'bg-text-muted' : 'bg-subtle'
                        }`}
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Child info */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-text mb-4">
                    Tell us about your young artist
                  </h4>
                  <div>
                    <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-1.5">
                      Child\'s First Name
                    </label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Sofia"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-text-muted uppercase tracking-wider block mb-1.5">
                      Age
                    </label>
                    <input
                      type="number"
                      min={5}
                      max={18}
                      className="form-input"
                      placeholder="e.g. 10"
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    disabled={!childName || !childAge}
                    className="btn-primary w-full py-3.5 rounded-lg text-sm font-semibold mt-2 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                </div>
              )}

              {/* Step 2: Medium preference */}
              {step === 2 && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-text mb-2">
                    What interests {childName || 'your child'} most?
                  </h4>
                  <p className="text-xs text-text-subtle mb-4">
                    This helps us match the perfect instructor — no wrong answers.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {MEDIA_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setMedium(opt.value)}
                        className={`radio-pill ${medium === opt.value ? 'selected' : ''}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setStep(1)}
                      className="flex-1 py-3.5 rounded-lg text-sm font-semibold border border-subtle text-text-muted hover:border-text-muted hover:text-text transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!medium}
                      className="flex-1 btn-primary py-3.5 rounded-lg text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Calendar */}
              {step === 3 && (
                <div className="space-y-4">
                  <h4 className="text-base font-semibold text-text mb-1">
                    Choose a 45-minute session
                  </h4>
                  <p className="text-xs text-text-subtle mb-3">
                    Sessions available online or in-person (New York studio). Tuesday–Saturday.
                  </p>

                  {/* Calendar */}
                  <div className="bg-white rounded-xl p-4 border border-subtle">
                    <div className="flex items-center justify-between mb-3">
                      <button
                        onClick={() => {
                          if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
                          else setCalMonth(m => m - 1);
                        }}
                        className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
                      >
                        <Icon name="ChevronLeftIcon" size={16} className="text-text-muted" />
                      </button>
                      <p className="text-sm font-semibold text-text">
                        {MONTH_NAMES[calMonth]} {calYear}
                      </p>
                      <button
                        onClick={() => {
                          if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
                          else setCalMonth(m => m + 1);
                        }}
                        className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
                      >
                        <Icon name="ChevronRightIcon" size={16} className="text-text-muted" />
                      </button>
                    </div>
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                        <div key={d} className="text-center text-xs font-semibold text-text-subtle py-1">
                          {d}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-1">
                      {Array.from({ length: firstDay }).map((_, i) => (
                        <div key={`empty-${i}`} />
                      ))}
                      {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        const disabled = isDisabledDay(day);
                        return (
                          <button
                            key={day}
                            disabled={disabled}
                            onClick={() => setSelectedDate(day)}
                            className={`cal-day ${selectedDate === day ? 'cal-day-selected' : ''} ${disabled ? 'cal-day-disabled' : ''}`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time slots */}
                  {selectedDate && (
                    <div>
                      <p className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                        Available Times
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {TIME_SLOTS.map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`radio-pill text-sm ${selectedTime === t ? 'selected' : ''}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setStep(2)}
                      className="flex-1 py-3.5 rounded-lg text-sm font-semibold border border-subtle text-text-muted hover:border-text-muted hover:text-text transition-colors"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleBookingSubmit}
                      disabled={!selectedDate || !selectedTime}
                      className="flex-1 btn-primary py-3.5 rounded-lg text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Confirm Booking
                    </button>
                  </div>
                </div>
              )}

              {/* PDF secondary path */}
              <div className="mt-6 pt-5 border-t border-subtle">
                <p className="text-xs text-text-subtle mb-3 text-center">
                  Not ready to schedule?
                </p>
                {!pdfSubmitted ? (
                  <form onSubmit={handlePdfSubmit} className="flex gap-2">
                    <input
                      type="email"
                      className="form-input flex-1 text-sm py-2.5"
                      placeholder="Email for Parent Guide"
                      value={emailCapture}
                      onChange={(e) => setEmailCapture(e.target.value)}
                    />
                    <button type="submit" disabled={!emailCapture} className="btn-outline px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap disabled:opacity-40">
                      Get Guide
                    </button>
                  </form>
                ) : (
                  <p className="text-xs text-center text-accent font-medium">
                    Parent Guide sent to your inbox!
                  </p>
                )}
                <p className="text-[11px] text-text-subtle text-center mt-2">
                  "Nurturing Young Artists" — complimentary guide
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}