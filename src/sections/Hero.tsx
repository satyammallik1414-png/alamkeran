import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Calendar } from 'lucide-react';

const CompassSparkle = () => (
  <svg viewBox="0 0 16 16" className="w-4 h-4 fill-brand-gold flex-shrink-0">
    <path d="M8 0l1.2 5.5L14 4.5 9.5 8 14 11.5l-4.8-1L8 16l-1.2-5.5L2 11.5 6.5 8 2 4.5l4.8 1z"/>
  </svg>
);

const HandHeartIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-brand-gold stroke-[1.5]">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const SunGuidanceIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-brand-gold stroke-[1.5]">
    <circle cx="12" cy="12" r="5"/>
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
  </svg>
);

const ShieldLockIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-brand-gold stroke-[1.5]">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const StarRitualIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-brand-gold stroke-[1.5]">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const trustMetrics = [
  { Icon: HandHeartIcon, bold: '1000+',        sub: 'Happy Clients'      },
  { Icon: SunGuidanceIcon, bold: 'Accurate',     sub: 'Guidance'           },
  { Icon: ShieldLockIcon, bold: 'Safe & Private', sub: 'Consultations'    },
  { Icon: StarRitualIcon, bold: 'Customized',   sub: 'Rituals'            },
];

export const Hero: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#FFFDF9] pt-24 lg:pt-28 min-h-[640px] flex items-center">
      
      {/* 50/50 Full Grid Layout */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-0 items-center min-h-[580px]">

        {/* ── LEFT COLUMN (6 cols): Text, Buttons & Trust Indicators ── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-6 z-10 py-8 pr-0 lg:pr-8 text-left"
        >
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-brand-darkgold font-extrabold text-[11px] uppercase tracking-[0.18em]">
            <CompassSparkle />
            <span>THE HOUSE OF RITUAL, TRANSFORMATION & MYSTICISM</span>
          </div>

          {/* Headline with clean block line wrapping */}
          <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] xl:text-[4rem] text-brand-text leading-[1.15] tracking-tight">
            <span className="block">Awaken. Align. Attract.</span>
            <span className="block font-medium text-brand-text mt-1">Transform Your Life with</span>
            <span className="block text-[#C58A25] font-serif font-bold mt-1">Divine Guidance</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-brand-muted max-w-[460px] leading-relaxed">
            Tarot Readings, Rituals, Healing & Spiritual Solutions for Love, Career, Health, Wealth & More.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/book')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C58A25] text-white font-extrabold text-[11px] uppercase tracking-[0.12em] rounded-xl shadow-md hover:bg-brand-darkgold transition-all"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>BOOK A SESSION</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-white text-brand-text border border-brand-border font-extrabold text-[11px] uppercase tracking-[0.12em] rounded-xl hover:border-brand-gold hover:bg-brand-cream transition-all shadow-xs"
            >
              <span>EXPLORE SERVICES</span>
              <ArrowRight className="w-4 h-4 text-brand-gold" />
            </motion.button>
          </div>

          {/* 4 Trust Indicators in a clean row matching reference image */}
          <div className="pt-6 border-t border-brand-border/40">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-[480px]">
              {trustMetrics.map(({ Icon, bold, sub }) => (
                <div key={bold} className="flex flex-col items-start gap-1">
                  <div className="flex items-center gap-1.5">
                    <Icon />
                    <p className="text-[11px] font-extrabold text-brand-text">{bold}</p>
                  </div>
                  <p className="text-[9.5px] text-brand-muted font-medium pl-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN (6 cols): Full Height Altar Photo with Soft Cloud Fade ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="lg:col-span-6 relative h-full flex items-center justify-end -mr-4 sm:-mr-6 lg:-mr-12"
        >
          <div className="relative w-full h-full min-h-[540px] flex items-center justify-end">
            
            {/* Main Altar Photo */}
            <img
              src="/images/hero-altar.png"
              alt="Amal Keran Spiritual Advisor at Altar Table"
              className="w-full h-auto max-h-[580px] object-cover object-right"
            />

            {/* Left Edge Soft Gradient Fade blending into #FFFDF9 */}
            <div className="absolute inset-y-0 left-0 w-36 bg-gradient-to-r from-[#FFFDF9] via-[#FFFDF9]/70 to-transparent pointer-events-none" />

            {/* Floating Trust Badge on Right Edge */}
            <div className="absolute top-1/3 right-8 p-4 bg-black/40 backdrop-blur-md border border-brand-gold/50 rounded-2xl max-w-[170px] text-left text-white shadow-xl space-y-1 z-20">
              <Star className="w-5 h-5 text-brand-gold fill-brand-gold" />
              <p className="text-[11px] font-bold leading-snug">
                Trusted by Thousands for Genuine & Powerful Results
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
