import React from 'react';

import { motion } from 'framer-motion';

/**
 * FUTSALGO - Booking Platform Interface
 * Style Direction: Industrial / Utilitarian (High Contrast Dark Mode)
 * Tech Stack: Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion
 */

const NAV_LINKS = [
  { name: 'Find Pitches', active: true },
  { name: 'Leagues', active: false },
  { name: 'Teams', active: false },
  { name: 'My Bookings', active: false },
];

const FEATURES = [
  {
    icon: 'bolt',
    title: 'Real-time Availability',
    desc: 'Live synced calendars mean you only see slots that are actually open. No double bookings.',
  },
  {
    icon: 'stadium',
    title: 'Premium Pitches',
    desc: 'Curated selection of top-tier facilities featuring professional-grade turf and lighting.',
  },
  {
    icon: 'check_circle',
    title: 'Instant Confirmation',
    desc: 'Secure your pitch instantly with secure payments. Your spot is locked in seconds.',
  },
];

const PITCHES = [
  {
    id: 1,
    name: 'Downtown Arena',
    price: 45,
    location: 'City Center, District 1',
    status: '2 Slots Left',
    available: true,
    img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Eastside Complex',
    price: 35,
    location: 'Eastside, District 4',
    status: 'Available',
    available: true,
    img: 'https://images.unsplash.com/photo-1526232761682-d26e47ac1740?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Pro Turf Center',
    price: 55,
    location: 'Westend, District 2',
    status: 'Booked out',
    available: false,
    img: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?q=80&w=1000&auto=format&fit=crop',
  },
];

const FutsalBookingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#101415] text-[#e0e3e5] selection:bg-[#2aff00] selection:text-[#043900] font-['Inter']">


      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full bg-[#0b0f10]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-12">
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-['Lexend'] font-black italic tracking-tighter text-[#2AFF00]"
              href="#"
            >
              FUTSALGO
            </motion.a>
            <nav className="hidden md:flex gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href="#"
                  className={`font-['Lexend'] font-bold text-xs uppercase tracking-widest transition-all duration-200 border-b-2 pb-1 ${link.active
                      ? 'text-[#2AFF00] border-[#2AFF00]'
                      : 'text-slate-400 border-transparent hover:text-white'
                    }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-[#2AFF00] transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="hidden md:block bg-[#2aff00] text-[#043900] font-['Lexend'] font-extrabold text-[10px] px-6 py-2.5 rounded-sm uppercase tracking-[0.2em] hover:bg-[#78ff5c] transition-all active:scale-95 shadow-[0_0_20px_rgba(42,255,0,0.2)]">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2000&auto=format&fit=crop"
              className="w-full h-full object-cover opacity-30 grayscale-[0.5]"
              alt="Futsal court"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101415] via-transparent to-[#101415]/50"></div>
            {/* Scanline Effect */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] bg-[length:100%_2px,3px_100%]"></div>
          </div>

          <div className="relative z-10 text-center px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-[#1d2022] border border-[#3b4b35] rounded-full px-4 py-1 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#2aff00] animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#bec6e0]">52 Pitches Live Now</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="font-['Lexend'] text-5xl md:text-8xl font-extrabold tracking-tighter leading-[0.9] mb-6"
            >
              DOMINATE THE <br />
              <span className="text-[#2aff00] italic underline decoration-4 underline-offset-8">PITCH.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="max-w-xl mx-auto text-[#bec6e0] text-lg mb-10"
            >
              The fastest way to secure premium futsal courts. Real-time availability, instant confirmation, and zero hassle.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center gap-4"
            >
              <button className="bg-[#2aff00] text-[#043900] font-['Lexend'] font-extrabold px-10 py-5 rounded-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#78ff5c] transition-all group">
                Book Now
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <button className="border-2 border-white/20 text-white font-['Lexend'] font-extrabold px-10 py-5 rounded-sm uppercase tracking-widest hover:bg-white/5 transition-all">
                Explore Venues
              </button>
            </motion.div>
          </div>
        </section>

        {/* Bento Grid Features */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map((feature, idx) => (
              <motion.div
                whileHover={{ y: -5 }}
                key={idx}
                className="bg-[#1d2022] p-10 border border-white/5 hover:border-[#2aff00]/30 transition-colors"
              >
                <div className="w-14 h-14 bg-[#2aff00]/10 flex items-center justify-center text-[#2aff00] mb-8">
                  <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
                </div>
                <h3 className="font-['Lexend'] text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pitch Listing */}
        <section className="py-32 bg-[#0b0f10]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-16">
              <div>
                <h2 className="font-['Lexend'] text-4xl font-extrabold mb-2 uppercase tracking-tight">Top Tier Venues</h2>
                <div className="h-1 w-20 bg-[#2aff00]"></div>
              </div>
              <button className="text-[#2aff00] font-bold uppercase text-xs tracking-widest flex items-center gap-2 hover:opacity-80">
                View All <span className="material-symbols-outlined text-sm">north_east</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {PITCHES.map((pitch) => (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  key={pitch.id}
                  className={`group ${!pitch.available ? 'opacity-60 grayscale' : ''}`}
                >
                  <div className="relative aspect-video overflow-hidden mb-6">
                    <img
                      src={pitch.img}
                      alt={pitch.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/10">
                      <span className="text-[10px] font-bold text-[#2aff00] uppercase tracking-tighter flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${pitch.available ? 'bg-[#2aff00] animate-pulse' : 'bg-red-500'}`}></span>
                        {pitch.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-['Lexend'] text-xl font-bold">{pitch.name}</h3>
                    <span className="text-[#2aff00] font-bold">${pitch.price}<span className="text-xs text-slate-500 font-normal">/hr</span></span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-sm mb-6">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    {pitch.location}
                  </div>
                  <button
                    disabled={!pitch.available}
                    className={`w-full py-4 font-['Lexend'] font-bold text-xs uppercase tracking-widest border transition-all ${pitch.available
                        ? 'border-[#2aff00] text-[#2aff00] hover:bg-[#2aff00] hover:text-[#043900]'
                        : 'border-white/10 text-slate-600 cursor-not-allowed'
                      }`}
                  >
                    {pitch.available ? 'Select Time Slot' : 'Fully Booked'}
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-[6px] border-[#2aff00] bg-black py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black italic tracking-tighter mb-4">FUTSALGO</h2>
            <p className="text-slate-500 text-sm font-['Lexend']">© 2024. Engineered for the competitive edge.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-10">
            {['Privacy', 'Terms', 'Support', 'Partner'].map((item) => (
              <a key={item} href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-[#2aff00] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FutsalBookingPage;