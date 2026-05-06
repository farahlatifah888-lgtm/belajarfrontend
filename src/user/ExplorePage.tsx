import React, { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

/**
 * PITCHREADY - Futsal Booking Platform
 * Design Direction: Industrial / Utilitarian (High Contrast Dark Mode)
 * Path: /explore
 */

// --- Types ---
type SurfaceType = 'All' | 'Vinyl' | 'Interlock' | 'Synthetic';

interface Pitch {
    id: number;
    name: string;
    location: string;
    surface: SurfaceType;
    price: number;
    status: string;
    image: string;
    isAvailable: boolean;
}

// --- Mock Data ---
const PITCHES: Pitch[] = [
    {
        id: 1,
        name: 'The Bunker Arena',
        location: 'Downtown District',
        surface: 'Vinyl',
        price: 45,
        status: 'Available Now',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop',
        isAvailable: true,
    },
    {
        id: 2,
        name: 'Skyline Pitch 1',
        location: 'Westside Complex',
        surface: 'Synthetic',
        price: 55,
        status: 'Next slot: 8 PM',
        image: 'https://images.unsplash.com/photo-1526232761682-d26e47ac1740?q=80&w=1000&auto=format&fit=crop',
        isAvailable: false,
    },
    {
        id: 3,
        name: 'The Cage',
        location: 'Industrial Park',
        surface: 'Interlock',
        price: 40,
        status: 'Available Now',
        image: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?q=80&w=1000&auto=format&fit=crop',
        isAvailable: true,
    },
];

const SURFACES: SurfaceType[] = ['All', 'Vinyl', 'Interlock', 'Synthetic'];

// --- Components ---

const PitchCard = ({ pitch }: { pitch: Pitch }) => (
    <motion.article
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#1d2022] rounded-xl overflow-hidden flex flex-col shadow-2xl border border-[#3b4b35]/30 group"
    >
        <div className="relative h-48 w-full bg-[#272a2c] overflow-hidden">
            <img
                src={pitch.image}
                alt={pitch.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[0.2] group-hover:grayscale-0"
            />
            <div className={`absolute top-3 right-3 px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider shadow-lg ${pitch.isAvailable
                ? 'bg-[#25e500] text-[#012200] shadow-[#25e500]/20'
                : 'bg-[#323537] text-[#e0e3e5]'
                }`}>
                {pitch.status}
            </div>
        </div>

        <div className="p-5 flex flex-col gap-4 flex-1">
            <div>
                <h2 className="font-['Lexend'] text-xl font-extrabold text-[#e0e3e5] tracking-tight">{pitch.name}</h2>
                <p className="font-['Inter'] text-sm text-[#baccaf] flex items-center gap-1.5 mt-1">
                    <span className="material-symbols-outlined text-base text-[#25e500]">location_on</span>
                    {pitch.location}
                </p>
            </div>

            <div className="flex gap-2 mt-auto">
                <span className="bg-[#323537] text-[#baccaf] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest">{pitch.surface}</span>
                <span className="bg-[#323537] text-[#baccaf] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest">${pitch.price}/hr</span>
            </div>

            <button className="w-full h-12 bg-[#25e500] text-[#043900] font-['Inter'] font-bold text-xs uppercase tracking-[0.15em] rounded-lg shadow-[0_0_20px_rgba(37,229,0,0.1)] hover:bg-[#78ff5c] hover:shadow-[#25e500]/30 active:scale-[0.97] transition-all">
                Book Now
            </button>
        </div>
    </motion.article>
);

export default function ExplorePage() {
    const [activeFilter, setActiveFilter] = useState<SurfaceType>('All');

    const filteredPitches = PITCHES.filter(p =>
        activeFilter === 'All' || p.surface === activeFilter
    );

    return (
        <div className="bg-[#101415] text-[#e0e3e5] min-h-screen font-['Inter'] selection:bg-[#25e500] selection:text-[#012200]">


            {/* Header */}
            <header className="fixed top-0 w-full flex justify-between items-center px-6 h-16 bg-[#0b0f10]/80 backdrop-blur-xl z-50 border-b border-white/5">
                <div className="text-2xl font-['Lexend'] font-black italic text-[#25e500] tracking-tighter cursor-pointer hover:skew-x-[-10deg] transition-transform">
                    PITCHREADY
                </div>
                <div className="flex items-center gap-5">
                    <button className="text-[#25e500] hover:text-[#78ff5c] transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                    <button className="text-[#25e500] hover:text-[#78ff5c] transition-colors">
                        <span className="material-symbols-outlined">account_circle</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 mt-16 mb-28 px-5 pt-10 flex flex-col gap-10 max-w-6xl mx-auto w-full">

                {/* Hero & Search */}
                <section className="flex flex-col gap-4">
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="font-['Lexend'] text-4xl md:text-5xl font-black text-[#e0e3e5] tracking-tighter"
                    >
                        Find Your <span className="text-[#25e500]">Pitch.</span>
                    </motion.h1>

                    <div className="relative w-full max-w-2xl group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#85967c] group-focus-within:text-[#25e500] transition-colors">search</span>
                        <input
                            type="text"
                            placeholder="Search by location or venue name..."
                            className="w-full h-14 pl-12 pr-4 bg-[#1d2022] rounded-xl border border-[#3b4b35] focus:border-[#25e500] focus:ring-1 focus:ring-[#25e500] text-[#e0e3e5] placeholder-[#baccaf]/50 transition-all outline-none"
                        />
                    </div>

                    {/* Filter Chips */}
                    <div className="flex gap-3 mt-2 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
                        {SURFACES.map((surface) => (
                            <button
                                key={surface}
                                onClick={() => setActiveFilter(surface)}
                                className={`flex-shrink-0 h-10 px-6 rounded-full font-['Inter'] text-xs font-bold uppercase tracking-widest transition-all ${activeFilter === surface
                                    ? 'bg-[#25e500]/10 border border-[#25e500] text-[#25e500] shadow-[0_0_15px_rgba(37,229,0,0.2)]'
                                    : 'bg-[#1d2022] border border-[#3b4b35] text-[#baccaf] hover:border-[#25e500]/50'
                                    }`}
                            >
                                {surface === 'All' ? 'All Surfaces' : surface}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Pitches Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredPitches.map((pitch) => (
                            <PitchCard key={pitch.id} pitch={pitch} />
                        ))}
                    </AnimatePresence>
                </section>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-[#0b0f10]/95 backdrop-blur-2xl rounded-t-[2.5rem] border-t border-white/5 md:hidden">
                <button className="flex flex-col items-center justify-center text-[#25e500] bg-[#25e500]/10 rounded-2xl py-2 px-5 shadow-[0_0_20px_rgba(42,255,0,0.1)] transition-all">
                    <span className="material-symbols-outlined !fill-1">search</span>
                    <span className="font-['Lexend'] text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Explore</span>
                </button>
                <button className="flex flex-col items-center justify-center text-[#baccaf] opacity-50 py-2 px-5 hover:opacity-100 transition-all">
                    <span className="material-symbols-outlined">event_note</span>
                    <span className="font-['Lexend'] text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Bookings</span>
                </button>
                <button className="flex flex-col items-center justify-center text-[#baccaf] opacity-50 py-2 px-5 hover:opacity-100 transition-all">
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="font-['Lexend'] text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Admin</span>
                </button>
                <button className="flex flex-col items-center justify-center text-[#baccaf] opacity-50 py-2 px-5 hover:opacity-100 transition-all">
                    <span className="material-symbols-outlined">person</span>
                    <span className="font-['Lexend'] text-[9px] font-bold uppercase tracking-[0.2em] mt-1">Profile</span>
                </button>
            </nav>


        </div>
    );
}