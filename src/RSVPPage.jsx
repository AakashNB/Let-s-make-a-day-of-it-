import React, { useState } from 'react';
import { Users, MapPin, Clock, Edit2, CheckCircle2, XCircle, Share2, CalendarRange } from 'lucide-react';

const RSVPPage = ({ onEditSchedule }) => {
  const [rsvpStatus, setRsvpStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const finalizedSchedule = [
    { id: 1, time: '4:00 PM', activity: 'Basketball', location: 'Activity Center Courts', type: 'Sports' },
    { id: 2, time: '6:30 PM', activity: 'Mexican', location: 'Fuzzy\'s Taco Shop', type: 'Food' },
    { id: 3, time: '8:00 PM', activity: 'Campus Walk', location: 'The Plinth', type: 'Outdoor' }
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText("https://daymaker.utdallas.edu/invite/xyz123");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-brand-primary font-sans text-brand-text pb-24 selection:bg-brand-accent selection:text-white relative">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none"></div>
      
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border p-4 shadow-sm flex items-center justify-between">
        <div className="max-w-3xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarRange size={20} className="text-brand-accent" />
            <h1 className="font-bold text-lg tracking-tight">Active Protocol</h1>
          </div>
          
          <div className="flex items-center gap-2 bg-white border border-brand-border px-3 py-1.5 rounded-full shadow-sm">
            <Users size={14} className="text-brand-muted" />
            <span className="text-xs font-semibold text-brand-text">Attending: <span className="text-green-600">4/5</span></span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto p-6 space-y-8 relative z-10 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-brand-text">Operation: Saturday Grind</h2>
          <p className="text-brand-muted text-sm font-medium">Organized by System Admin</p>
        </div>

        <section className="bg-white border border-brand-border rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-brand-primary border-b border-brand-border p-4 flex items-center gap-2">
            <Clock size={16} className="text-brand-accent" />
            <h3 className="font-semibold text-sm tracking-wide text-brand-text">Finalized Itinerary</h3>
          </div>
          
          <div className="p-6">
            <div className="relative border-l border-brand-border ml-3 pl-6 space-y-8">
              {finalizedSchedule.map((item, index) => (
                <div key={item.id} className="relative group">
                  <div className="absolute -left-[1.95rem] top-1 w-3 h-3 bg-brand-accent rounded-full border-2 border-white shadow-sm"></div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-start justify-between">
                    <div>
                      <div className="text-xs font-bold text-brand-accent mb-1">{item.time}</div>
                      <h4 className="text-lg font-bold text-brand-text mb-1">{item.activity}</h4>
                      <div className="flex items-center gap-1.5 text-sm text-brand-muted">
                        <MapPin size={14} /> {item.location}
                      </div>
                    </div>
                    
                    <div className="w-full sm:w-32 h-20 bg-brand-primary rounded-lg border border-brand-border flex items-center justify-center overflow-hidden relative group-hover:border-slate-300 transition-colors shadow-sm">
                      <div className="text-[10px] text-brand-muted font-bold tracking-widest uppercase z-10 bg-white/80 px-2 py-1 rounded backdrop-blur-sm">Map View</div>
                      <div className="absolute inset-0 opacity-40 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:10px_10px]"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white border border-brand-border rounded-2xl p-6 text-center shadow-sm relative overflow-hidden">
          <h3 className="font-semibold text-lg mb-4 text-brand-text">Confirm Your Attendance</h3>
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setRsvpStatus('yes')}
              className={`flex-1 max-w-[140px] py-3 rounded-lg font-medium flex justify-center items-center gap-2 border transition-all ${rsvpStatus === 'yes' ? 'bg-green-50 border-green-200 text-green-700 shadow-sm' : 'bg-white border-brand-border text-brand-muted hover:border-slate-400 hover:text-brand-text'}`}
            >
              <CheckCircle2 size={18} /> Accept
            </button>
            <button 
              onClick={() => setRsvpStatus('no')}
              className={`flex-1 max-w-[140px] py-3 rounded-lg font-medium flex justify-center items-center gap-2 border transition-all ${rsvpStatus === 'no' ? 'bg-red-50 border-red-200 text-red-700 shadow-sm' : 'bg-white border-brand-border text-brand-muted hover:border-slate-400 hover:text-brand-text'}`}
            >
              <XCircle size={18} /> Decline
            </button>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-brand-border p-4 z-50">
        <div className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
          <button 
            onClick={onEditSchedule}
            className="flex-1 flex justify-center items-center gap-2 bg-white hover:bg-slate-50 text-brand-text border border-brand-border py-3 rounded-lg font-medium shadow-sm transition-colors"
          >
            <Edit2 size={16} /> Edit Parameters
          </button>
          
          <button 
            onClick={handleCopy}
            className="flex-[2] flex justify-center items-center gap-2 bg-brand-text hover:bg-slate-800 text-white py-3 rounded-lg font-semibold shadow-md transition-all"
          >
            {copied ? (
              <span className="flex items-center gap-2 animate-in fade-in zoom-in duration-200">
                <CheckCircle2 size={18} /> Link Copied
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Share2 size={18} /> Copy Invite Link
              </span>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
export default RSVPPage;
