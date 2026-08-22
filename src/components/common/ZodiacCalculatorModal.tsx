import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Compass, Calendar, ArrowRight, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ZodiacCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ZodiacCalculatorModal: React.FC<ZodiacCalculatorModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [result, setResult] = useState<{
    lifePath: number;
    sunSign: string;
    element: string;
    rulingPlanet: string;
    powerCrystal: string;
    insights: string;
  } | null>(null);

  const calculateZodiac = (dateStr: string) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const year = date.getFullYear();

    // Calculate Life Path Number
    const reduceDigits = (num: number): number => {
      if (num === 11 || num === 22) return num; // Master numbers
      let sum = 0;
      while (num > 0 || sum > 9) {
        if (num === 0) {
          num = sum;
          sum = 0;
        }
        sum += num % 10;
        num = Math.floor(num / 10);
      }
      return sum;
    };

    const sumYear = reduceDigits(year);
    const sumMonth = reduceDigits(month);
    const sumDay = reduceDigits(day);
    const lifePath = reduceDigits(sumYear + sumMonth + sumDay);

    // Determine Sun Sign
    let sunSign = 'Aries';
    let element = 'Fire';
    let rulingPlanet = 'Mars';
    let powerCrystal = 'Carnelian & Red Jasper';

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
      sunSign = 'Aries'; element = 'Fire'; rulingPlanet = 'Mars'; powerCrystal = 'Carnelian & Ruby';
    } else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
      sunSign = 'Taurus'; element = 'Earth'; rulingPlanet = 'Venus'; powerCrystal = 'Emerald & Malachite';
    } else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
      sunSign = 'Gemini'; element = 'Air'; rulingPlanet = 'Mercury'; powerCrystal = 'Citrine & Agate';
    } else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
      sunSign = 'Cancer'; element = 'Water'; rulingPlanet = 'Moon'; powerCrystal = 'Moonstone & Pearl';
    } else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
      sunSign = 'Leo'; element = 'Fire'; rulingPlanet = 'Sun'; powerCrystal = 'Pyrite & Sunstone';
    } else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
      sunSign = 'Virgo'; element = 'Earth'; rulingPlanet = 'Mercury'; powerCrystal = 'Amazonite & Jade';
    } else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
      sunSign = 'Libra'; element = 'Air'; rulingPlanet = 'Venus'; powerCrystal = 'Rose Quartz & Lapis';
    } else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
      sunSign = 'Scorpio'; element = 'Water'; rulingPlanet = 'Pluto / Mars'; powerCrystal = 'Obsidian & Garnet';
    } else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
      sunSign = 'Sagittarius'; element = 'Fire'; rulingPlanet = 'Jupiter'; powerCrystal = 'Turquoise & Sodalite';
    } else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
      sunSign = 'Capricorn'; element = 'Earth'; rulingPlanet = 'Saturn'; powerCrystal = 'Garnet & Onyx';
    } else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
      sunSign = 'Aquarius'; element = 'Air'; rulingPlanet = 'Uranus'; powerCrystal = 'Amethyst & Fluorite';
    } else {
      sunSign = 'Pisces'; element = 'Water'; rulingPlanet = 'Neptune'; powerCrystal = 'Aquamarine & Clear Quartz';
    }

    const lifePathInsights: Record<number, string> = {
      1: 'Natural Leader & Pioneer. You are destined to forge new paths, embrace independence, and inspire others with bold vision.',
      2: 'Harmonizer & Peacekeeper. Your gift lies in intuitive diplomacy, deep empathy, and weaving sacred partnership.',
      3: 'Creative Communicator. Expressing joyful artistry, optimism, and spiritual truth is your highest soul calling.',
      4: 'Master Builder. You bring solid foundation, practical wisdom, unwavering dedication, and structure to chaos.',
      5: 'Free Spirit & Catalyst. You thrive on expansion, adventure, versatility, and liberation from limiting constraints.',
      6: 'Sacred Healer & Nurturer. Loving care, family harmony, emotional protection, and service define your soul purpose.',
      7: 'Mystic Researcher & Seeker. Deep introspection, spiritual truth, esoteric wisdom, and cosmic intuition guide your steps.',
      8: 'Manifestor of Abundance. You possess strong magnetic force for material success, authority, and divine justice.',
      9: 'Universal Humanitarian. Wisdom, unconditional compassion, closure of karmic cycles, and spiritual elevation are your destiny.',
      11: 'Master Intuitive Lightworker. Spiritual illumination, psychic sensitivity, and high vibrational channeling.',
      22: 'Master Architect of Destiny. Turning sacred vision into grand physical reality on a global scale.',
    };

    return {
      lifePath,
      sunSign,
      element,
      rulingPlanet,
      powerCrystal,
      insights: lifePathInsights[lifePath] || 'Destined for unique spiritual expansion and karmic mastery.',
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dob) return;
    const calc = calculateZodiac(dob);
    setResult(calc);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#110E1B] border border-brand-gold/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-gold/20 border border-brand-gold/30 rounded-full text-brand-gold font-extrabold text-[10px] uppercase tracking-widest">
                  <Compass className="w-3.5 h-3.5" />
                  ZODIAC & NUMEROLOGY ENGINE
                </div>
                <h2 className="font-serif text-2xl font-bold text-amber-200">
                  Calculate Your Life Path & Sun Sign
                </h2>
                <p className="text-xs text-gray-300">
                  Enter your date of birth to reveal your master number, ruling element, and power gemstone.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-brand-gold uppercase tracking-wider mb-1.5">
                    Your Full Name (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Ananya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white placeholder-gray-500 text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-brand-gold uppercase tracking-wider mb-1.5">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    required
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/15 rounded-xl text-white text-sm focus:border-brand-gold focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-brand-gold text-black font-extrabold text-xs uppercase tracking-widest rounded-xl hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>REVEAL MY SACRED NUMBERS</span>
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-5"
            >
              <div className="text-center space-y-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
                  NUMEROLOGY & ASTROLOGY PROFILE {name ? `FOR ${name.toUpperCase()}` : ''}
                </span>
                <h2 className="font-serif text-2xl font-bold text-amber-200">
                  {result.sunSign} • Life Path {result.lifePath}
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2 text-center text-xs">
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-gray-400 block text-[9px] uppercase font-bold">Sun Sign & Element</span>
                  <span className="font-serif font-bold text-amber-300 text-sm">{result.sunSign} ({result.element})</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-gray-400 block text-[9px] uppercase font-bold">Ruling Planet</span>
                  <span className="font-serif font-bold text-amber-300 text-sm">{result.rulingPlanet}</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-gray-400 block text-[9px] uppercase font-bold">Master Life Path</span>
                  <span className="font-serif font-bold text-amber-300 text-sm">Number {result.lifePath}</span>
                </div>
                <div className="p-3 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-gray-400 block text-[9px] uppercase font-bold">Power Gemstone</span>
                  <span className="font-serif font-bold text-amber-300 text-sm">{result.powerCrystal}</span>
                </div>
              </div>

              <div className="p-4 bg-black/40 border-l-2 border-brand-gold rounded-r-xl">
                <h4 className="text-[11px] font-bold text-brand-gold uppercase tracking-wider mb-1">
                  Life Path Soul Insight:
                </h4>
                <p className="text-xs text-gray-200 leading-relaxed font-sans">
                  {result.insights}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    navigate('/book');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-brand-gold text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-all shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK FULL BIRTH CHART READING</span>
                </button>
                <button
                  onClick={() => setResult(null)}
                  className="p-3 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all flex items-center justify-center"
                  title="Recalculate"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
