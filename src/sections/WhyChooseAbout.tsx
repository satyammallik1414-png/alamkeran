import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, UserCheck, ShieldCheck, BookOpen, Target, Sparkles, Award, Star, Flame } from 'lucide-react';

/* Animated counter hook */
function useCounter(target: number, inView: boolean, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const benefits = [
  {
    Icon: UserCheck,
    title: 'Personalized Solutions',
    desc: 'Every reading and ritual is customized for you.',
  },
  {
    Icon: ShieldCheck,
    title: 'Trusted & Confidential',
    desc: 'Your privacy and trust are my top priority.',
  },
  {
    Icon: BookOpen,
    title: 'Ancient Wisdom, Modern Approach',
    desc: 'A blend of traditional knowledge and intuitive insights.',
  },
  {
    Icon: Target,
    title: 'Real Guidance',
    desc: 'Guidance designed to bring clarity, healing and positive change.',
  },
];

const stats = [
  { value: 8,    suffix: '+', label: 'Years of Experience', Icon: Award },
  { value: 500,  suffix: '+', label: 'Rituals Performed',   Icon: Flame },
  { value: 1000, suffix: '+', label: 'Happy Clients',       Icon: Sparkles },
  { value: 100,  suffix: '%', label: 'Client Satisfaction', Icon: Star },
];

export const WhyChooseAbout: React.FC = () => {
  const navigate = useNavigate();
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-60px' });

  return (
    <section className="bg-[#FFFDF9] py-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
        {/* Main Cream Card Container */}
        <div className="bg-[#FAF5EC] rounded-[2.5rem] border border-brand-border/80 p-6 sm:p-10 lg:p-12 shadow-sm relative overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">

            {/* ── LEFT COLUMN (4 cols): WHY CHOOSE AMAL KERAN? ── */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 space-y-6 text-left"
            >
              <div>
                <h2 className="font-cinzel font-bold text-2xl sm:text-3xl text-brand-text leading-tight tracking-wider uppercase">
                  WHY CHOOSE<br />AMAL KERAN?
                </h2>
                <div className="w-12 h-0.5 bg-brand-gold mt-2 rounded-full" />
              </div>

              <div className="space-y-5">
                {benefits.map(({ Icon, title, desc }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.08 }}
                    className="flex gap-3.5 items-start group"
                  >
                    <div className="w-10 h-10 rounded-full border border-brand-gold/40 bg-white flex items-center justify-center flex-shrink-0 text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <h3 className="font-serif font-bold text-sm text-brand-text group-hover:text-brand-gold transition-colors">
                        {title}
                      </h3>
                      <p className="text-xs text-brand-muted leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── CENTER COLUMN (4 cols): Arched Portrait Frame & Overlapping Quote Card ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-4 flex flex-col items-center justify-center relative my-4 lg:my-0"
            >
              <div className="relative w-full max-w-[320px] flex flex-col items-center">
                {/* Arched Portrait Frame */}
                <div
                  className="w-full h-[340px] overflow-hidden border-2 border-brand-gold/50 shadow-md bg-brand-cream relative"
                  style={{ borderRadius: '160px 160px 24px 24px' }}
                >
                  <img
                    src="/images/about-portrait.png"
                    alt="Amal Keran Spiritual Practitioner"
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Overlapping Quote Card */}
                <div className="relative -mt-16 w-[92%] bg-white rounded-2xl border border-brand-border p-5 text-center shadow-lg space-y-2 z-20">
                  <p className="font-serif italic text-xs text-brand-text leading-relaxed">
                    “Every reading & ritual is customized for your unique journey.”
                  </p>
                  <p className="font-script text-[#C58A25] text-2xl sm:text-3xl leading-none pt-1">
                    Amal Keran
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── RIGHT COLUMN (4 cols): ABOUT AMAL KERAN & STATS ── */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:col-span-4 space-y-6 text-left flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div>
                  <h2 className="font-cinzel font-bold text-2xl sm:text-3xl text-brand-text tracking-wider uppercase">
                    ABOUT AMAL KERAN
                  </h2>
                  <div className="w-12 h-0.5 bg-brand-gold mt-2 rounded-full" />
                </div>

                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  I am a Mystic and Ritual Practitioner working with the energies of the universe to bring transformation into your life. Through Tarot, Healing, Rituals and Divine Guidance, I help you find clarity, balance and abundance in every aspect of life.
                </p>

                <p className="font-script text-[#C58A25] text-3xl sm:text-4xl leading-none pt-1">
                  Amal Keran
                </p>

                <div className="pt-1">
                  <button
                    onClick={() => navigate('/about')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand-text border border-brand-border font-bold text-xs uppercase tracking-wider rounded-xl hover:border-brand-gold hover:bg-brand-cream transition-all shadow-xs"
                  >
                    <span>KNOW MORE ABOUT ME</span>
                    <ArrowRight className="w-4 h-4 text-brand-gold" />
                  </button>
                </div>
              </div>

              {/* 4 Statistics Grid */}
              <div ref={statsRef} className="pt-6 border-t border-brand-border/60">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  {stats.map(({ value, suffix, label, Icon }) => {
                    const animVal = useCounter(value, statsInView);
                    return (
                      <div key={label} className="space-y-1">
                        <div className="w-8 h-8 mx-auto rounded-full bg-white border border-brand-border/60 flex items-center justify-center text-brand-gold shadow-2xs">
                          <Icon className="w-4 h-4" />
                        </div>
                        <p className="font-cinzel font-bold text-lg sm:text-xl text-brand-text">
                          {animVal}{suffix}
                        </p>
                        <p className="text-[10px] text-brand-muted font-medium leading-tight">{label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};
