import React, { useState } from 'react';
import { User, Sparkles, MapPin, Clock, Plus, SendHorizontal, LayoutList, ChevronDown, CheckCircle2 } from 'lucide-react';

const EventCreation = ({ onFinalize }) => {
  const [magicPrompt, setMagicPrompt] = useState('');
  const [guestInput, setGuestInput] = useState('');
  const [guests, setGuests] = useState([]);
  
  const [schedule, setSchedule] = useState([
    { id: 1, time: '12:00 PM', category: 'Select Category', subcategory: '', location: '', isValidated: false }
  ]);

  const categories = {
    'Sports': ['Basketball', 'Soccer', 'Tennis'],
    'Outdoor': ['Hiking', 'Park Picnic', 'Campus Walk'],
    'Studying': ['Library Session', 'Group Project', 'Quiet Study'],
    'Food': ['Mexican', 'Italian', 'Cafe', 'Dining Hall', 'Fast Food'],
    'Games': ['Board Games', 'Video Games', 'Billiards']
  };

  const handleAddGuest = (e) => {
    if (e.key === 'Enter' && guestInput.trim()) {
      setGuests([...guests, guestInput.trim()]);
      setGuestInput('');
    }
  };

  const removeGuest = (index) => {
    setGuests(guests.filter((_, i) => i !== index));
  };

  const addBlock = () => {
    setSchedule([...schedule, { id: Date.now(), time: 'Time', category: 'Select Category', subcategory: '', location: '', isValidated: false }]);
  };

  const updateBlock = (id, field, value) => {
    setSchedule(schedule.map(block => {
      if (block.id === id) {
        const updatedBlock = { ...block, [field]: value };
        if (field === 'category') updatedBlock.subcategory = '';
        if (field === 'location') {
           const utdRooms = ['SSB 2.102', 'SU 2.404', 'ECSS 2.102', 'JSOM 1.111', 'library', 'SU', 'plinth'];
           updatedBlock.isValidated = utdRooms.some(room => value.toLowerCase().includes(room.toLowerCase()));
        }
        return updatedBlock;
      }
      return block;
    }));
  };

  const removeBlock = (id) => {
    setSchedule(schedule.filter(block => block.id !== id));
  };

  const handleMagicGenerate = () => {
    setSchedule([
      { id: Date.now(), time: '4:00 PM', category: 'Sports', subcategory: 'Basketball', location: 'Activity Center Courts', isValidated: true },
      { id: Date.now() + 1, time: '6:30 PM', category: 'Food', subcategory: 'Mexican', location: 'Fuzzy\'s Taco Shop', isValidated: false },
      { id: Date.now() + 2, time: '8:00 PM', category: 'Outdoor', subcategory: 'Campus Walk', location: 'The Plinth', isValidated: true }
    ]);
    setGuests(['Alex', 'Jordan', 'Sam']);
  };

  return (
    <div className="min-h-screen bg-brand-primary font-sans text-brand-text pb-24 selection:bg-brand-accent selection:text-white relative">
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none"></div>
      
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border p-4 shadow-sm">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-brand-text">
            <LayoutList size={20} className="text-brand-accent" />
            <h1 className="font-bold text-lg tracking-tight">Itinerary Architect</h1>
          </div>
          <div className="text-xs font-semibold bg-brand-secondary border border-brand-border text-brand-muted px-2 py-1 rounded-md">
            SYSTEM ADMIN
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-6 space-y-8 relative z-10 pt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        {/* 1. AI Magic Prompt */}
        <section className="bg-white border border-brand-border rounded-xl p-5 shadow-sm relative overflow-hidden focus-within:ring-2 focus-within:ring-brand-accent/20 transition-all">
          <h2 className="text-sm font-semibold text-brand-text mb-3 flex items-center gap-2 uppercase tracking-wider">
            <Sparkles size={16} className="text-brand-accent" /> Copilot Engine
          </h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input 
              type="text" 
              value={magicPrompt}
              onChange={(e) => setMagicPrompt(e.target.value)}
              placeholder="AI prompt: Play basketball, get food after, and then drive around..." 
              className="w-full bg-brand-primary border border-brand-border rounded-lg p-3.5 text-sm focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder-brand-muted"
            />
            <button 
              onClick={handleMagicGenerate}
              className="bg-brand-text hover:bg-slate-800 text-white rounded-lg px-5 font-medium text-sm flex items-center justify-center gap-2 transition-all shadow-md whitespace-nowrap min-h-[46px]"
            >
              Generate Protocol
            </button>
          </div>
        </section>

        {/* 2. Guest List Module */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-brand-muted uppercase tracking-wider flex items-center gap-2">
            <User size={16} /> Assign Personnel
          </h2>
          <div className="flex flex-wrap items-center gap-2 border border-brand-border rounded-xl p-3 bg-white shadow-sm min-h-[3.5rem] focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent transition-all">
            {guests.map((guest, idx) => (
              <div key={idx} className="bg-brand-primary border border-brand-border px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 text-brand-text">
                {guest}
                <button onClick={() => removeGuest(idx)} className="text-brand-muted hover:text-red-500 font-bold ml-1">&times;</button>
              </div>
            ))}
            <input 
              type="text" 
              placeholder="Search directory or type alias + Enter..." 
              value={guestInput}
              onChange={(e) => setGuestInput(e.target.value)}
              onKeyDown={handleAddGuest}
              className="flex-1 min-w-[200px] bg-transparent outline-none text-sm p-1 ml-1 placeholder-brand-muted"
            />
          </div>
        </section>

        {/* 3. Manual Schedule Builder / Timeline UI */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-brand-muted uppercase tracking-wider flex items-center justify-between border-b border-brand-border pb-2">
            <div className="flex items-center gap-2">
               <Clock size={16} /> Protocol Timeline
            </div>
          </h2>
          
          <div className="relative border-l border-brand-border ml-3 pl-6 space-y-6 pt-2">
            {schedule.map((block, index) => (
              <div key={block.id} className="relative bg-white border border-brand-border rounded-xl p-4 shadow-sm group hover:border-slate-300 transition-colors">
                
                {/* Timeline Node */}
                <div className="absolute -left-[1.95rem] top-6 w-3 h-3 bg-white border-2 border-brand-border rounded-full group-hover:border-brand-accent transition-colors"></div>

                {/* Block Header / Action */}
                <div className="flex justify-between items-center mb-3">
                  <div className="relative">
                    <input 
                      type="text" 
                      value={block.time}
                      onChange={(e) => updateBlock(block.id, 'time', e.target.value)}
                      className="bg-brand-primary border border-brand-border rounded-md px-3 py-1.5 text-xs font-bold w-24 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    />
                  </div>
                  {schedule.length > 1 && (
                    <button onClick={() => removeBlock(block.id)} className="text-slate-400 hover:text-red-500 transition-colors p-1">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  {/* Category */}
                  <div className="relative">
                    <select 
                      value={block.category}
                      onChange={(e) => updateBlock(block.id, 'category', e.target.value)}
                      className="w-full appearance-none bg-brand-primary border border-brand-border text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent text-brand-text"
                    >
                      <option disabled>Select Category</option>
                      {Object.keys(categories).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-3.5 text-brand-muted pointer-events-none" />
                  </div>

                  {/* Subcategory */}
                  <div className="relative">
                    <select 
                      value={block.subcategory}
                      onChange={(e) => updateBlock(block.id, 'subcategory', e.target.value)}
                      disabled={block.category === 'Select Category'}
                      className="w-full appearance-none bg-brand-primary border border-brand-border text-sm rounded-lg px-3 py-2.5 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent disabled:opacity-50 disabled:bg-slate-100 disabled:cursor-not-allowed text-brand-text"
                    >
                      <option value="" disabled>Select Activity</option>
                      {categories[block.category]?.map(sub => <option key={sub} value={sub}>{sub}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-3.5 text-brand-muted pointer-events-none" />
                  </div>
                </div>

                {/* Location Integration */}
                <div className="relative bg-brand-primary border border-brand-border rounded-lg flex items-center px-3 py-2.5 focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent transition-all overflow-hidden">
                  <MapPin size={16} className={`mr-2 ${block.isValidated ? 'text-green-600' : 'text-brand-muted'}`} />
                  <input 
                    type="text"
                    value={block.location}
                    onChange={(e) => updateBlock(block.id, 'location', e.target.value)}
                    placeholder={block.subcategory ? `Suggesting nearest ${block.subcategory}...` : "Location / Terminal ID"}
                    className="bg-transparent border-none text-sm w-full outline-none placeholder-brand-muted"
                  />
                  {block.isValidated && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green-50 border border-green-200 text-green-700 text-xs font-bold tracking-wide">
                      <CheckCircle2 size={12} /> SECURE LOC
                    </div>
                  )}
                </div>

              </div>
            ))}

            <button 
              onClick={addBlock}
              className="w-full py-4 flex items-center justify-center gap-2 border border-dashed border-slate-300 rounded-xl text-brand-muted text-sm font-medium hover:border-brand-accent hover:text-brand-accent transition-all hover:bg-white"
            >
              <Plus size={16} /> Append Timeline Block
            </button>
          </div>
        </section>
      </main>

      {/* 4. Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t border-brand-border p-4 z-50">
        <div className="max-w-3xl mx-auto flex justify-end">
          <button 
            onClick={onFinalize}
            className="flex items-center gap-2 bg-brand-accent hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all"
          >
            Deploy Protocol <SendHorizontal size={18} />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default EventCreation;
