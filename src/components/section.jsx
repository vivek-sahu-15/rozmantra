import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Target, TrendingUp, ShieldCheck } from 'lucide-react';

const moments = [
    {
        id: '01',
        moment: 'ABOUT US I',
        title: 'Innovation First',
        desc: 'Smart digital solutions designed to help businesses grow faster.',
        icon: Rocket,
        color: '#a855f7'
    },
    {
        id: '02',
        moment: 'ABOUT US II',
        title: 'Client Focused.',
        desc: 'We prioritize your goals and deliver results that matter.',
        icon: Target,
        color: '#a855f7'
    },
    {
        id: '03',
        moment: 'ABOUT US III',
        title: 'You grow.',
        desc: 'Apply in 30 seconds. No resume drama. Direct call from HR.\nWe track your application, prep you for interview,\nand stay till you get placed.',
        icon: TrendingUp,
        color: '#a855f7'
    },
    {
        id: '04',
        moment: 'ABOUT US IV',
        title: 'Creative Excellence',
        desc: 'Blending creativity and technology to build impactful brands.',
        icon: ShieldCheck,
        color: '#a855f7'
    }
];

export default function RozMantraAboutSection() {
    
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const sectionRef = useRef(null);
    const isScrollingRef = useRef(false);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const handleWheel = (e) => {
            if (!isInView) return;

            if (activeIndex === moments.length - 1 && e.deltaY > 0) return;
            if (activeIndex === 0 && e.deltaY < 0) return;

            e.preventDefault();

            if (isScrollingRef.current) return;
            isScrollingRef.current = true;

            if (e.deltaY > 0 && activeIndex < moments.length - 1) {
                setDirection(1);
                setActiveIndex((prev) => prev + 1);
            } else if (e.deltaY < 0 && activeIndex > 0) {
                setDirection(-1);
                setActiveIndex((prev) => prev - 1);
            }

            setTimeout(() => {
                isScrollingRef.current = false;
            }, 800);
        };

        let touchStartY = 0;
        const handleTouchStart = (e) => {
            touchStartY = e.touches[0].clientY;
        };

        const handleTouchEnd = (e) => {
            if (!isInView || isScrollingRef.current) return;

            const touchEndY = e.changedTouches[0].clientY;
            const deltaY = touchStartY - touchEndY;

            if (Math.abs(deltaY) < 50) return;

            if (activeIndex === moments.length - 1 && deltaY > 0) return;
            if (activeIndex === 0 && deltaY < 0) return;

            isScrollingRef.current = true;

            if (deltaY > 0 && activeIndex < moments.length - 1) {
                setDirection(1);
                setActiveIndex((prev) => prev + 1);
            } else if (deltaY < 0 && activeIndex > 0) {
                setDirection(-1);
                setActiveIndex((prev) => prev - 1);
            }

            setTimeout(() => {
                isScrollingRef.current = false;
            }, 800);
        };

        window.addEventListener('wheel', handleWheel, { passive: false });
        window.addEventListener('touchstart', handleTouchStart, { passive: true });
        window.addEventListener('touchend', handleTouchEnd, { passive: true });

        return () => {
            window.removeEventListener('wheel', handleWheel);
            window.removeEventListener('touchstart', handleTouchStart);
            window.removeEventListener('touchend', handleTouchEnd);
        };
    }, [activeIndex, isInView]);

    const currentMoment = moments[activeIndex];
    const Icon = currentMoment.icon;

    return (
        <>

            <div
                ref={sectionRef}
                className="min-h-screen bg-[#0A0A1B] text-white flex items-center justify-center px-4 sm:px-6 md:px-12"
            >

                <div className="max-w-8xl w-full relative">
                    <p className="text-[#A855F7] text-sm font-semibold tracking-wider uppercase mb-2">
          WHAT About?
        </p>
                    <h2 className="max-w-7xl w-full text-3xl lg:text-4xl font-bold mb-12 text-white">
                        About <span className="text-[#A855F7]">RozMantra</span>
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 items-center">

                        {/* Left: Timeline + Content */}
                        <div className="relative order-2 lg:order-1">

                            <div className="absolute left-0 top-0 bottom-0 hidden lg:flex flex-col justify-between ">
                                {moments.map((m, idx) => (
                                    <div key={m.id} className="flex items-center gap-4">
                                        <motion.div
                                            animate={{
                                                scale: idx === activeIndex ? 1 : 0.6,
                                                opacity: idx === activeIndex ? 1 : 0.3
                                            }}
                                            transition={{ duration: 0.3 }}
                                            className="w-2 h-2 rounded-full bg-white"
                                        />
                                        <motion.span
                                            animate={{
                                                opacity: idx === activeIndex ? 0.5 : 0.2
                                            }}
                                            className="text-xs text-white font-mono"
                                        >
                                            {m.id}
                                        </motion.span>
                                    </div>
                                ))}
                                <div className="absolute left-0.75 top-0 bottom-0 w-px bg-white/10 -z-10" />
                            </div>

                            <div className="lg:pl-16">
                                <AnimatePresence mode="wait" custom={direction}>
                                    <motion.div
                                        key={activeIndex}
                                        custom={direction}
                                        initial={{
                                            opacity: 0,
                                            y: direction > 0 ? 60 : -60,
                                            filter: 'blur(10px)'
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            filter: 'blur(0px)'
                                        }}
                                        exit={{
                                            opacity: 0,
                                            y: direction > 0 ? -60 : 60,
                                            filter: 'blur(10px)'
                                        }}
                                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                    >
                                        <p className="text-xs tracking-[0.3em] text-[#bb3fa0] mb-4 sm:mb-6 font-mono">
                                            {currentMoment.moment}
                                        </p>
                                        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
                                            {currentMoment.title}
                                        </h2>
                                        <p className="text-white/60 text-sm sm:text-base leading-relaxed whitespace-pre-line max-w-lg">
                                            {currentMoment.desc}
                                        </p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Right: Circle - BADA KAR DIYA */}
                        <div className="relative h-95 sm:h-112.5 md:h-150 flex items-center justify-center order-1 lg:order-2">
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={activeIndex}
                                    custom={direction}
                                    initial={{
                                        opacity: 0,
                                        scale: 0.8,
                                        rotate: direction > 0 ? 15 : -15
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                        rotate: 0
                                    }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0.8,
                                        rotate: direction > 0 ? -15 : 15
                                    }}
                                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                    className="relative w-full h-full flex items-center justify-center"
                                >
                                    {/* Glow - Bada */}
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [0.3, 0.5, 0.3]
                                        }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="absolute w-95 h-95 sm:w-125 sm:h-125 md:w-150 md:h-150 rounded-full"
                                        style={{
                                            background: `radial-gradient(circle, ${currentMoment.color}40 0%, transparent 70%)`,
                                            filter: 'blur(60px)'
                                        }}
                                    />

                                    {/* Rings - Bade */}
                                    {[0, 1, 2].map((i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: i * 0.1, duration: 0.8 }}
                                            className="absolute rounded-full border"
                                            style={{
                                                width: `${240 + i * 60}px`,
                                                height: `${240 + i * 60}px`,
                                                borderColor: `${currentMoment.color}20`
                                            }}
                                            className="sm:w-70 sm:h-70 md:w-90 md:h-90 lg:w-115 lg:h-115 absolute rounded-full border"
                                        />
                                    ))}

                                    {/* Icon - Bada */}
                                    <motion.div
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: 0.3, duration: 0.6, type: 'spring' }}
                                        className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center backdrop-blur-xl"
                                        style={{
                                            background: `${currentMoment.color}15`,
                                            border: `1px solid ${currentMoment.color}30`
                                        }}
                                    >
                                        <Icon className="w-10 h-10 sm:w-12 sm:h-12" style={{ color: 'white' }} />
                                    </motion.div>

                                    {/* Number - Bada */}
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 0.1 }}
                                        className="absolute bottom-4 right-4 sm:bottom-10 sm:right-10 text-[140px] sm:text-[200px] font-bold leading-none"
                                        style={{ color: currentMoment.color }}
                                    >
                                        {currentMoment.id}
                                    </motion.div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Mobile Dots */}
                    <div className="flex lg:hidden justify-center gap-2 mt-8">
                        {moments.map((_, idx) => (
                            <motion.div
                                key={idx}
                                animate={{
                                    width: idx === activeIndex ? 24 : 8,
                                    opacity: idx === activeIndex ? 1 : 0.3
                                }}
                                className="h-2 rounded-full bg-white transition-all"
                            />
                        ))}
                    </div>

                    {/* Scroll Hint */}
                    {activeIndex < moments.length - 1 && isInView && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
                        >
                            <motion.p
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-xs text-white uppercase tracking-wider"
                            >
                                Scroll to explore
                            </motion.p>
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-6 h-10 rounded-full border-2 border-white flex items-start justify-center p-2"
                            >
                                <div className="w-1 h-1 rounded-full bg-white" />
                            </motion.div>
                        </motion.div>
                    )}

                    {/* Counter */}
                    <div className="absolute top-4 right-4 sm:top-8 sm:right-8 text-white/30 font-mono text-xs sm:text-sm">
                        {String(activeIndex + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
                    </div>
                </div>
            </div>
        </>
    );
}