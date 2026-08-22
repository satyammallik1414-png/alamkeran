import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, ShoppingCart, Eye, Sparkles, HandHeart, Shield, Gift } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import type { Product } from '../data/productsData';

/* Inline product data for homepage — uses same Product shape as productsData */
const products: Product[] = [
  {
    id: 'rose-quartz-crystal', name: 'Rose Quartz Crystal', category: 'Crystals', price: 999, originalPrice: 1499,
    rating: 4.9, reviewsCount: 148, image: '/images/rose-quartz.png', gallery: ['/images/rose-quartz.png'], inStock: true, isBestseller: true,
    shortDesc: 'Crystal for unconditional love.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'pyrite-cluster', name: 'Pyrite Cluster', category: 'Crystals', price: 899,
    rating: 4.8, reviewsCount: 92, image: '/images/pyrite.png', gallery: ['/images/pyrite.png'], inStock: true,
    shortDesc: 'Abundance magnet.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'kaamya-sindoor', name: 'Kaamya Sindoor', category: 'Ritual Products', price: 3500,
    rating: 5, reviewsCount: 67, image: '/images/ritual.png', gallery: ['/images/ritual.png'], inStock: true,
    shortDesc: 'Sacred ritual sindoor.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'black-tourmaline', name: 'Black Tourmaline Raw Stones', category: 'Healing Stones', price: 1250,
    rating: 4.8, reviewsCount: 54, image: '/images/black-tourmaline.png', gallery: ['/images/black-tourmaline.png'], inStock: true,
    shortDesc: 'Protection stone.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'pyrite-frame', name: 'Pyrite Frame', category: 'Spiritual Accessories', price: 1250,
    rating: 4.7, reviewsCount: 38, image: '/images/pyrite.png', gallery: ['/images/pyrite.png'], inStock: true,
    shortDesc: 'Decorative pyrite.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'hematite-bracelet', name: 'Hematite Bracelet', category: 'Bracelets', price: 1200,
    rating: 4.9, reviewsCount: 71, image: '/images/hematite-bracelet.png', gallery: ['/images/hematite-bracelet.png'], inStock: true,
    shortDesc: 'Grounding bracelet.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'pyrite-pendant', name: 'Pyrite Pendant', category: 'Pendants', price: 899,
    rating: 4.6, reviewsCount: 42, image: '/images/pyrite.png', gallery: ['/images/pyrite.png'], inStock: true,
    shortDesc: 'Wealth pendant.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
  {
    id: 'lapis-lazuli-bracelet', name: 'Lapis Lazuli Bracelet', category: 'Bracelets', price: 999,
    rating: 4.8, reviewsCount: 55, image: '/images/lapis-bracelet.png', gallery: ['/images/lapis-bracelet.png'], inStock: true,
    shortDesc: 'Wisdom bracelet.', description: '', benefits: [], howToUse: '', careInstructions: '',
  },
];

const trustBenefits = [
  { Icon: Sparkles,  label: '100% Original\n& Natural' },
  { Icon: Sparkles,  label: 'Energized &\nCleansed' },
  { Icon: HandHeart, label: 'Handpicked\nwith Care' },
  { Icon: Shield,    label: 'Secure Packaging\n& Shipping' },
  { Icon: Gift,      label: 'Perfect for Gifting\n& Personal Use' },
];

const VISIBLE = 8;

export const ProductCollection: React.FC = () => {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [startIdx, setStartIdx] = useState(0);

  const maxStart = Math.max(0, products.length - VISIBLE);
  const prev = () => setStartIdx(i => Math.max(0, i - 1));
  const next = () => setStartIdx(i => Math.min(maxStart, i + 1));
  const visible = products.slice(startIdx, startIdx + VISIBLE);

  return (
    <section className="bg-[#FFFDF9] py-14">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-start justify-between mb-8"
        >
          <div>
            <h2 className="font-serif font-black text-2xl md:text-3xl text-brand-text uppercase tracking-tight">
              EXPLORE THE COLLECTION
            </h2>
            <p className="text-[12px] text-brand-muted mt-1.5 max-w-md">
              Sacred crystals, healing stones and spiritual products for your journey.
            </p>
          </div>
          <button
            onClick={() => navigate('/shop')}
            className="text-[10px] font-bold text-brand-gold uppercase tracking-wider flex items-center gap-1 hover:underline underline-offset-2 mt-1"
          >
            VIEW ALL PRODUCTS <ArrowRight className="w-3 h-3" />
          </button>
        </motion.div>

        {/* Products Row */}
        <div className="relative mb-10">
          <button
            onClick={prev}
            disabled={startIdx === 0}
            className="absolute -left-5 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-brand-border shadow-lg flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            disabled={startIdx >= maxStart}
            className="absolute -right-5 top-[40%] -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white border border-brand-border shadow-lg flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white hover:border-brand-gold disabled:opacity-30 disabled:pointer-events-none transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group relative flex flex-col bg-white border border-brand-border rounded-2xl overflow-hidden shadow-xs hover:border-brand-gold hover:shadow-lg transition-all"
              >
                {/* Image */}
                <div className="relative h-28 overflow-hidden bg-brand-cream">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                  />
                  {/* Wishlist */}
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleWishlist(p); }}
                    className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-xs hover:bg-brand-gold/10 transition-colors z-10"
                  >
                    <Heart className={`w-3 h-3 ${isInWishlist(p.id) ? 'fill-red-500 text-red-500' : 'text-brand-muted'}`} />
                  </button>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                    <button
                      onClick={() => navigate(`/shop/${p.id}`)}
                      className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart(p); }}
                      className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-brand-text hover:bg-brand-gold hover:text-white transition-colors"
                    >
                      <ShoppingCart className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-2.5 text-center">
                  <h3 className="font-serif font-bold text-[10.5px] text-brand-text leading-tight line-clamp-1 group-hover:text-brand-gold transition-colors">
                    {p.name}
                  </h3>
                  <p className="font-serif font-black text-[12px] text-brand-text mt-1">
                    ₹{p.price.toLocaleString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Product Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 bg-white rounded-2xl border border-brand-border shadow-sm px-6 py-5"
        >
          {trustBenefits.map(({ Icon, label }) => (
            <div key={label} className="flex items-center justify-center gap-2">
              <div className="w-8 h-8 rounded-full border border-brand-border bg-brand-cream/50 flex items-center justify-center flex-shrink-0">
                <Icon className="w-3.5 h-3.5 text-brand-gold" />
              </div>
              <p className="text-[10px] font-bold text-brand-text leading-tight whitespace-pre-line">{label}</p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
