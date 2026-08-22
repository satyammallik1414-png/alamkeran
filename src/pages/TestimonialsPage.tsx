import React, { useState } from 'react';
import { Star, CheckCircle2, Sparkles, MessageSquareQuote } from 'lucide-react';
import { testimonialsData } from '../data/testimonialsData';

export const TestimonialsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Tarot', 'Healing', 'Astrology', 'Rituals'];

  const filtered =
    activeCategory === 'All'
      ? testimonialsData
      : testimonialsData.filter((t) => t.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-16">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Client Testimonials & Feedback</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text">
          Real Stories. Real Transformation.
        </h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto">
          Read genuine reviews from devotees and clients across India who transformed their lives through Amal Keran.
        </p>

        {/* Rating Summary Block */}
        <div className="pt-6 max-w-md mx-auto p-6 bg-white rounded-3xl border border-brand-border shadow-luxury flex items-center justify-around">
          <div className="text-center">
            <span className="font-serif text-4xl font-bold text-brand-gold">4.9</span>
            <div className="flex justify-center text-brand-gold mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-brand-gold" />
              ))}
            </div>
            <span className="text-[10px] text-brand-muted uppercase font-bold mt-1 block">Overall Score</span>
          </div>
          <div className="h-10 w-px bg-brand-border" />
          <div className="text-center">
            <span className="font-serif text-4xl font-bold text-brand-text">1,000+</span>
            <span className="text-[10px] text-brand-muted uppercase font-bold mt-2 block">Verified Reviews</span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                  : 'bg-white text-brand-muted border-brand-border hover:bg-brand-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-3xl border border-brand-border shadow-sm space-y-4 flex flex-col justify-between hover:border-brand-gold transition-colors relative"
            >
              <MessageSquareQuote className="w-8 h-8 text-brand-gold/20 absolute top-6 right-6" />
              <div className="space-y-3">
                <div className="flex gap-1 text-brand-gold">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>
                <p className="text-xs text-brand-muted leading-relaxed italic">“{item.review}”</p>
              </div>

              <div className="pt-4 border-t border-brand-border/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={item.avatar} alt={item.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-serif font-bold text-sm text-brand-text">{item.name}</p>
                    <p className="text-[10px] text-brand-muted">{item.service}</p>
                  </div>
                </div>
                {item.verified && (
                  <span className="flex items-center gap-1 text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
