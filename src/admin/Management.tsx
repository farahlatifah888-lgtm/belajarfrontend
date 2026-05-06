import React from 'react';
import { motion } from 'framer-motion';

/**
 * PITCHREADY - Admin Field Management
 * Built with Next.js (App Router compatible), TypeScript, Tailwind CSS, and Framer Motion.
 * * Design Direction: Industrial/Utilitarian with High-Octane Accents.
 * Features: Staggered entry animations, hover scales, and glassmorphism.
 */

// --- Components ---

const TopAppBar = () => {
    return (
        <header className="fixed top-0 w-full flex justify-between items-center px-5 h-16 bg-slate-950/80 backdrop-blur-xl z-50 border-b border-slate-800/50 shadow-lg shadow-black/20">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-black italic text-lime-400 tracking-widest font-lexend active:scale-95 transition-transform hover:text-lime-300 cursor-pointer"
            >
                PITCHREADY
            </motion.div>
            <div className="flex gap-4 items-center">
                <button className="text-lime-400 hover:text-lime-300 transition-colors active:scale-95">
                    <span className="material-symbols-outlined">notifications</span>
                </button>
                <button className="text-lime-400 hover:text-lime-300 transition-colors active:scale-95">
                    <span className="material-symbols-outlined">account_circle</span>
                </button>
            </div>
        </header>
    );
};

interface FieldCardProps {
    title: string;
    status: 'Available' | 'Under Maintenance';
    type: string;
    price: string;
    image: string;
    index: number;
}

const FieldCard = ({ title, status, type, price, image, index }: FieldCardProps) => {
    const isAvailable = status === 'Available';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-zinc-900 rounded-xl overflow-hidden shadow-lg border border-zinc-800 flex flex-col relative group"
        >
            <div className={`absolute top-4 right-4 z-10 px-3 py-1 rounded-full font-bold text-[12px] shadow-lg ${isAvailable
                ? 'bg-lime-400 text-black'
                : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                }`}>
                {status}
            </div>

            <div className="h-48 w-full bg-zinc-800 relative overflow-hidden">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    alt={title}
                    className={`w-full h-full object-cover ${!isAvailable ? 'grayscale opacity-60' : ''}`}
                    src={image}
                />
            </div>

            <div className="p-4 flex-grow flex flex-col gap-2">
                <h3 className="font-lexend text-xl font-bold text-white">{title}</h3>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                    <span className="material-symbols-outlined text-[16px]">grass</span>
                    <span>{type}</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                    <span className="material-symbols-outlined text-[16px]">payments</span>
                    <span className="text-lime-400 font-bold">{price} / hr</span>
                </div>
            </div>

            <div className="p-4 border-t border-zinc-800 flex justify-between gap-4 bg-zinc-900/50">
                <button className="flex-1 py-2 rounded border border-zinc-700 text-zinc-300 hover:bg-zinc-800 font-bold text-[12px] flex justify-center items-center gap-2 transition-colors">
                    <span className="material-symbols-outlined text-[16px]">edit</span>
                    EDIT
                </button>
                <button className="flex-1 py-2 rounded border border-red-900/50 text-red-400 hover:bg-red-900/10 font-bold text-[12px] flex justify-center items-center gap-2 transition-colors">
                    <span className="material-symbols-outlined text-[16px]">delete</span>
                    DELETE
                </button>
            </div>
        </motion.div>
    );
};

const BottomNavBar = () => {
    return (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-slate-950/90 backdrop-blur-2xl md:hidden rounded-t-3xl border-t border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.4)]">
            <button className="flex flex-col items-center justify-center text-slate-500 active:scale-90 transition-all p-2">
                <span className="material-symbols-outlined mb-1">search</span>
                <span className="font-lexend text-[10px] font-bold uppercase">Explore</span>
            </button>
            <button className="flex flex-col items-center justify-center text-slate-500 active:scale-90 transition-all p-2">
                <span className="material-symbols-outlined mb-1">event_note</span>
                <span className="font-lexend text-[10px] font-bold uppercase">Bookings</span>
            </button>
            <button className="flex flex-col items-center justify-center text-lime-400 bg-lime-400/10 rounded-xl py-1 px-3 active:scale-90 transition-all">
                <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
                <span className="font-lexend text-[10px] font-bold uppercase">Admin</span>
            </button>
            <button className="flex flex-col items-center justify-center text-slate-500 active:scale-90 transition-all p-2">
                <span className="material-symbols-outlined mb-1">person</span>
                <span className="font-lexend text-[10px] font-bold uppercase">Profile</span>
            </button>
        </nav>
    );
};

// --- Main Page Component ---

export default function AdminFieldManagement() {
    const fields = [
        {
            title: "Downtown Arena 1",
            status: "Available" as const,
            type: "Premium Turf",
            price: "$120",
            image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Rooftop Cage B",
            status: "Under Maintenance" as const,
            type: "Hardcourt",
            price: "$90",
            image: "https://images.unsplash.com/photo-1526232761682-d26e43ac148e?auto=format&fit=crop&q=80&w=800"
        },
        {
            title: "Pro Complex Center",
            status: "Available" as const,
            type: "4G Artificial",
            price: "$150",
            image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-lime-400 selection:text-black">

            <TopAppBar />

            <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto flex flex-col gap-12">
                {/* Header Section */}
                <section className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-black font-lexend tracking-tighter text-white">
                            MANAGE <span className="text-lime-400">FIELDS</span>
                        </h1>
                        <p className="text-zinc-400 mt-2 max-w-md">
                            Oversee your pitch inventory, update details, or add new facilities to the PitchReady network.
                        </p>
                    </motion.div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full md:w-auto h-14 px-8 bg-lime-400 text-black font-black font-lexend text-sm rounded-full flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(163,230,53,0.2)] hover:bg-lime-300 transition-all"
                    >
                        <span className="material-symbols-outlined font-bold">add</span>
                        ADD NEW FIELD
                    </motion.button>
                </section>

                {/* Bento Grid Layout */}
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {fields.map((field, idx) => (
                        <FieldCard key={idx} {...field} index={idx} />
                    ))}
                </section>
            </main>

            <BottomNavBar />

            {/* Background Texture Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[-1] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
    );
}

/**
 * Note: Ensure your tailwind.config.js includes the 'Lexend' and 'Inter' font families 
 * if you want them to map perfectly to the utility classes, or use the Google Fonts 
 * as imported in the Head component.
 */