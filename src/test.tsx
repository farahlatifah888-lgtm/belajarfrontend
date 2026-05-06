import React, { useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

/**
 * PITCHREADY - Booking Flow
 * Design Direction: Industrial / Utilitarian (High Contrast Dark Mode)
 * Tone: Urban, Athletic, Energetic
 */

// --- Types ---
interface TimeSlot {
    time: string;
    isAvailable: boolean;
    isOffPeak?: boolean;
}

interface DateOption {
    day: string;
    date: number;
    isAvailable: boolean;
}

// --- Mock Data ---
const DATE_OPTIONS: DateOption[] = [
    { day: 'Mon', date: 12, isAvailable: false },
    { day: 'Tue', date: 13, isAvailable: true },
    { day: 'Wed', date: 14, isAvailable: true },
    { day: 'Thu', date: 15, isAvailable: true },
    { day: 'Fri', date: 16, isAvailable: true },
];

const TIME_SLOTS: TimeSlot[] = [
    { time: '08:00', isAvailable: false },
    { time: '09:00', isAvailable: true },
    { time: '10:00', isAvailable: true },
    { time: '11:00', isAvailable: true },
    { time: '12:00', isAvailable: true },
    { time: '13:00', isAvailable: true },
    { time: '14:00', isAvailable: false },
    { time: '15:00', isAvailable: false },
    { time: '16:00', isAvailable: true },
    { time: '17:00', isAvailable: true },
    { time: '18:00', isAvailable: true },
    { time: '19:00', isAvailable: true, isOffPeak: true },
];

// --- Components ---

const ProgressStepper = () => (
    <div className="flex items-center w-full space-x-2 my-8">
        <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            className="h-1 flex-1 bg-[#25e500] rounded-full shadow-[0_0_8px_rgba(42,255,0,0.5)] origin-left"
        />
        <div className="h-1 flex-1 bg-[#323537] rounded-full" />
        <div className="h-1 flex-1 bg-[#323537] rounded-full" />
    </div>
);

export default function BookingPage() {
    const [selectedDate, setSelectedDate] = useState<number>(13);
    const [selectedSlots, setSelectedSlots] = useState<string[]>(['16:00', '17:00']);

    const toggleSlot = (time: string) => {
        setSelectedSlots(prev =>
            prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
        );
    };

    const totalPrice = selectedSlots.length * 60;

    return (
        <div className="bg-[#101415] text-[#e0e3e5] min-h-screen font-['Inter'] selection:bg-[#25e500] selection:text-[#012200] pb-40">

            {/* Custom Header for Booking Flow */}
            <header className="fixed top-0 w-full z-50 bg-[#101415]/80 backdrop-blur-xl border-b border-[#272a2c] h-16 flex items-center px-6">
                <button className="flex items-center text-[#e0e3e5] hover:text-[#25e500] transition-colors group">
                    <span className="material-symbols-outlined mr-2 transition-transform group-hover:-translate-x-1">arrow_back</span>
                    <span className="font-['Inter'] font-bold text-sm tracking-wide">Back</span>
                </button>
                <div className="mx-auto font-['Lexend'] text-xl font-black italic tracking-tighter text-[#25e500]">
                    PITCHREADY
                </div>
                <div className="w-16" /> {/* Spacer */}
            </header>

            <main className="pt-24 px-5 max-w-3xl mx-auto space-y-10">

                {/* Field Details Summary Card */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#1d2022] rounded-2xl overflow-hidden border border-[#3b4b35]/30 shadow-2xl"
                >
                    <div className="relative h-56 w-full bg-[#272a2c]">
                        <img
                            alt="Futsal Pitch"
                            className="w-full h-full object-cover mix-blend-luminosity opacity-60 grayscale-[0.5]"
                            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=1000&auto=format&fit=crop"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101415] via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h1 className="font-['Lexend'] text-3xl font-extrabold text-[#e0e3e5] tracking-tight">Arena 1 - Downtown</h1>
                            <div className="flex items-center text-[#25e500] mt-1">
                                <span className="material-symbols-outlined text-base mr-1.5">location_on</span>
                                <span className="font-['Inter'] text-sm font-semibold text-[#baccaf]">Metro City Futsal Complex</span>
                            </div>
                        </div>
                        <div className="absolute top-6 right-6 bg-[#25e500] text-[#012200] px-4 py-1.5 rounded-full font-['Inter'] font-black text-[10px] uppercase tracking-widest flex items-center shadow-[0_0_20px_rgba(37,229,0,0.3)]">
                            <span className="w-2 h-2 rounded-full bg-[#012200] mr-2 animate-pulse" />
                            Live Booking
                        </div>
                    </div>
                </motion.section>

                <ProgressStepper />

                {/* Date Picker Section */}
                <section className="space-y-6">
                    <h2 className="font-['Lexend'] text-2xl font-extrabold text-[#e0e3e5] flex items-center tracking-tight">
                        <span className="material-symbols-outlined mr-3 text-[#25e500] !text-3xl">calendar_month</span>
                        Select Date
                    </h2>
                    <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                        {DATE_OPTIONS.map((opt) => (
                            <button
                                key={opt.date}
                                disabled={!opt.isAvailable}
                                onClick={() => setSelectedDate(opt.date)}
                                className={`flex-shrink-0 w-24 py-5 rounded-xl flex flex-col items-center justify-center transition-all border ${!opt.isAvailable
                                        ? 'bg-[#1d2022] border-[#3b4b35]/20 opacity-30 cursor-not-allowed'
                                        : selectedDate === opt.date
                                            ? 'bg-[#25e500]/10 border-[#25e500] shadow-[0_0_15px_rgba(42,255,0,0.1)] relative'
                                            : 'bg-[#1d2022] border-[#3b4b35] hover:border-[#25e500]/50'
                                    }`}
                            >
                                {selectedDate === opt.date && (
                                    <motion.div layoutId="dateUnderline" className="absolute top-0 w-full h-1 bg-[#25e500]" />
                                )}
                                <span className={`font-['Inter'] text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${selectedDate === opt.date ? 'text-[#25e500]' : 'text-[#baccaf]'}`}>
                                    {opt.day}
                                </span>
                                <span className={`font-['Lexend'] text-2xl font-black ${selectedDate === opt.date ? 'text-[#25e500]' : 'text-[#e0e3e5]'}`}>
                                    {opt.date}
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Time Grid Section */}
                <section className="space-y-6">
                    <div className="flex justify-between items-end">
                        <h2 className="font-['Lexend'] text-2xl font-extrabold text-[#e0e3e5] flex items-center tracking-tight">
                            <span className="material-symbols-outlined mr-3 text-[#25e500] !text-3xl">schedule</span>
                            Time Slots
                        </h2>
                        <div className="flex space-x-4 font-['Inter'] text-[10px] font-bold uppercase tracking-widest text-[#baccaf]">
                            <div className="flex items-center"><span className="w-2.5 h-2.5 rounded-sm bg-[#1d2022] border border-[#3b4b35] mr-2" /> Available</div>
                            <div className="flex items-center"><span className="w-2.5 h-2.5 rounded-sm bg-[#323537] opacity-40 mr-2" /> Booked</div>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {TIME_SLOTS.map((slot) => (
                            <button
                                key={slot.time}
                                disabled={!slot.isAvailable}
                                onClick={() => toggleSlot(slot.time)}
                                className={`py-4 rounded-xl font-['Inter'] text-xs font-black tracking-widest flex items-center justify-center transition-all border ${!slot.isAvailable
                                        ? 'bg-[#191c1e] border-transparent text-[#baccaf] opacity-20 cursor-not-allowed'
                                        : selectedSlots.includes(slot.time)
                                            ? 'bg-[#25e500] text-[#012200] border-[#25e500] shadow-[0_0_20px_rgba(37,229,0,0.3)]'
                                            : 'bg-[#1d2022] border-[#3b4b35] text-[#e0e3e5] hover:border-[#25e500]/50'
                                    }`}
                            >
                                {selectedSlots.includes(slot.time) && (
                                    <span className="material-symbols-outlined text-[14px] mr-1.5 font-bold">check</span>
                                )}
                                {slot.time}
                                {slot.isOffPeak && !selectedSlots.includes(slot.time) && (
                                    <span className="material-symbols-outlined text-[14px] text-[#25e500] ml-1.5 font-bold">bolt</span>
                                )}
                            </button>
                        ))}
                    </div>

                    <p className="font-['Inter'] text-xs text-[#baccaf] mt-4 flex items-center italic">
                        <span className="material-symbols-outlined text-base mr-2 text-[#25e500]">info</span>
                        Slots marked with lightning are off-peak discounted hours.
                    </p>
                </section>
            </main>

            {/* Fixed Bottom Action Bar */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-0 left-0 w-full z-50 bg-[#1d2022]/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 pb-10 shadow-[0_-20px_40px_rgba(0,0,0,0.5)]"
            >
                <div className="max-w-3xl mx-auto flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="font-['Inter'] text-[10px] font-black uppercase tracking-[0.2em] text-[#baccaf]">Total for {selectedSlots.length} hours</span>
                        <span className="font-['Lexend'] text-3xl font-black text-[#25e500] mt-1">${totalPrice.toFixed(2)}</span>
                    </div>
                    <button
                        disabled={selectedSlots.length === 0}
                        className={`font-['Lexend'] text-sm font-black uppercase tracking-[0.15em] px-10 py-5 rounded-2xl flex items-center justify-center min-w-[200px] transition-all ${selectedSlots.length === 0
                                ? 'bg-[#323537] text-[#baccaf] cursor-not-allowed opacity-50'
                                : 'bg-[#25e500] text-[#012200] shadow-[0_0_30px_rgba(37,229,0,0.2)] hover:scale-[1.03] active:scale-[0.97]'
                            }`}
                    >
                        Proceed
                        <span className="material-symbols-outlined ml-3 font-black">arrow_forward</span>
                    </button>
                </div>
            </motion.div>


        </div>
    );
}