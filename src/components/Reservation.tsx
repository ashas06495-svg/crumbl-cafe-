import { motion } from 'motion/react';
import { useState } from 'react';
import { Calendar, Clock, Users, ArrowUpRight, CheckCircle2, Sparkles, Coffee, Wifi } from 'lucide-react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    request: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = "917073713239";
    const message = `Hello Crumbl Patisserie & Cafe,\n\nI would like to reserve a table.\n\nName: ${formData.name}\nReservation Date: ${formData.date}\nPreferred Time: ${formData.time}\nNumber of Guests: ${formData.guests}\nSpecial Request: ${formData.request || 'None'}\n\nPlease confirm availability.`;
    
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const features = [
    { icon: <Coffee className="w-4 h-4" />, text: "Perfect for Coffee Dates" },
    { icon: <Users className="w-4 h-4" />, text: "Family Friendly" },
    { icon: <Sparkles className="w-4 h-4" />, text: "Evening Ambience" },
    { icon: <Wifi className="w-4 h-4" />, text: "Free WiFi" },
  ];

  return (
    <section id="reservation" className="py-24 md:py-32 bg-[#3B2A26] bg-grain relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C89B6D]/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#F5E6D3]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#C89B6D] text-sm tracking-[0.2em] uppercase font-semibold mb-4 block">Reserve Your Cozy Corner</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#F5E6D3] mb-6">
              Plan Your Perfect <span className="italic text-[#C89B6D]">Visit</span>
            </h2>
            <p className="text-[#F5E6D3]/80 max-w-2xl mx-auto font-light leading-relaxed md:text-lg">
              Reserve a table for your coffee break, dessert date, or relaxing evening at Crumbl.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-stretch">
          
          {/* Left Side: Cinematic Visuals */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12 relative rounded-[2.5rem] overflow-hidden group min-h-[400px] lg:min-h-full"
          >
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200" 
              alt="Cozy Cafe Ambience" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3s] group-hover:scale-105 sepia-[0.15] contrast-110"
              referrerPolicy="no-referrer"
            />
            {/* Dark warm overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B2A26] via-[#3B2A26]/40 to-transparent z-10"></div>
            
            {/* Floating ambient particles (pseudo) */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGZpbHRlciBpZD0ibgiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjciIG51bU9jdGF2ZXM9IjMiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbikiIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')] opacity-30 z-20 mix-blend-overlay"></div>

            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-30">
              <div className="glass-panel bg-[#3B2A26]/60 backdrop-blur-md rounded-2xl p-6 border border-[#C89B6D]/20 shadow-2xl">
                <h3 className="font-serif text-[#F5E6D3] text-2xl mb-4">The Premium Experience</h3>
                <ul className="space-y-3">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-[#F5E6D3]/80 text-sm font-light">
                      <span className="text-[#C89B6D] shrink-0 p-1.5 rounded-full bg-[#C89B6D]/10">
                        {feature.icon}
                      </span>
                      {feature.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Reservation Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12"
          >
            <div className="glass-panel rounded-[2.5rem] p-8 md:p-12 border border-[#C89B6D]/10 bg-[#3B2A26]/40 backdrop-blur-sm relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)]">
              
              {/* Form Highlight Glow */}
              <div className="absolute -top-32 -right-32 w-64 h-64 bg-[#C89B6D]/10 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="flex items-center gap-2 mb-8 inline-flex px-4 py-2 rounded-full bg-[#C89B6D]/10 border border-[#C89B6D]/20">
                 <span className="w-2 h-2 rounded-full bg-[#C89B6D] animate-pulse"></span>
                 <span className="text-[11px] uppercase tracking-widest text-[#C89B6D] font-semibold">Evening Slots Fill Fast</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2 group">
                    <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl px-5 py-4 text-[#F5E6D3] placeholder-[#F5E6D3]/30 focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2 group">
                    <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="For quick confirmation"
                      className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl px-5 py-4 text-[#F5E6D3] placeholder-[#F5E6D3]/30 focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Date field */}
                  <div className="space-y-2 group">
                    <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C89B6D]/70 pointer-events-none" />
                      <input 
                        type="date" 
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl pl-12 pr-4 py-4 text-[#F5E6D3] focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  {/* Time field */}
                  <div className="space-y-2 group">
                    <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C89B6D]/70 pointer-events-none" />
                      <input 
                        type="time" 
                        name="time"
                        required
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl pl-12 pr-4 py-4 text-[#F5E6D3] focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300 [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  {/* Guests field */}
                  <div className="space-y-2 group">
                    <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#C89B6D]/70 pointer-events-none" />
                      <select 
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl pl-12 pr-4 py-4 text-[#F5E6D3] focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300 appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num} className="bg-[#3B2A26]">{num} Person{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Request */}
                <div className="space-y-2 group">
                  <label className="text-xs uppercase tracking-widest text-[#F5E6D3]/60 font-semibold pl-1">Special Request (Optional)</label>
                  <textarea 
                    name="request"
                    value={formData.request}
                    onChange={handleChange}
                    placeholder="Anniversary, preferring a window seat, or any allergies?"
                    rows={3}
                    className="w-full bg-[#3B2A26]/50 border border-[#C89B6D]/20 rounded-xl px-5 py-4 text-[#F5E6D3] placeholder-[#F5E6D3]/30 focus:outline-none focus:border-[#C89B6D] focus:ring-1 focus:ring-[#C89B6D] transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-[#C89B6D] hover:bg-[#F5E6D3] text-[#3B2A26] py-5 rounded-xl uppercase tracking-widest text-sm font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(200,155,109,0.2)] hover:shadow-[0_0_30px_rgba(200,155,109,0.4)] group"
                  >
                     <CheckCircle2 className="w-5 h-5" />
                    Reserve Table
                  </button>
                  <p className="text-center text-[#F5E6D3]/50 text-xs mt-4">
                    Your reservation details will be sent directly via WhatsApp for quick confirmation.
                  </p>
                </div>

              </form>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
