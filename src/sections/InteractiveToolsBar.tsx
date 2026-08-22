import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, HelpCircle } from 'lucide-react';
import { DailyTarotModal } from '../components/common/DailyTarotModal';
import { SpiritualQuizModal } from '../components/common/SpiritualQuizModal';
import { ZodiacCalculatorModal } from '../components/common/ZodiacCalculatorModal';

export const InteractiveToolsBar: React.FC = () => {
  const [isTarotOpen, setIsTarotOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isZodiacOpen, setIsZodiacOpen] = useState(false);

  return (
    <section className="bg-gradient-to-r from-[#171324] via-[#211A33] to-[#171324] text-white py-12 px-4 sm:px-6 lg:px-12 relative overflow-hidden border-y border-brand-gold/30">
      {/* Mystical Background Stars */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#C58A25_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-[1320px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Left Title */}
          <div className="text-center lg:text-left space-y-1.5 max-w-md">
            <div className="inline-flex items-center gap-2 text-amber-300 font-extrabold text-[10px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>INTERACTIVE MYSTIC EXPERIENCE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
              Connect With Cosmic Wisdom
            </h2>
            <p className="text-xs text-gray-300">
              Draw your daily oracle card, calculate your numerology life path, or take our 1-minute sacred matcher.
            </p>
          </div>

          {/* 3 Interactive Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full lg:w-auto">
            
            {/* Tool 1: Daily Tarot */}
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsTarotOpen(true)}
              className="px-5 py-4 bg-white/10 hover:bg-white/15 border border-amber-300/40 rounded-2xl flex items-center gap-3.5 text-left transition-all group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-black flex items-center justify-center font-bold text-lg flex-shrink-0 group-hover:rotate-6 transition-transform">
                🔮
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-amber-200 group-hover:text-white transition-colors">
                  Daily Tarot Pull
                </h4>
                <p className="text-[11px] text-gray-300">Draw Oracle Card</p>
              </div>
            </motion.button>

            {/* Tool 2: Spiritual Matcher */}
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsQuizOpen(true)}
              className="px-5 py-4 bg-white/10 hover:bg-white/15 border border-purple-300/40 rounded-2xl flex items-center gap-3.5 text-left transition-all group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 text-white flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-purple-200 group-hover:text-white transition-colors">
                  Sacred Matcher
                </h4>
                <p className="text-[11px] text-gray-300">1-Min Intention Quiz</p>
              </div>
            </motion.button>

            {/* Tool 3: Zodiac Numerology */}
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsZodiacOpen(true)}
              className="px-5 py-4 bg-white/10 hover:bg-white/15 border border-sky-300/40 rounded-2xl flex items-center gap-3.5 text-left transition-all group shadow-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 text-white flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm text-sky-200 group-hover:text-white transition-colors">
                  Zodiac & Numerology
                </h4>
                <p className="text-[11px] text-gray-300">Life Path Calculator</p>
              </div>
            </motion.button>

          </div>

        </div>
      </div>

      {/* Modals */}
      <DailyTarotModal isOpen={isTarotOpen} onClose={() => setIsTarotOpen(false)} />
      <SpiritualQuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      <ZodiacCalculatorModal isOpen={isZodiacOpen} onClose={() => setIsZodiacOpen(false)} />
    </section>
  );
};
