import { motion } from 'framer-motion';

/**
 * PITCHREADY - Admin Dashboard
 * Design Direction: Industrial / Utilitarian (High Contrast Dark Mode)
 * Tone: Urban, Athletic, Energetic
 */

// --- Types ---
interface Metric {
    label: string;
    value: string | number;
    trend: string;
    icon: string;
}

interface Transaction {
    id: string;
    user: string;
    pitch: string;
    time: string;
    amount: number;
    status: 'Completed' | 'Pending';
    avatar?: string;
}

// --- Mock Data ---
const METRICS: Metric[] = [
    { label: 'Total Bookings Today', value: 48, trend: '+12% from yesterday', icon: 'event_available' },
    { label: 'Total Revenue Today', value: '$2,450', trend: '+8.5% from yesterday', icon: 'payments' },
    { label: 'Court Occupancy Rate', value: '86%', trend: '', icon: 'stadium' },
];

const TRANSACTIONS: Transaction[] = [
    { id: '1', user: 'Alex Morgan', pitch: 'Pitch A', time: '10:30 AM', amount: 120.00, status: 'Completed', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCntg3vWBLVJVwPTMl9iPqs8fUEAcqvS5eKqG1LuRxaHVMt5amdjKIlTIfy-G71rBap3KQa5PrdH_va2-szmtuHqD5aC87antSxZROftihPUNfzFq8BXL-0hzpSC0G8n4xJN8wHvAjOuvDR9yehbFalfhLxdzvUkPt-EumtA0iu3DOIuv4NzvoGyvXcNpYXBjaQTqdmu1rEwQLqq5LnMaPVjmOoesKZ1jM05gitIN6wGYCwkCh8yZkvG22pAJSw7x08cdKdGfr2z8AA' },
    { id: '2', user: 'FC Rovers', pitch: 'Pitch C', time: '09:00 AM', amount: 250.00, status: 'Completed' },
    { id: '3', user: 'Marcus Chen', pitch: 'Pitch B', time: '11:15 AM', amount: 90.00, status: 'Pending', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk9iqG7dStUO5gJwDmkaNuBz4bgCu_4UC_40W14N5u2cJ8Puibs_biqeQdhdMvWyFFCXxzz4Q08lxQ1gYvYxX0J2keUnb0HFvBdBYBvbVa7USnwVX_rfM_8PvzJyyUJOr_3DfaudWjlxUjbqkPieah-uQlLQH50sKkKnY_gGt3K6Bcyajn2OFoITEHrmBpulxXhcfl-_yOUTz9HMRAlB0H1RXbffxt2cgBQluRwFDk6LPGA2DneCpIcaYsWZERvcjV2Ed3zoRuijtF' },
    { id: '4', user: 'Downtown Kings', pitch: 'Tournament', time: 'Yesterday', amount: 450.00, status: 'Completed' },
];

const CHART_DATA = [
    { day: 'Mon', value: 40 },
    { day: 'Tue', value: 55 },
    { day: 'Wed', value: 30 },
    { day: 'Thu', value: 80, active: true },
    { day: 'Fri', value: 60 },
    { day: 'Sat', value: 75 },
    { day: 'Sun', value: 45 },
];

// --- Components ---

const MetricCard = ({ metric, index }: { metric: Metric; index: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-[#1d2022] rounded-xl p-6 border border-[#3b4b35]/30 relative overflow-hidden group"
    >
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#25e500]/5 rounded-full blur-2xl group-hover:bg-[#25e500]/10 transition-colors" />
        <div className="flex justify-between items-start mb-8 relative z-10">
            <span className="font-['Inter'] font-bold text-[10px] text-[#baccaf] uppercase tracking-[0.15em]">{metric.label}</span>
            <span className="material-symbols-outlined text-[#25e500] bg-[#25e500]/10 p-2 rounded-lg">{metric.icon}</span>
        </div>
        <div className="relative z-10">
            <span className="font-['Lexend'] text-4xl font-extrabold text-[#e0e3e5] block">{metric.value}</span>
            {metric.label === 'Court Occupancy Rate' ? (
                <div className="w-full bg-[#101415] rounded-full h-2 mt-4 overflow-hidden border border-[#3b4b35]/20">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: metric.value }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="bg-[#25e500] h-full rounded-full shadow-[0_0_10px_rgba(37,229,0,0.5)]"
                    />
                </div>
            ) : (
                <div className="flex items-center gap-1 mt-2 text-[#25e500] font-['Inter'] text-xs font-bold">
                    <span className="material-symbols-outlined text-sm">trending_up</span>
                    <span>{metric.trend}</span>
                </div>
            )}
        </div>
    </motion.div>
);

const TransactionItem = ({ tx }: { tx: Transaction }) => (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#272a2c] transition-colors group cursor-pointer border border-transparent hover:border-[#3b4b35]/30">
        <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full bg-[#363a3b] flex items-center justify-center border border-[#3b4b35]/30 overflow-hidden shrink-0">
                {tx.avatar ? (
                    <img src={tx.avatar} alt={tx.user} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                ) : (
                    <span className="material-symbols-outlined text-[#baccaf]">{tx.user.includes('FC') ? 'group' : 'sports_soccer'}</span>
                )}
            </div>
            <div>
                <div className="font-['Inter'] text-sm font-bold text-[#e0e3e5]">{tx.user}</div>
                <div className="font-['Inter'] text-[11px] font-medium text-[#baccaf] uppercase tracking-wide">{tx.pitch} • {tx.time}</div>
            </div>
        </div>
        <div className="text-right">
            <div className="font-['Lexend'] text-sm font-bold text-[#e0e3e5]">${tx.amount.toFixed(2)}</div>
            <div className={`font-['Inter'] text-[9px] font-black uppercase tracking-widest mt-1.5 flex items-center justify-end gap-1.5 ${tx.status === 'Completed' ? 'text-[#25e500]' : 'text-[#bec6e0]'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${tx.status === 'Completed' ? 'bg-[#25e500] animate-pulse' : 'bg-[#bec6e0]'}`} />
                {tx.status}
            </div>
        </div>
    </div>
);

export default function AdminDashboard() {
    return (
        <div className="bg-[#101415] text-[#e0e3e5] min-h-screen selection:bg-[#25e500] selection:text-[#012200]">


            {/* Top App Bar */}
            <header className="bg-slate-950/80 backdrop-blur-xl fixed top-0 w-full h-16 z-50 border-b border-slate-800/50 flex items-center justify-between px-6 shadow-2xl">
                <div className="w-16" />
                <h1 className="font-['Lexend'] text-2xl font-black italic tracking-widest text-[#25e500]">PITCHREADY</h1>
                <div className="flex items-center gap-5 text-[#25e500]">
                    <button className="hover:text-[#edffe0] transition-colors"><span className="material-symbols-outlined">notifications</span></button>
                    <button className="hover:text-[#edffe0] transition-colors"><span className="material-symbols-outlined">account_circle</span></button>
                </div>
            </header>

            <main className="pt-24 pb-32 px-5 max-w-7xl mx-auto space-y-10">

                {/* Page Header */}
                <div className="flex flex-col gap-6 md:flex-row md:justify-between md:items-end">
                    <div className="space-y-1">
                        <h2 className="font-['Lexend'] text-3xl font-extrabold text-[#e0e3e5] tracking-tight">Admin Dashboard</h2>
                        <p className="font-['Inter'] text-sm font-medium text-[#baccaf]">Overview of today's pitch operations</p>
                    </div>
                    <button className="bg-[#25e500] text-[#012200] font-['Lexend'] text-[11px] font-black uppercase tracking-widest px-8 py-3.5 rounded-xl flex items-center gap-2 shadow-[0_0_20px_rgba(37,229,0,0.25)] hover:scale-105 active:scale-95 transition-all">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                        Export Report
                    </button>
                </div>

                {/* Metrics Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {METRICS.map((m, i) => <MetricCard key={m.label} metric={m} index={i} />)}
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

                    {/* Revenue Trend Chart Area */}
                    <section className="lg:col-span-2 bg-[#1d2022] rounded-2xl p-8 border border-[#3b4b35]/30">
                        <div className="flex justify-between items-center mb-10">
                            <h3 className="font-['Lexend'] text-xl font-bold text-[#e0e3e5]">Revenue Trends</h3>
                            <select className="bg-[#272a2c] border border-[#3b4b35]/50 text-[#e0e3e5] font-['Inter'] text-[10px] font-black uppercase tracking-widest rounded-lg px-4 py-2 outline-none focus:border-[#25e500] transition-colors">
                                <option>This Week</option>
                                <option>Last Week</option>
                                <option>This Month</option>
                            </select>
                        </div>

                        <div className="h-64 flex items-end justify-between gap-3 relative">
                            {/* Chart Grid Lines */}
                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="border-b border-[#3b4b35]/10 w-full h-0" />
                                ))}
                            </div>

                            {CHART_DATA.map((d, i) => (
                                <div key={d.day} className="flex-1 flex flex-col items-center gap-3 z-10">
                                    <div className="w-full relative group">
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: `${d.value}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
                                            className={`w-full rounded-t-sm transition-all duration-300 ${d.active ? 'bg-[#25e500] shadow-[0_0_20px_rgba(37,229,0,0.3)]' : 'bg-[#272a2c] group-hover:bg-[#3b4b35]'}`}
                                        />
                                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#323537] px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                            ${(d.value * 30).toLocaleString()}
                                        </div>
                                    </div>
                                    <span className={`font-['Inter'] text-[10px] font-black uppercase tracking-widest ${d.active ? 'text-[#25e500]' : 'text-[#baccaf]'}`}>
                                        {d.day}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Recent Transactions List */}
                    <section className="lg:col-span-1 bg-[#1d2022] rounded-2xl border border-[#3b4b35]/30 flex flex-col h-full overflow-hidden">
                        <div className="p-6 border-b border-[#3b4b35]/20 bg-[#1d2022]/50">
                            <h3 className="font-['Lexend'] text-xl font-bold text-[#e0e3e5]">Recent Activity</h3>
                        </div>
                        <div className="p-4 space-y-2 max-h-[440px] overflow-y-auto custom-scrollbar">
                            {TRANSACTIONS.map(tx => <TransactionItem key={tx.id} tx={tx} />)}
                        </div>
                        <button className="w-full mt-auto py-5 border-t border-[#3b4b35]/20 text-[#e0e3e5] hover:text-[#25e500] font-['Lexend'] text-[10px] font-black uppercase tracking-[0.2em] transition-all bg-[#1d2022]/50 hover:bg-[#272a2c]">
                            View All Transactions
                        </button>
                    </section>

                </div>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 px-6 pb-8 pt-3 bg-[#101415]/95 backdrop-blur-3xl border-t border-white/5 rounded-t-[40px] shadow-[0_-20px_40px_rgba(0,0,0,0.7)]">
                <div className="flex justify-between items-center max-w-md mx-auto">
                    <button className="flex flex-col items-center gap-1 text-[#baccaf] w-16 group">
                        <span className="material-symbols-outlined">search</span>
                        <span className="font-['Lexend'] text-[9px] font-black uppercase tracking-tighter">Explore</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[#baccaf] w-16 group">
                        <span className="material-symbols-outlined">event_note</span>
                        <span className="font-['Lexend'] text-[9px] font-black uppercase tracking-tighter">Bookings</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[#25e500] w-20 relative">
                        <div className="absolute -top-1 w-8 h-1 bg-[#25e500] rounded-full shadow-[0_0_15px_rgba(37,229,0,0.6)]" />
                        <span className="material-symbols-outlined !fill-1">dashboard</span>
                        <span className="font-['Lexend'] text-[9px] font-black uppercase tracking-tighter">Admin</span>
                    </button>
                    <button className="flex flex-col items-center gap-1 text-[#baccaf] w-16 group">
                        <span className="material-symbols-outlined">person</span>
                        <span className="font-['Lexend'] text-[9px] font-black uppercase tracking-tighter">Profile</span>
                    </button>
                </div>
            </nav>


        </div>
    );
}