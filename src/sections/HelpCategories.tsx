import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, Briefcase, Coins, LayoutGrid } from 'lucide-react';

const LotusIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <path d="M12 2c-1.4 2.4-2.5 5.2-2.5 7.5 0 2 1.3 3.5 2.5 3.5s2.5-1.5 2.5-3.5C14.5 7.2 13.4 4.4 12 2zm-5.5 5C5 9 4 11.5 4 13.5 4 16.5 6.5 19 9.5 19c.8 0 1.5-.2 2.2-.5-1-1-1.7-2.4-1.7-4 0-2.2 1-4.5 2.1-7-2.5.5-4.5 2.5-5.6 5zm11 0c-1.1-2.5-3.1-4.5-5.6-5 1.1 2.5 2.1 4.8 2.1 7 0 1.6-.7 3-1.7 4 .7.3 1.4.5 2.2.5 3 0 5.5-2.5 5.5-5.5 0-2-1-4.5-2.5-6z"/>
  </svg>
);

const MeditationIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
    <circle cx="12" cy="4" r="2"/>
    <path d="M17 9.5c-1-.6-2.8-1.5-5-1.5S8 8.9 7 9.5L5.5 11c1.2 1.2 2 3 2 5H9c0-3 1.3-5 3-5s3 2 3 5h1.5c0-2 .8-3.8 2-5L17 9.5zm-8.5 8l.5 2h6l.5-2H8.5z"/>
  </svg>
);

const categories = [
  { key: 'love',     title: 'Love &\nRelationship',  Icon: Heart          },
  { key: 'career',   title: 'Career &\nSuccess',     Icon: Briefcase      },
  { key: 'money',    title: 'Money &\nProsperity',   Icon: Coins          },
  { key: 'health',   title: 'Health &\nHealing',     Icon: LotusIcon      },
  { key: 'spiritual',title: 'Spiritual\nGrowth',     Icon: MeditationIcon },
];

export const HelpCategories: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-[#FAF5EC] py-16 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 space-y-2"
        >
          <h2 className="font-serif font-extrabold text-2xl sm:text-3xl text-brand-text uppercase tracking-tight">
            WHAT CAN I HELP YOU WITH?
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-brand-gold/40" />
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 fill-brand-gold/70">
              <path d="M10 0l1.5 7 6.5-1.5L13 10l5 4-6.5-1L10 20l-1.5-7-6.5 1L6.5 10 2 6l6.5 1.5z"/>
            </svg>
            <div className="h-px w-12 bg-brand-gold/40" />
          </div>
        </motion.div>

        {/* 5 Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-8">
          {categories.map(({ key, title, Icon }, i) => (
            <motion.button
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              onClick={() => navigate('/services')}
              className="group bg-white rounded-2xl border border-brand-border p-6 flex flex-col items-center gap-3 text-center shadow-xs hover:border-brand-gold hover:shadow-md transition-all duration-250"
            >
              <div className="w-12 h-12 rounded-full border border-red-200/80 bg-red-50/30 flex items-center justify-center text-red-500 group-hover:bg-brand-gold group-hover:text-white group-hover:border-brand-gold transition-all duration-200 group-hover:scale-110">
                <Icon />
              </div>
              <span className="text-xs font-bold text-brand-text leading-tight whitespace-pre-line group-hover:text-brand-gold transition-colors">
                {title}
              </span>
              <span className="text-[10px] font-bold text-brand-gold flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="w-2.5 h-2.5" />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Subtitle */}
        <p className="text-center text-xs sm:text-sm text-brand-muted mb-6">
          Choose your area of concern and discover the perfect guidance for you.
        </p>

        {/* CTA Button matching reference image outline button */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 px-7 py-3 bg-white text-brand-text border border-brand-border font-extrabold text-[11px] uppercase tracking-[0.12em] rounded-xl hover:border-brand-gold hover:bg-brand-cream transition-colors shadow-xs"
          >
            <LayoutGrid className="w-4 h-4 text-brand-gold" />
            <span>EXPLORE ALL SERVICES</span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};
