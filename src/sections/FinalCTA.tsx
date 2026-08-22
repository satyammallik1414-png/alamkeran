import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-[#171126] py-16 lg:py-20">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle gold radial glow */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#C58A25]/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-[#3A2455]/30 rounded-full blur-3xl" />

        {/* Subtle stars */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-0.5 rounded-full bg-brand-gold/30"
            style={{ left: `${(i * 31 + 8) % 96}%`, top: `${(i * 47 + 12) % 88}%` }}
          />
        ))}

        {/* Subtle gold line accents */}
        <svg className="absolute top-8 right-10 opacity-15" width="120" height="120" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="55" fill="none" stroke="#C58A25" strokeWidth="0.6" strokeDasharray="3 5"/>
          <circle cx="60" cy="60" r="35" fill="none" stroke="#C58A25" strokeWidth="0.4" strokeDasharray="2 4"/>
        </svg>
        <svg className="absolute bottom-6 left-8 opacity-10" width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="35" fill="none" stroke="#C58A25" strokeWidth="0.5" strokeDasharray="2 3"/>
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">

          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-lg text-center lg:text-left"
          >
            <h2 className="font-serif font-black text-2xl md:text-3xl text-white leading-tight">
              Ready to Transform Your Life?
            </h2>
            <p className="text-[13px] text-white/60 mt-3 leading-relaxed">
              Book your session now and take the first step towards a better, blessed and abundant life.
            </p>
          </motion.div>

          {/* Right button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/book')}
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-white font-bold text-[12px] uppercase tracking-[0.14em] rounded-xl shadow-xl hover:bg-brand-darkgold transition-colors flex-shrink-0"
          >
            BOOK A SESSION NOW
            <ArrowRight className="w-4 h-4" />
          </motion.button>

        </div>
      </div>
    </section>
  );
};
