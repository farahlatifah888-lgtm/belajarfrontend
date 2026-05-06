import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
interface Transaction {
    id: string;
    user: string;
    field: string;
    dateTime: string;
    proofFileName: string;
    proofType: 'receipt' | 'image' | 'pdf';
}

// --- Mock Data ---
const PENDING_TRANSACTIONS: Transaction[] = [
    {
        id: '#BK-7892',
        user: 'Alex Mercer',
        field: 'Downtown Arena - Pitch A',
        dateTime: 'Oct 24, 18:00 - 19:00',
        proofFileName: 'transfer_receipt_oct24.jpg',
        proofType: 'receipt',
    },
    {
        id: '#BK-7893',
        user: 'Jordan Lee',
        field: 'Westside Cage - Pitch C',
        dateTime: 'Oct 24, 20:00 - 21:30',
        proofFileName: 'screenshot_payment_01.png',
        proofType: 'image',
    },
    {
        id: '#BK-7895',
        user: 'Samir Patel',
        field: 'North Park Futsal',
        dateTime: 'Oct 25, 09:00 - 11:00',
        proofFileName: 'bank_receipt_pdf.pdf',
        proofType: 'pdf',
    },
];

// --- Components ---

const Header = () => (
    <header className="fixed top-0 w-full flex justify-between items-center px-5 h-16 bg-slate-950/80 backdrop-blur-xl text-lime-400 z-50 border-b border-slate-800/50 shadow-lg shadow-black/20">
        <div className="flex items-center gap-4">
            <button className="hover:text-lime-300 transition-colors active:scale-95 md:hidden">
                <span className="material-symbols-outlined">menu</span>
            </button>
            <span className="text-2xl font-black italic tracking-widest font-mono">PITCHREADY</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
            {['Explore', 'Bookings', 'Admin', 'Profile'].map((item) => (
                <a
                    key={item}
                    href="#"
                    className={`font-bold transition-colors active:scale-95 ${item === 'Admin' ? 'text-lime-400' : 'text-slate-400 hover:text-lime-300'
                        }`}
                >
                    {item}
                </a>
            ))}
        </nav>
        <div className="flex items-center gap-4">
            <button className="hover:text-lime-300 transition-colors active:scale-95">
                <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="hover:text-lime-300 transition-colors active:scale-95">
                <span className="material-symbols-outlined">account_circle</span>
            </button>
        </div>
    </header>
);

const TransactionCard = ({ transaction }: { transaction: Transaction }) => {
    const iconMap = {
        receipt: 'receipt_long',
        image: 'image',
        pdf: 'picture_as_pdf',
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -4 }}
            className="bg-slate-900 rounded-xl p-6 border border-slate-800 shadow-xl flex flex-col relative overflow-hidden group"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-lime-400 opacity-20 group-hover:opacity-100 transition-opacity" />

            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 border border-slate-700">
                        <span className="material-symbols-outlined">person</span>
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-100">{transaction.user}</p>
                        <p className="text-xs text-slate-500">ID: {transaction.id}</p>
                    </div>
                </div>
                <span className="bg-slate-950 text-slate-400 border border-slate-800 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    Pending
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Field</p>
                    <p className="text-xs text-slate-200 truncate font-medium">{transaction.field}</p>
                </div>
                <div className="bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Date & Time</p>
                    <p className="text-xs text-slate-200 truncate font-medium">{transaction.dateTime}</p>
                </div>
            </div>

            <div className="bg-slate-800/30 p-3 rounded-lg mb-6 flex items-center justify-between border border-slate-800/50 group/proof">
                <div className="flex items-center gap-2 overflow-hidden">
                    <span className="material-symbols-outlined text-lime-400 text-sm">{iconMap[transaction.proofType]}</span>
                    <span className="text-xs text-slate-400 truncate">{transaction.proofFileName}</span>
                </div>
                <button className="text-lime-400 text-[11px] font-bold hover:text-lime-300 transition-colors underline decoration-lime-400/30 underline-offset-4 shrink-0">
                    View Proof
                </button>
            </div>

            <div className="mt-auto flex gap-3 pt-4 border-t border-slate-800/50">
                <button className="flex-1 bg-slate-800/50 text-slate-300 font-bold text-xs h-11 rounded-lg border border-slate-700 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">close</span>
                    Reject
                </button>
                <button className="flex-1 bg-lime-400 text-slate-950 font-bold text-xs h-11 rounded-lg hover:bg-lime-300 transition-all shadow-[0_0_20px_rgba(163,230,53,0.1)] flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm">check</span>
                    Approve
                </button>
            </div>
        </motion.div>
    );
};

const MobileNav = () => (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-slate-950/90 backdrop-blur-2xl border-t border-slate-800 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] rounded-t-3xl">
        {[
            { icon: 'search', label: 'Explore', active: false },
            { icon: 'event_note', label: 'Bookings', active: false },
            { icon: 'dashboard', label: 'Admin', active: true },
            { icon: 'person', label: 'Profile', active: false },
        ].map((item) => (
            <a
                key={item.label}
                href="#"
                className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition-all ${item.active ? 'text-lime-400 bg-lime-400/10' : 'text-slate-500'
                    }`}
            >
                <span
                    className="material-symbols-outlined mb-1"
                    style={{ fontVariationSettings: `'FILL' ${item.active ? 1 : 0}` }}
                >
                    {item.icon}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
            </a>
        ))}
    </nav>
);

// --- Main Page ---

export default function AdminVerification() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-lime-400 selection:text-slate-950">
            <Header />

            <main className="max-w-7xl mx-auto px-6 pt-24 pb-32">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <h1 className="text-4xl font-black italic tracking-tighter text-white mb-2">
                            Transaction <span className="text-lime-400">Verification</span>
                        </h1>
                        <p className="text-slate-400 max-w-md">
                            Review and process pending payment proofs for recent pitch bookings.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <span className="bg-slate-900 px-4 py-2 rounded-lg text-xs font-bold text-slate-200 flex items-center gap-2 border border-slate-800">
                            <span className="material-symbols-outlined text-sm text-lime-400">pending_actions</span>
                            12 Pending
                        </span>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {PENDING_TRANSACTIONS.map((tx) => (
                            <TransactionCard key={tx.id} transaction={tx} />
                        ))}
                    </AnimatePresence>
                </div>
            </main>

            <MobileNav />
        </div>
    );
}