import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { productsData } from '../../data/productsData';

export const WishlistDrawer: React.FC = () => {
  const { wishlistIds, isWishlistOpen, setIsWishlistOpen, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (!isWishlistOpen) return null;

  const savedProducts = productsData.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex justify-end bg-brand-mystic/60 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-brand-bg h-full shadow-mystic border-l border-brand-border flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-cream/50">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <h3 className="font-serif text-xl font-bold text-brand-text">Your Saved Items</h3>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-2 rounded-full hover:bg-brand-cream text-brand-muted hover:text-brand-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {savedProducts.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <Heart className="w-12 h-12 text-brand-gold/40 mx-auto" />
                <p className="font-serif text-lg font-semibold text-brand-text">No saved items yet</p>
                <p className="text-sm text-brand-muted max-w-xs mx-auto">Click the heart icon on any crystal or product to save it here for later.</p>
              </div>
            ) : (
              savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-4 p-3 bg-white rounded-2xl border border-brand-border shadow-sm items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 rounded-xl object-cover border border-brand-border flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif font-semibold text-brand-text text-sm truncate">{product.name}</p>
                    <p className="text-xs text-brand-gold font-bold mt-1">₹{product.price.toLocaleString('en-IN')}</p>
                    
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => addToCart(product)}
                        className="px-3 py-1 bg-brand-gold text-white text-xs font-semibold rounded-lg hover:bg-brand-darkgold transition-all flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>Move to Cart</span>
                      </button>
                      <button
                        onClick={() => toggleWishlist(product)}
                        className="p-1.5 text-brand-muted hover:text-red-500 transition-colors"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-brand-border bg-brand-cream/30">
            <p className="text-xs text-center text-brand-muted">All products include 100% authenticity guarantee & energization ritual.</p>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
