import React from 'react';
import { Users, MapPin, Clock, Plus, Activity, CalendarRange, Search } from 'lucide-react';

const Home = ({ onNavigateCreation }) => {
  // Mock active protocols
  const activeProtocols = [
    {
      id: 1,
      title: 'Operation: Saturday Grind',
      organizer: 'System Admin',
      attending: '4/5',
      schedule: [
        { id: 101, time: '4:00 PM', activity: 'Basketball', location: 'Activity Center Courts', category: 'Sports' },
        { id: 102, time: '6:30 PM', activity: 'Mexican (Fuzzy\'s)', location: 'Fuzzy\'s Taco Shop', category: 'Food' },
      ]
    },
    {
      id: 2,
      title: 'Project Final Prep',
      organizer: 'Alex K.',
      attending: '3/4',
      schedule: [
        { id: 201, time: '1:00 PM', activity: 'Library Session', location: 'McDermott Library', category: 'Studying' },
        { id: 202, time: '4:00 PM', activity: 'Cafe Break', location: 'Starbucks (SU)', category: 'Food' },
      ]
    },
    {
      id: 3,
      title: 'Evening Chill',
      organizer: 'Jordan M.',
      attending: '6/8',
      schedule: [
        { id: 301, time: '6:00 PM', activity: 'Campus Walk', location: 'The Plinth', category: 'Outdoor' },
        { id: 302, time: '7:30 PM', activity: 'Board Games', location: 'Student Union Lounge', category: 'Games' },
      ]
    },
    {
      id: 4,
      title: 'Active Sunday',
      organizer: 'Sam T.',
      attending: '12/12',
      schedule: [
        { id: 401, time: '2:00 PM', activity: 'Soccer', location: 'UTD Multi-Purpose Field', category: 'Sports' },
        { id: 402, time: '4:30 PM', activity: 'Park Picnic', location: 'Point North Park', category: 'Outdoor' },
        { id: 403, time: '6:00 PM', activity: 'Billiards', location: 'SU Comet Cabbie', category: 'Games' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-primary font-sans text-brand-text pb-10 selection:bg-brand-accent selection:text-white relative">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none"></div>
      
      {/* Top Header / Nav Bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-brand-border p-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-text">
            <Activity size={22} className="text-brand-accent" />
            <h1 className="font-bold text-lg tracking-tight">Active Protocols</h1>
          </div>
          
          <button 
            onClick={onNavigateCreation}
            className="flex items-center gap-2 bg-brand-text hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors text-sm"
          >
            <Plus size={16} /> Deploy New
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6 space-y-8 relative z-10 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* Search / Filter Bar (Mock) */}
        <div className="bg-white border border-brand-border rounded-xl p-3 shadow-sm flex items-center gap-3">
          <Search size={18} className="text-brand-muted ml-2" />
          <input 
            type="text" 
            placeholder="Search network for active protocols..." 
            className="w-full bg-transparent outline-none text-sm text-brand-text placeholder-brand-muted"
          />
        </div>

        {/* Feed of Active Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {activeProtocols.map(protocol => (
            <div key={protocol.id} className="bg-white border border-brand-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
              {/* Card Header */}
              <div className="px-5 py-4 border-b border-brand-border bg-slate-50 flexItems-center justify-between">
                <div>
                  <h3 className="font-bold text-brand-text text-base leading-tight mb-1">{protocol.title}</h3>
                  <p className="text-brand-muted text-xs font-semibold uppercase tracking-wide">Sys: {protocol.organizer}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-brand-border px-2.5 py-1 rounded-md shadow-sm">
                  <Users size={12} className="text-brand-muted" />
                  <span className="text-[11px] font-bold text-brand-text">{protocol.attending}</span>
                </div>
              </div>

              {/* Card Timeline Body */}
              <div className="p-5 flex-1">
                <div className="relative border-l border-brand-border ml-2 pl-5 space-y-6">
                  {protocol.schedule.map(item => (
                    <div key={item.id} className="relative">
                      {/* Timeline Node */}
                      <div className="absolute -left-[1.6rem] top-1 w-2.5 h-2.5 bg-brand-accent rounded-full border-2 border-white shadow-sm group-hover:scale-110 transition-transform"></div>
                      
                      <div>
                        <div className="flex items-baseline gap-2 mb-0.5">
                          <span className="text-xs font-bold text-brand-accent">{item.time}</span>
                          <span className="text-xs font-semibold text-brand-muted px-1.5 py-0.5 bg-slate-100 rounded border border-brand-border">{item.category}</span>
                        </div>
                        <h4 className="text-sm font-bold text-brand-text mb-0.5">{item.activity}</h4>
                        <div className="flex items-center gap-1 text-xs text-brand-muted">
                          <MapPin size={12} /> {item.location}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Join Action Area */}
              <div className="p-3 bg-slate-50 border-t border-brand-border mt-auto">
                 <button className="w-full py-2 bg-white border border-brand-border rounded-lg text-sm font-semibold text-brand-text hover:border-brand-accent hover:text-brand-accent transition-colors">
                    View Details
                 </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
