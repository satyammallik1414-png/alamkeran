import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const services = [
  { id: 'spells-casting',          name: 'Spells Casting',                 sub: '30 Min',                  price: '₹3,500', img: '/images/ritual.png' },
  { id: 'tarot-cards-reading',     name: 'Tarot Cards Reading',            sub: 'Audio Session (15 Min)',  price: '₹1,111', img: '/images/tarot.png'  },
  { id: 'seven-chakras-balancing', name: 'Seven Chakras Balancing Ritual', sub: '1 Hr',                    price: '₹3,500', img: '/images/chakra-balancing.png' },
  { id: 'astrology-consultation',  name: 'Astrology Consultation',         sub: '1 Hr',                    price: '₹999',   img: '/images/astrology-wheel.png'  },
  { id: 'aura-report',             name: 'Aura Report',                    sub: '15 Min',                  price: '₹799',   img: '/images/aura-report.png' },
  { id: 'numerology-report',       name: 'Numerology Report',              sub: '1 Hr',                    price: '₹999',   img: '/images/astrology-wheel.png'  },
];

const CARDS_VISIBLE = 6;

export const PopularServices: React.FC = () => {
  const navigate = useNavigate();
  const [startIdx, setStartIdx] = useState(0);

  const maxStart = Math.max(0, services.length - CARDS_VISIBLE);
  const prev = () => setStartIdx(i => Math.max(0, i - 1));
  const next = () => setStartIdx(i => Math.min(maxStart, i + 1));
  const visible = services.slice(startIdx, startIdx + CARDS_VISIBLE);

  return (
    <section className="bg-white py-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-start justify-between mb-8"
        >
          <div>
            <h2 className="font-serif font-extrabold text-2xl md:text-3xl text-brand-text uppercase tracking-tight">
              MOST POPULAR SERVICES
            </h2>
            <div className="flex items-center gap-1 mt-1.5">
              <div className="h-[2.5px] w-10 bg-brand-gold rounded-full" />
              <div className="h-[2.5px] w-4 bg-brand-gold/30 rounded-full" />
            </div>
          </div>
          <button
            onClick={() => navigate('/services')}
            className="text-[10px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1 hover:underline underline-offset-2 mt-1"
          >
            VIEW ALL SERVICES <ArrowRight className="w-3 h-3" />
          </button>
        </motion.div>

        {/* Cards Row + Arrows */}
        <div className="relative">
          {/* Prev Arrow */}
          <button
            onClick={prev}
            disabled={startIdx === 0}
            className="absolute -left-5 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-brand-border shadow-lg flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Next Arrow */}
          <button
            onClick={next}
            disabled={startIdx >= maxStart}
            className="absolute -right-5 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-brand-border shadow-lg flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* 6-column cards grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {visible.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                onClick={() => navigate(`/services/${s.id}`)}
                className="group flex flex-col bg-white border border-brand-border rounded-2xl overflow-hidden shadow-xs hover:border-brand-gold hover:shadow-lg transition-all cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-32 overflow-hidden bg-brand-cream flex-shrink-0">
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                  />
                </div>

                {/* Body */}
                <div className="p-3 text-center flex flex-col flex-1 justify-between">
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-[12px] text-brand-text leading-snug group-hover:text-brand-gold transition-colors line-clamp-2">
                      {s.name}
                    </h3>
                    <p className="text-[9.5px] text-brand-muted font-medium">{s.sub}</p>
                  </div>

                  <div className="pt-3 border-t border-brand-border/40 space-y-2">
                    <p className="font-serif font-black text-sm text-brand-text">{s.price}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/services/${s.id}`); }}
                      className="w-full py-1.5 border border-brand-gold/60 text-brand-darkgold font-bold text-[9.5px] uppercase tracking-wider rounded-lg hover:bg-brand-gold hover:text-white hover:border-brand-gold transition-colors"
                    >
                      BOOK NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-7">
          <div className="w-6 h-2 bg-brand-gold rounded-full" />
          <div className="w-2 h-2 bg-brand-border rounded-full" />
          <div className="w-2 h-2 bg-brand-border rounded-full" />
        </div>

      </div>
    </section>
  );
};
