import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="bg-primary text-white/70 border-t border-subtle">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <AppLogo
          text="Canvas & Co."
          size={28}
          iconName="SwatchIcon"
          className="text-white/90"
        />
        <div className="flex items-center gap-8 text-sm font-medium">
          <a href="#tutors" className="hover:text-white transition-colors">
            Instructors
          </a>
          <a href="#programs" className="hover:text-white transition-colors">
            Programs
          </a>
          <a href="#booking" className="hover:text-white transition-colors">
            Schedule
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
        </div>
        <p className="text-sm">© 2026 Canvas & Co. Art Studio</p>
      </div>
    </footer>
  );
}