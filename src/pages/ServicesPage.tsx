import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sparkles, Star, Clock } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);

  const categories = ['All', 'Tarot', 'Astrology', 'Healing', 'Rituals', 'Reports'];

  const filteredServices =
    activeCategory === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="pt-24 md:pt-32 pb-20 space-y-12">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Divine Consultation & Healing</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text">My Services</h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto">
          Divine solutions for every aspect of your life — love, career, wealth, emotional balance & spiritual evolution.
        </p>

        {/* Filtering Tabs */}
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                activeCategory === cat
                  ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                  : 'bg-white text-brand-muted border-brand-border hover:bg-brand-cream hover:text-brand-text'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-brand-border overflow-hidden shadow-sm hover:shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-brand-cream">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-darkgold border border-brand-gold/30">
                    {service.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-brand-muted">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-brand-gold" />
                      {service.duration}
                    </span>
                    <span className="flex items-center gap-1 text-brand-gold font-semibold">
                      <Star className="w-3.5 h-3.5 fill-brand-gold" />
                      {service.rating} ({service.reviewsCount})
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-text group-hover:text-brand-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed line-clamp-3">{service.shortDesc}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-brand-border/40 mt-4 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] text-brand-muted uppercase block">Investment</span>
                  <span className="font-serif text-2xl font-bold text-brand-gold">
                    ₹{service.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/services/${service.id}`)}
                    className="px-3.5 py-2.5 bg-white border border-brand-border text-brand-text font-bold text-[11px] uppercase rounded-full hover:bg-brand-cream transition-colors"
                  >
                    DETAILS
                  </button>
                  <button
                    onClick={() => navigate(`/services/${service.id}`)}
                    className="px-4 py-2.5 bg-brand-gold text-white font-bold text-[11px] uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all shadow-sm"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
