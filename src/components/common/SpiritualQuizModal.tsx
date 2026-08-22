import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight, ArrowLeft, CheckCircle2, Heart, Compass, ShieldAlert, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface QuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    icon: React.ReactNode;
    category: string;
  }[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    title: 'What is your primary focus or spiritual intention right now?',
    subtitle: 'Select the area where you seek cosmic clarity or energetic transformation.',
    options: [
      {
        label: 'Love, Soulmates & Relationships',
        description: 'Healing blockages, attracting true love, strengthening bonds.',
        icon: <Heart className="w-5 h-5 text-rose-500" />,
        category: 'love',
      },
      {
        label: 'Career, Wealth & Business Prosperity',
        description: 'Overcoming obstacles, financial growth, decision clarity.',
        icon: <Sun className="w-5 h-5 text-amber-500" />,
        category: 'career',
      },
      {
        label: 'Protection, Evil Eye & Energy Cleansing',
        description: 'Removing negative energy, curses, envy, or spiritual heaviness.',
        icon: <ShieldAlert className="w-5 h-5 text-purple-500" />,
        category: 'protection',
      },
      {
        label: 'Inner Peace, Intuition & Destiny Path',
        description: 'Chakra alignment, spiritual awakening, discovering soul purpose.',
        icon: <Compass className="w-5 h-5 text-sky-500" />,
        category: 'peace',
      },
    ],
  },
  {
    id: 2,
    title: 'What level of support feels right for your journey today?',
    subtitle: 'Choose how deeply you want to engage with Amal Keran.',
    options: [
      {
        label: '1-on-1 Deep Consultation',
        description: 'Direct interactive reading with personalized answers & remedies.',
        icon: <Sparkles className="w-5 h-5 text-amber-400" />,
        category: 'session',
      },
      {
        label: 'Powerful Distance Ritual Work',
        description: 'Custom candle & altar work performed specifically on your behalf.',
        icon: <Sun className="w-5 h-5 text-orange-400" />,
        category: 'ritual',
      },
      {
        label: 'Consecrated Crystals & Sacred Charms',
        description: 'Blessed physical items to carry high frequency with you daily.',
        icon: <Heart className="w-5 h-5 text-emerald-400" />,
        category: 'product',
      },
    ],
  },
];

interface SpiritualQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpiritualQuizModal: React.FC<SpiritualQuizModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectOption = (category: string) => {
    const updated = [...answers, category];
    setAnswers(updated);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setIsCompleted(false);
  };

  if (!isOpen) return null;

  const primaryCategory = answers[0] || 'love';

  const getRecommendation = () => {
    switch (primaryCategory) {
      case 'career':
        return {
          title: 'Solar Success & Financial Abundance Package',
          service: 'Career & Financial Success Tarot Consultation',
          product: 'Pyrite & Citrine Abundance Wealth Tree',
          desc: 'Align your career frequency with cosmic prosperity. Includes a 45-min strategic tarot reading plus custom energy alignment for business breakthroughs.',
          price: '₹2,499',
          link: '/services/3',
        };
      case 'protection':
        return {
          title: 'Aura Shielding & Negative Energy Release',
          service: 'Grand Evil Eye & Aura Cleansing Ritual',
          product: 'Raw Black Tourmaline Protection Bracelet',
          desc: 'Clear heavy energies, envy, and spiritual stagnation. Includes deep candle cleansing and protective boundary activation.',
          price: '₹2,999',
          link: '/services/4',
        };
      case 'peace':
        return {
          title: 'Chakra Alignment & Spiritual Soul Guidance',
          service: '7-Chakra Energy Alignment & Life Path Reading',
          product: 'Selenite Cleansing Tower & Amethyst Cluster',
          desc: 'Harmonize your mind, body, and spirit. Uncover your soul’s blueprint and quiet mental turmoil with gentle yet profound energy work.',
          price: '₹2,199',
          link: '/services/2',
        };
      default:
        return {
          title: 'Divine Love & Relationship Harmonization',
          service: 'Love, Marriage & Relationship Tarot Guidance',
          product: 'Natural Rose Quartz Sacred Heart Pendant',
          desc: 'Remove emotional blockages, heal connection trauma, and attract authentic, high-vibration soulmate union into your life.',
          price: '₹1,999',
          link: '/services/1',
        };
    }
  };

  const recommendation = getRecommendation();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl bg-[#120F1D] border border-brand-gold/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {!isCompleted ? (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs text-brand-gold font-extrabold uppercase tracking-widest border-b border-white/10 pb-3">
                <span className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Sacred Matcher Tool
                </span>
                <span>Question {currentStep + 1} of {QUESTIONS.length}</span>
              </div>

              {/* Question Header */}
              <div className="space-y-1">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-amber-200">
                  {QUESTIONS[currentStep].title}
                </h2>
                <p className="text-xs text-gray-300">
                  {QUESTIONS[currentStep].subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-2">
                {QUESTIONS[currentStep].options.map((opt, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectOption(opt.category)}
                    className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-gold hover:bg-white/10 transition-all text-left flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 group-hover:border-brand-gold/50">
                        {opt.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white group-hover:text-amber-300 transition-colors">
                          {opt.label}
                        </h4>
                        <p className="text-xs text-gray-400 font-sans mt-0.5">
                          {opt.description}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-brand-gold transition-colors flex-shrink-0 ml-2" />
                  </motion.button>
                ))}
              </div>

              {/* Navigation */}
              {currentStep > 0 && (
                <div className="pt-2 flex justify-start">
                  <button
                    onClick={() => {
                      setCurrentStep(currentStep - 1);
                      setAnswers(answers.slice(0, -1));
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Previous Question
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Result Screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-brand-gold/20 border-2 border-brand-gold text-brand-gold flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold block">
                  YOUR PERSONALIZED SACRED RECOMMENDATION
                </span>
                <h2 className="font-serif text-2xl font-bold text-amber-200">
                  {recommendation.title}
                </h2>
              </div>

              <div className="p-5 bg-black/40 border border-brand-gold/30 rounded-2xl space-y-3">
                <p className="text-xs text-gray-200 leading-relaxed">
                  {recommendation.desc}
                </p>

                <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-amber-300">
                    <span className="text-gray-400">Matched Service:</span>
                    <span className="font-semibold">{recommendation.service}</span>
                  </div>
                  <div className="flex justify-between items-center text-amber-300">
                    <span className="text-gray-400">Suggested Gemstone:</span>
                    <span className="font-semibold">{recommendation.product}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    navigate(recommendation.link);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-gold text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-all shadow-lg"
                >
                  <span>VIEW MATCHED SERVICE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleReset}
                  className="px-4 py-3.5 bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-white/20 transition-all"
                >
                  RETAKE QUIZ
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
