import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AMAL10') {
      setDiscount(0.1);
      setPromoApplied(true);
    } else {
      alert('Invalid promo code. Try "AMAL10" for 10% off!');
    }
  };

  const discountAmount = subtotal * discount;
  const finalTotal = subtotal - discountAmount;

  const handleCheckout = () => {
    setIsCartOpen(false);
    alert('Thank you for shopping with Amal Keran! Your order has been placed in demonstration mode.');
    clearCart();
  };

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
          {/* Drawer Header */}
          <div className="p-6 border-b border-brand-border flex items-center justify-between bg-brand-cream/50">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-5 h-5 text-brand-gold" />
              <h3 className="font-serif text-xl font-bold text-brand-text">Your Cart</h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full hover:bg-brand-cream text-brand-muted hover:text-brand-text transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-12 h-12 text-brand-gold/40 mx-auto" />
                <p className="font-serif text-lg font-semibold text-brand-text">Your cart is empty</p>
                <p className="text-sm text-brand-muted max-w-xs mx-auto">Discover sacred crystals, bracelets, and spiritual accessories to bless your home.</p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                  className="px-6 py-2.5 bg-brand-gold text-white font-medium rounded-full hover:bg-brand-darkgold transition-all text-sm shadow-md"
                >
                  Explore Shop
                </button>
              </div>
            ) : (
              cart.map(({ product, quantity }) => (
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
                    
                    {/* Quantity Selector */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-brand-border rounded-lg bg-brand-cream/50 px-2 py-0.5">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="text-brand-muted hover:text-brand-text"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-semibold px-3">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="text-brand-muted hover:text-brand-text"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-red-400 hover:text-red-600 transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-brand-border bg-brand-cream/30 space-y-4">
              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Promo Code (AMAL10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={promoApplied}
                  className="flex-1 px-3 py-2 text-xs bg-white border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                />
                <button
                  type="submit"
                  disabled={promoApplied}
                  className="px-4 py-2 bg-brand-mystic text-white text-xs font-medium rounded-xl hover:bg-brand-purple transition-all disabled:opacity-50"
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </form>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between text-brand-gold font-medium">
                    <span>Discount (10%)</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-brand-muted text-xs">
                  <span>Shipping</span>
                  <span className="text-green-600 font-semibold">FREE (Special Offer)</span>
                </div>
                <div className="flex justify-between font-serif font-bold text-lg text-brand-text pt-2 border-t border-brand-border">
                  <span>Total</span>
                  <span className="text-brand-gold">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full py-3.5 bg-brand-gold text-white font-bold rounded-xl hover:bg-brand-darkgold transition-all flex items-center justify-center gap-2 shadow-luxury text-sm"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-brand-muted pt-1">
                <ShieldCheck className="w-4 h-4 text-brand-gold" />
                <span>100% Authentic & Consecrated Spiritual Products</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
