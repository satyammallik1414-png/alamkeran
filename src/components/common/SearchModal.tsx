import React, { useState } from 'react';
import { Search, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { servicesData } from '../../data/servicesData';
import { productsData } from '../../data/productsData';
import { blogsData } from '../../data/blogsData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!isOpen) return null;

  const filteredServices = query.trim()
    ? servicesData.filter((s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.shortDesc.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredProducts = query.trim()
    ? productsData.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.shortDesc.toLowerCase().includes(query.toLowerCase()))
    : [];

  const filteredBlogs = query.trim()
    ? blogsData.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase()))
    : [];

  const hasResults = filteredServices.length > 0 || filteredProducts.length > 0 || filteredBlogs.length > 0;

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-start justify-center pt-16 md:pt-24 px-4 bg-brand-mystic/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl bg-brand-bg rounded-3xl shadow-mystic border border-brand-border overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 md:p-6 border-b border-brand-border flex items-center gap-3">
            <Search className="w-5 h-5 text-brand-gold flex-shrink-0" />
            <input
              type="text"
              placeholder="Search services, crystals, rituals, or blog articles..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
              className="w-full bg-transparent text-brand-text placeholder-brand-muted focus:outline-none text-base md:text-lg"
            />
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-brand-cream text-brand-muted hover:text-brand-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-[60vh] overflow-y-auto p-4 md:p-6 space-y-6">
            {!query.trim() && (
              <div className="text-center py-8">
                <Sparkles className="w-8 h-8 text-brand-gold mx-auto mb-3 animate-pulse" />
                <p className="text-sm text-brand-muted font-medium">Try searching for: <span className="text-brand-gold cursor-pointer hover:underline" onClick={() => setQuery('Tarot')}>Tarot</span>, <span className="text-brand-gold cursor-pointer hover:underline" onClick={() => setQuery('Pyrite')}>Pyrite</span>, <span className="text-brand-gold cursor-pointer hover:underline" onClick={() => setQuery('Chakra')}>Chakra</span>, or <span className="text-brand-gold cursor-pointer hover:underline" onClick={() => setQuery('Spell')}>Spell</span></p>
              </div>
            )}

            {query.trim() && !hasResults && (
              <div className="text-center py-10">
                <p className="text-brand-muted">No spiritual results found for "{query}".</p>
              </div>
            )}

            {filteredServices.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider text-brand-gold font-bold mb-3">Services</h4>
                <div className="space-y-2">
                  {filteredServices.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => handleNavigate(`/services/${service.id}`)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-cream cursor-pointer transition-colors border border-transparent hover:border-brand-border"
                    >
                      <div className="flex items-center gap-3">
                        <img src={service.image} alt={service.title} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-serif font-semibold text-brand-text text-sm">{service.title}</p>
                          <p className="text-xs text-brand-muted">{service.duration} • ₹{service.price.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-brand-gold" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredProducts.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider text-brand-gold font-bold mb-3">Spiritual Products</h4>
                <div className="space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleNavigate(`/shop/${product.id}`)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-cream cursor-pointer transition-colors border border-transparent hover:border-brand-border"
                    >
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-serif font-semibold text-brand-text text-sm">{product.name}</p>
                          <p className="text-xs text-brand-muted">{product.category} • ₹{product.price.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-brand-gold" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {filteredBlogs.length > 0 && (
              <div>
                <h4 className="text-xs uppercase tracking-wider text-brand-gold font-bold mb-3">Articles & Insights</h4>
                <div className="space-y-2">
                  {filteredBlogs.map((blog) => (
                    <div
                      key={blog.slug}
                      onClick={() => handleNavigate(`/blog/${blog.slug}`)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-brand-cream cursor-pointer transition-colors border border-transparent hover:border-brand-border"
                    >
                      <div>
                        <p className="font-serif font-semibold text-brand-text text-sm">{blog.title}</p>
                        <p className="text-xs text-brand-muted">{blog.category} • {blog.readTime}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-brand-gold" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
