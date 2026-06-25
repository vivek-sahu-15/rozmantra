import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, TrendingUp, BadgeCheck, Zap, Plane } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: 'Faster Than Traditional Agencies',
    subtitle: 'Quality Never Compromised',
    desc: 'Same quality. Shipped before you expect.',
    icon: Clock,
    highlight: '50%',
    highlightLabel: 'Faster Delivery'
  },
  {
    id: 2,
    title: 'Average Client ROI',
    subtitle: 'Real revenue in your pocket - not vanity metrics',
    desc: 'Numbers that move your P&L.',
    icon: TrendingUp,
    highlight: '320%',
    highlightLabel: 'Average ROI',
    accent: true
  },
  {
    id: 3,
    title: 'Certified Experts Only',
    subtitle: 'Every strategist holds active certifications',
    desc: 'No generalists, no interns. Ever.',
    icon: BadgeCheck,
    highlight: '100%',
    highlightLabel: 'Certified Only'
  },
  {
    id: 4,
    title: 'Always On Support',
    subtitle: 'RozMantra team available 24/7',
    desc: 'Your growth never sleeps. Neither do we.',
    icon: Zap,
    highlight: '24/7',
    highlightLabel: 'Live Support'
  }
];

export default function RozMantraTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const containerTop = containerRef.current.offsetTop;
      const scrollY = window.scrollY + window.innerHeight / 2;

      let newActive = 0;
      cardRefs.current.forEach((card, idx) => {
        if (card) {
          const cardTop = card.offsetTop + containerTop;
          if (scrollY >= cardTop) {
            newActive = idx;
          }
        }
      });

      setActiveIndex(newActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#0A0A1B] text-white py-20 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-200 h-200 bg-[#a855f7]/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 sm:mb-24"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Why <span className="text-[#a855f7]">RozMantra</span>?
          </h2>
          <p className="text-white/50 text-sm sm:text-base">
            Scroll to see what makes us different
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-white/10" />

          {/* Moving Helicopter on Line 🚁 */}
          <motion.div
            className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 z-20 pointer-events-none"
            animate={{
              top: `${(activeIndex / (timelineData.length - 1)) * 100}%`
            }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 5, 0, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="relative -translate-y-1/2"
            >
              {/* Helicopter Icon */}
              <div className="relative">
                <Plane
                  className="w-8 h-8 sm:w-10 sm:h-10 text-[#a855f7] -rotate-90 drop-shadow-[0_0_15px_#a855f7]"
                  fill="#a855f7"
                />
                {/* Rotor Blur Effect */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.2, repeat: Infinity, ease: 'linear' }}
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#a855f7]/30 rounded-full blur-sm"
                />
              </div>

              {/* Glow */}
              <div className="absolute inset-0 bg-[#a855f7] blur-xl opacity-50 -z-10" />
            </motion.div>
          </motion.div>

          {/* Static Dot - Optional, helicopter ke saath */}
          <motion.div
            className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 w-3 h-3 rounded-full bg-[#a855f7] shadow-[0_0_20px_#a855f7] z-10"
            animate={{
              top: `${(activeIndex / (timelineData.length - 1)) * 100}%`
            }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          >
            <motion.div
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-[#a855f7]/50"
            />
          </motion.div>

          {/* Cards */}
          <div className="space-y-16 sm:space-y-32">
            {timelineData.map((item, idx) => {
              const Icon = item.icon;
              const isLeft = idx % 2 === 0;
              const isActive = idx === activeIndex;

              return (
                <div
                  key={item.id}
                  ref={(el) => (cardRefs.current[idx] = el)}
                  className={`relative flex items-center ${
                    isLeft? 'sm:justify-start' : 'sm:justify-end'
                  } justify-start`}
                >
                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className={`w-full sm:w-[calc(50%-2rem)] pl-12 sm:pl-0 ${
                      isLeft? 'sm:pr-12' : 'sm:pl-12'
                    }`}
                  >
                    <motion.div
                      animate={{
                        scale: isActive? 1.02 : 1,
                        borderColor: isActive? '#a855f7' : 'rgba(255,255,255,0.1)'
                      }}
                      transition={{ duration: 0.3 }}
                      className={`relative p-6 sm:p-8 rounded-2xl backdrop-blur-xl border ${
                        item.accent
                        ? 'bg-linear-to-br from-[#a855f7]/10 to-transparent'
                          : 'bg-white/5'
                      }`}
                    >
                      {/* Icon */}
                      <div className="flex items-start justify-between mb-4">
                        <motion.div
                          animate={{
                            backgroundColor: isActive? '#a855f7' : 'rgba(168,85,247,0.1)'
                          }}
                          className="w-12 h-12 rounded-xl flex items-center justify-center"
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>

                        {/* Highlight Badge */}
                        <div className="text-right">
                          <div className="text-2xl sm:text-3xl font-bold text-[#a855f7]">
                            {item.highlight}
                          </div>
                          <div className="text-xs text-white/40 uppercase tracking-wider">
                            {item.highlightLabel}
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="text-xl sm:text-2xl font-bold mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#a855f7]/80 mb-3 font-medium">
                        {item.subtitle}
                      </p>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Active Glow */}
                      {isActive && (
                        <motion.div
                          layoutId="activeGlow"
                          className="absolute inset-0 rounded-2xl bg-[#a855f7]/5 -z-10"
                          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        />
                      )}
                    </motion.div>
                  </motion.div>

                  {/* Dot on Timeline */}
                  <motion.div
                    animate={{
                      scale: isActive? 1.5 : 1,
                      backgroundColor: isActive? '#a855f7' : 'rgba(255,255,255,0.2)'
                    }}
                    className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 w-3 h-3 rounded-full border-2 border-[#0A0A1B]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}