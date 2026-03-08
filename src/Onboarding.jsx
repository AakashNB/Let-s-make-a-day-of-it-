import React from 'react';
import { ArrowRight, Hexagon } from 'lucide-react';

const Onboarding = ({ onSignIn }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-brand-primary px-6 relative font-sans selection:bg-brand-accent selection:text-white">
      {/* Light tech grid background accent */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60"></div>

      <div className="w-full max-w-md relative z-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-brand-secondary border border-brand-border mb-6 shadow-sm">
          <Hexagon size={24} strokeWidth={1.5} className="text-brand-accent" />
        </div>
        <h1 className="text-4xl font-bold text-brand-text text-center mb-6 tracking-tight">
          System Access
        </h1>
        <div className="bg-white/80 backdrop-blur-md border border-brand-border rounded-2xl p-6 text-center mb-8 w-full shadow-sm">
          <p className="text-brand-muted text-sm leading-relaxed font-medium">
            Coordinate group plans with precision. <br/>
            Our scheduling engine helps you architect and optimize your itinerary effortlessly.
          </p>
        </div>
        <div className="w-full flex flex-col items-center">
          <button 
            onClick={onSignIn}
            className="w-full bg-brand-text text-white font-medium text-base py-3.5 rounded-lg shadow-md hover:bg-slate-800 transition-all duration-300 flex justify-center items-center gap-2 group"
          >
            Authenticate via UTD SSO
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
          
          <div className="mt-5 flex items-center gap-2 text-xs text-brand-muted font-medium">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            Requires validated @utdallas.edu domain
          </div>
        </div>
      </div>
    </div>
  );
};
export default Onboarding;
