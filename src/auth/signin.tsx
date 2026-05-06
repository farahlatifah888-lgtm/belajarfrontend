import { useState, useEffect, type FC, type ReactNode } from "react";
import { motion, AnimatePresence, type Variants, type Transition } from "framer-motion";
import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface StarData {
    id: number;
    x: number;
    y: number;
    size: number;
    delay: number;
    dur: number;
}

interface CloudData {
    top: number;
    left?: number;
    right?: number;
    w: number;
    h: number;
    dur: number;
}

interface TreeData {
    cx: number;
    base: number;
    hw: number;
    fill: string;
}

interface InputFieldProps {
    label: string;
    type: string;
    placeholder: string;
}

interface NavLinkProps {
    label: string;
}

interface SocialButtonProps {
    children: ReactNode;
    title: string;
}

// ─────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────

const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif" as const;

const NAV_LINKS: string[] = ["Home", "Service", "Contact", "About"];

const LEFT_TREES: TreeData[] = [
    { cx: 38, base: 260, hw: 10, fill: "#e8762a" },
    { cx: 54, base: 248, hw: 11, fill: "#f59030" },
    { cx: 70, base: 255, hw: 10, fill: "#e05e20" },
    { cx: 86, base: 258, hw: 9, fill: "#d44c18" },
    { cx: 100, base: 253, hw: 9, fill: "#c83c10" },
    { cx: 115, base: 260, hw: 8, fill: "#bf3a10" },
];

const RIGHT_TREES: TreeData[] = [
    { cx: 720, base: 260, hw: 9, fill: "#d44c18" },
    { cx: 736, base: 252, hw: 10, fill: "#e8762a" },
    { cx: 752, base: 256, hw: 11, fill: "#f59030" },
    { cx: 769, base: 258, hw: 10, fill: "#e05e20" },
    { cx: 786, base: 254, hw: 9, fill: "#c83c10" },
    { cx: 802, base: 262, hw: 8, fill: "#bf3a10" },
];

const LEFT_DARK: [number, number, number][] = [
    [18, 268, 8], [32, 265, 7], [130, 265, 7], [148, 260, 8],
];

const RIGHT_DARK: [number, number, number][] = [
    [704, 268, 7], [820, 265, 8], [836, 268, 7],
];

const SHIMMER_Y: number[] = [278, 285, 292, 300, 308];

const CLOUDS: CloudData[] = [
    { top: 55, left: 180, w: 90, h: 14, dur: 18 },
    { top: 72, left: 270, w: 55, h: 10, dur: 24 },
    { top: 60, right: 170, w: 75, h: 13, dur: 22 },
    { top: 88, right: 100, w: 45, h: 9, dur: 20 },
];

// ─────────────────────────────────────────────
// Sub-components
// ─────────────────────────────────────────────

const MountainBackground: FC = () => {
    const stars: StarData[] = Array.from({ length: 55 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 55,
        size: Math.random() > 0.75 ? 2.5 : 1.5,
        delay: Math.random() * 4,
        dur: 2 + Math.random() * 3,
    }));

    const starTransition = (s: StarData): Transition => ({
        duration: s.dur,
        delay: s.delay,
        repeat: Infinity,
        ease: "easeInOut",
    });

    return (
        <div className="absolute inset-0 overflow-hidden">
            {/* Sky */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(180deg,#120d30 0%,#2d1a58 14%,#5c2565 28%,#aa4f38 48%,#e07838 60%,#b86035 70%,#6a4878 82%,#2a3870 100%)",
                }}
            />

            {/* Stars */}
            {stars.map((s) => (
                <motion.div
                    key={s.id}
                    className="absolute rounded-full bg-white"
                    style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size }}
                    animate={{ opacity: [0.15, 1, 0.15] }}
                    transition={starTransition(s)}
                />
            ))}

            {/* Clouds */}
            {CLOUDS.map((c, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        top: c.top,
                        left: c.left,
                        right: c.right,
                        width: c.w,
                        height: c.h,
                        background: "rgba(255,255,255,0.5)",
                        filter: "blur(5px)",
                    }}
                    animate={{ x: [-8, 8, -8] }}
                    transition={{ duration: c.dur, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}

            {/* SVG scene */}
            <svg
                className="absolute bottom-0 left-0 right-0 w-full"
                viewBox="0 0 900 320"
                preserveAspectRatio="xMidYMax slice"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Mountains */}
                <polygon
                    points="0,220 100,100 210,190 310,80 430,170 540,60 650,140 780,50 900,130 900,320 0,320"
                    fill="#3a2860"
                    opacity="0.6"
                />
                <polygon
                    points="0,260 70,160 160,230 250,120 370,210 470,100 570,200 680,110 800,195 900,120 900,320 0,320"
                    fill="#4e3575"
                    opacity="0.75"
                />
                <polygon points="-5,320 55,185 160,265 175,320" fill="#1e1640" opacity="0.95" />
                <polygon points="905,320 845,190 730,255 715,320" fill="#1e1640" opacity="0.95" />

                {/* Left trees */}
                {LEFT_TREES.map((t, i) => (
                    <polygon
                        key={`lt-${i}`}
                        points={`${t.cx - t.hw},${t.base} ${t.cx},${t.base - 60} ${t.cx + t.hw},${t.base}`}
                        fill={t.fill}
                    />
                ))}
                {LEFT_DARK.map(([cx, base, hw], i) => (
                    <polygon
                        key={`ld-${i}`}
                        points={`${cx - hw},${base} ${cx},${base - 42} ${cx + hw},${base}`}
                        fill="#1a1438"
                        opacity="0.9"
                    />
                ))}

                {/* Right trees */}
                {RIGHT_TREES.map((t, i) => (
                    <polygon
                        key={`rt-${i}`}
                        points={`${t.cx - t.hw},${t.base} ${t.cx},${t.base - 60} ${t.cx + t.hw},${t.base}`}
                        fill={t.fill}
                    />
                ))}
                {RIGHT_DARK.map(([cx, base, hw], i) => (
                    <polygon
                        key={`rd-${i}`}
                        points={`${cx - hw},${base} ${cx},${base - 42} ${cx + hw},${base}`}
                        fill="#1a1438"
                        opacity="0.9"
                    />
                ))}

                {/* Bushes */}
                <ellipse cx="115" cy="268" rx="55" ry="14" fill="#140f2e" opacity="0.8" />
                <ellipse cx="195" cy="272" rx="38" ry="11" fill="#1e1840" opacity="0.7" />
                <ellipse cx="760" cy="268" rx="52" ry="13" fill="#140f2e" opacity="0.8" />
                <ellipse cx="690" cy="272" rx="36" ry="11" fill="#1e1840" opacity="0.7" />

                {/* Lake */}
                <defs>
                    <linearGradient id="lakeGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3a5898" stopOpacity="0.55" />
                        <stop offset="100%" stopColor="#18285a" stopOpacity="0.98" />
                    </linearGradient>
                </defs>
                <rect x="0" y="272" width="900" height="48" fill="url(#lakeGrad)" />
                {SHIMMER_Y.map((y, i) => (
                    <line
                        key={i}
                        x1={300 + i * 20} y1={y}
                        x2={600 - i * 20} y2={y}
                        stroke="rgba(255,200,120,0.12)"
                        strokeWidth="1"
                    />
                ))}
                <ellipse cx="450" cy="290" rx="180" ry="8" fill="rgba(240,140,80,0.08)" />
            </svg>
        </div>
    );
};

// ─────────────────────────────────────────────

const NavLink: FC<NavLinkProps> = ({ label }) => (
    <span
        className="text-white/80 text-sm cursor-pointer hover:text-white transition-colors"
        style={{ fontFamily: FONT, letterSpacing: "0.02em" }}
    >
        {label}
    </span>
);

const Navbar: FC = () => (
    <motion.nav
        className="absolute top-0 left-0 right-0 z-20 flex items-center px-6"
        style={{
            height: 56,
            background: "rgba(12,20,52,0.28)",
            backdropFilter: "blur(10px)",
            borderBottom: "1px solid rgba(100,150,255,0.1)",
        }}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
        {/* Logo */}
        <div
            className="flex items-center justify-center w-9 h-9 rounded-full mr-4 flex-shrink-0"
            style={{ border: "2px solid rgba(255,255,255,0.7)" }}
        >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 7 Q8 12 12 17 Q16 12 12 7" fill="white" stroke="none" />
            </svg>
        </div>

        {/* Links */}
        <div className="flex-1 flex justify-center gap-8">
            {NAV_LINKS.map((l) => <NavLink key={l} label={l} />)}
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
            <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full cursor-pointer"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span className="text-white/75 text-xs" style={{ fontFamily: FONT }}>Search</span>
            </div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2" style={{ cursor: "pointer" }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                <circle cx="19" cy="19" r="2.5" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
                <line x1="19" y1="17.8" x2="19" y2="18.5" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" />
                <line x1="19" y1="19.5" x2="19" y2="20.2" stroke="rgba(255,255,255,0.8)" strokeWidth="1.2" />
            </svg>
        </div>
    </motion.nav>
);

// ─────────────────────────────────────────────

const InputField: FC<InputFieldProps> = ({ label, type, placeholder }) => {
    const [focused, setFocused] = useState<boolean>(false);

    return (
        <div className="mb-5">
            <label
                className="block text-sm font-semibold mb-1.5 text-white/90"
                style={{ fontFamily: FONT }}
            >
                {label}
            </label>
            <div className="relative">
                <input
                    type={type}
                    placeholder={placeholder}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    className="w-full bg-transparent text-white text-sm py-1.5 outline-none placeholder-white/25"
                    style={{
                        fontFamily: FONT,
                        borderBottom: `1.5px solid ${focused ? "#5b9eff" : "rgba(255,255,255,0.35)"}`,
                        transition: "border-color 0.3s",
                    }}
                />
                <motion.div
                    className="absolute bottom-0 left-0 h-px bg-blue-400"
                    initial={{ width: "0%" }}
                    animate={{ width: focused ? "100%" : "0%" }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                />
            </div>
        </div>
    );
};

// ─────────────────────────────────────────────

const SocialButton: FC<SocialButtonProps> = ({ children, title }) => (
    <motion.button
        aria-label={title}
        title={title}
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)" }}
        whileHover={{ scale: 1.12, background: "rgba(255,255,255,0.2)" }}
        whileTap={{ scale: 0.95 }}
    >
        {children}
    </motion.button>
);

// ─────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────

const cardVariants: Variants = {
    hidden: { opacity: 0, y: 28, scale: 0.97 },
    visible: {
        opacity: 1, y: 0, scale: 1,
        transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: 0.4 + i * 0.1, ease: [0.16, 1, 0.3, 1] },
    }),
};

const SignInPage: FC = () => {
    const [mounted, setMounted] = useState<boolean>(false);
    const navigate = useNavigate();
    useEffect(() => { setMounted(true); }, []);

    return (
        <div
            className="relative w-full h-screen flex items-center justify-center overflow-hidden"
            style={{ background: "#0a1020", fontFamily: FONT }}
        >
            {/* Viewport frame */}
            <div
                className="relative overflow-hidden w-full h-full"
                style={{

                    aspectRatio: "900 / 560",
                    borderRadius: 20,
                    border: "1.5px solid rgba(100,160,255,0.2)",
                    boxShadow: "0 30px 90px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
                }}
            >
                <MountainBackground />
                <Navbar />

                {/* Glass card */}
                <AnimatePresence>
                    {mounted && (
                        <motion.div
                            className="absolute z-10"
                            style={{
                                top: "50%",
                                left: "50%",
                                translateX: "-50%",
                                translateY: "-50%",
                                width: "clamp(270px, 36%, 320px)",
                                background: "rgba(20,38,90,0.38)",
                                backdropFilter: "blur(20px)",
                                WebkitBackdropFilter: "blur(20px)",
                                border: "1px solid rgba(120,160,255,0.22)",
                                borderRadius: 18,
                                padding: "32px 28px 28px",
                            }}
                            variants={cardVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {/* Heading */}
                            <motion.div custom={0} variants={itemVariants} initial="hidden" animate="visible">
                                <h1
                                    className="text-center text-white font-bold mb-1"
                                    style={{ fontSize: 26, letterSpacing: "-0.3px", fontFamily: FONT }}
                                >
                                    Log In
                                </h1>
                                <p className="text-center text-white/55 text-xs mb-6" style={{ fontFamily: FONT }}>
                                    Don't have an account?{" "}
                                    <span className="text-blue-400 cursor-pointer hover:underline" onClick={() => navigate('/signup')}>Sign up</span>
                                </p>
                            </motion.div>

                            {/* Email */}
                            <motion.div custom={1} variants={itemVariants} initial="hidden" animate="visible">
                                <InputField label="Email" type="email" placeholder="your@email.com" />
                            </motion.div>

                            {/* Password */}
                            <motion.div custom={2} variants={itemVariants} initial="hidden" animate="visible">
                                <InputField label="Password" type="password" placeholder="••••••••" />
                            </motion.div>

                            {/* CTA */}
                            <motion.div custom={3} variants={itemVariants} initial="hidden" animate="visible">
                                <motion.button
                                    onClick={() => navigate('/')}
                                    className="w-full py-3 rounded-full text-white font-semibold text-sm mt-2 mb-4"
                                    style={{
                                        background: "linear-gradient(135deg,#4a7ef5,#5b65ef)",
                                        boxShadow: "0 4px 22px rgba(74,126,245,0.42)",
                                        letterSpacing: "0.03em",
                                        fontFamily: FONT,
                                    }}
                                    whileHover={{ scale: 1.025, boxShadow: "0 8px 32px rgba(74,126,245,0.58)" }}
                                    whileTap={{ scale: 0.97 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                                >
                                    Log In
                                </motion.button>
                            </motion.div>

                            {/* Divider */}
                            <motion.div
                                custom={4}
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                className="flex items-center gap-3 mb-4"
                            >
                                <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.18)" }} />
                                <span className="text-white/40 text-xs" style={{ fontFamily: FONT }}>or log in with</span>
                                <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.18)" }} />
                            </motion.div>

                            {/* Social */}
                            <motion.div
                                custom={5}
                                variants={itemVariants}
                                initial="hidden"
                                animate="visible"
                                className="flex justify-center gap-4"
                            >
                                <SocialButton title="Log in with Facebook">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877f2">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </SocialButton>

                                <SocialButton title="Log in with Google">
                                    <svg width="18" height="18" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                </SocialButton>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default SignInPage;