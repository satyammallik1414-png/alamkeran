import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Clock, Calendar, ArrowRight } from 'lucide-react';
import { blogsData } from '../data/blogsData';

export const BlogPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Tarot', 'Astrology', 'Healing', 'Crystals', 'Rituals', 'Spiritual Growth'];

  const featured = blogsData.find((b) => b.featured) || blogsData[0];
  const list = blogsData.filter((b) => selectedCategory === 'All' || b.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-16">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Cosmic Wisdom & Articles</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text">Latest Blog & Insights</h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto">
          Explore articles on Tarot card interpretations, crystal energies, Kundali transits, and ancient ritual practices.
        </p>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                selectedCategory === cat
                  ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                  : 'bg-white text-brand-muted border-brand-border hover:bg-brand-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Banner Article */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          onClick={() => navigate(`/blog/${featured.slug}`)}
          className="bg-white rounded-4xl border border-brand-border overflow-hidden shadow-luxury hover:border-brand-gold transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
        >
          <div className="lg:col-span-7 relative h-72 lg:h-auto overflow-hidden">
            <img src={featured.image} alt={featured.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute top-4 left-4 px-3.5 py-1 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
              FEATURED ARTICLE
            </div>
          </div>
          <div className="lg:col-span-5 p-8 lg:p-12 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-4 text-xs text-brand-muted">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                  {featured.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-brand-gold" />
                  {featured.readTime}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-text group-hover:text-brand-gold transition-colors">
                {featured.title}
              </h2>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed line-clamp-3">
                {featured.excerpt}
              </p>
            </div>
            <div className="pt-4 flex items-center gap-2 text-xs font-bold text-brand-gold">
              <span>READ FULL ARTICLE</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((blog) => (
            <div
              key={blog.slug}
              onClick={() => navigate(`/blog/${blog.slug}`)}
              className="bg-white rounded-3xl border border-brand-border overflow-hidden shadow-sm hover:shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-brand-cream">
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-darkgold border border-brand-gold/30">
                    {blog.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-brand-muted">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-text group-hover:text-brand-gold transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed">{blog.excerpt}</p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-brand-border/40 mt-4 flex items-center justify-between text-xs font-bold text-brand-gold">
                <span>READ ARTICLE</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
