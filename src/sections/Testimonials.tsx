import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Target, Sparkles, Zap } from 'lucide-react';
import { testimonialsData } from '../data/testimonialsData';

const trustIcons = [
  { Icon: Target,   label: 'Accurate\nReadings'         },
  { Icon: Sparkles, label: 'Life Changing\nGuidance'     },
  { Icon: Zap,      label: 'Positive\nEnergy'           },
];

export const Testimonials: React.FC = () => {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const maxPage = Math.floor((testimonialsData.length - 1) / perPage);
  const visible = testimonialsData.slice(page * perPage, page * perPage + perPage);

  const prev = () => setPage(p => Math.max(0, p - 1));
  const next = () => setPage(p => Math.min(maxPage, p + 1));

  return (
    <section className="bg-white py-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 space-y-2"
        >
          <h2 className="font-serif font-black text-2xl md:text-3xl text-brand-text uppercase tracking-tight">
            WHAT CLIENTS SAY
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-brand-gold/40" />
            <svg viewBox="0 0 20 20" className="w-4 h-4 fill-brand-gold/70">
              <path d="M10 0l1.5 7 6.5-1.5L13 10l5 4-6.5-1L10 20l-1.5-7-6.5 1L6.5 10 2 6l6.5 1.5z"/>
            </svg>
            <div className="h-px w-12 bg-brand-gold/40" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">

          {/* 3 Testimonial cards */}
          <div className="lg:col-span-3 relative">
            {/* Nav arrows */}
            <button
              onClick={prev}
              disabled={page === 0}
              className="absolute -left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-brand-border shadow-md flex items-center justify-center hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              disabled={page >= maxPage}
              className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white border border-brand-border shadow-md flex items-center justify-center hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visible.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-white border border-brand-border rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-brand-gold/50 transition-all space-y-3"
                >
                  {/* Avatar + Name */}
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-brand-border"
                    />
                    <div>
                      <p className="font-serif font-bold text-[12px] text-brand-text">{t.name}</p>
                      <p className="text-[9px] text-brand-muted">{t.service}</p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`w-3.5 h-3.5 ${si < t.rating ? 'fill-brand-gold text-brand-gold' : 'text-brand-border'}`} />
                    ))}
                  </div>

                  {/* Review */}
                  <p className="text-[11px] text-brand-muted leading-relaxed line-clamp-4">
                    "{t.review}"
                  </p>

                  {/* Name */}
                  <p className="text-[11px] font-bold text-brand-text">— {t.name}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Trust Icons */}
          <div className="flex flex-row lg:flex-col items-center lg:items-start justify-center gap-5 lg:gap-6 pt-4 lg:pt-8">
            {trustIcons.map(({ Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full border border-brand-gold/30 bg-brand-gold/5 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-brand-gold" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-brand-text leading-tight whitespace-pre-line">{label}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
