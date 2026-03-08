import React from 'react';
import { Hexagon } from 'lucide-react';

const Splash = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brand-primary px-4 selection:bg-brand-accent selection:text-white font-sans">
      <div className="flex flex-col items-center w-full max-w-sm">
        <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-brand-secondary border border-brand-border mb-8 shadow-sm">
          <Hexagon size={28} strokeWidth={2} className="text-brand-accent" />
        </div>
        <h1 className="text-2xl font-semibold text-brand-text tracking-tight mb-2">
          Let's make a day of it!
        </h1>
        <p className="text-brand-muted text-sm mb-10">
          Initializing secure environment
        </p>
        <div className="h-1 w-48 bg-brand-border rounded-full overflow-hidden relative">
          <div className="absolute top-0 left-0 h-full w-full bg-brand-accent origin-left" style={{ animation: 'progress 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Splash;
