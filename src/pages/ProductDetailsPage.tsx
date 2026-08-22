import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, CheckCircle2, ArrowLeft, Plus, Minus, Sparkles } from 'lucide-react';
import { productsData } from '../data/productsData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const product = productsData.find((p) => p.id === id) || productsData[0];
  const inWish = isInWishlist(product.id);

  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'benefits' | 'use' | 'care'>('desc');

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setIsCartOpen(true);
  };

  const relatedProducts = productsData.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-muted hover:text-brand-gold transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Spiritual Shop</span>
        </Link>
      </div>

      {/* Main Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery Image Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-brand-border bg-white p-4 shadow-sm">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-2xl" />
              <button
                onClick={() => toggleWishlist(product)}
                className={`absolute top-6 right-6 p-3 rounded-full backdrop-blur-md transition-colors ${
                  inWish ? 'bg-red-50 text-red-500' : 'bg-white/80 text-brand-muted hover:text-red-500'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-5 h-5 ${inWish ? 'fill-red-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Product Summary Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="px-3.5 py-1 bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-bold text-[11px] uppercase tracking-wider rounded-full">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-text mt-2">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mt-3">
                <div className="flex text-brand-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-gold" />
                  ))}
                </div>
                <span className="text-xs text-brand-muted font-semibold">
                  {product.rating} ({product.reviewsCount} reviews)
                </span>
                <span className="text-xs text-green-600 font-bold bg-green-50 px-2.5 py-0.5 rounded-full border border-green-200">
                  In Stock & Consecrated
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-serif text-3xl font-bold text-brand-gold">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-brand-muted line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-sm text-brand-muted leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Product Highlights */}
            <div className="grid grid-cols-2 gap-3 p-4 bg-brand-cream/40 rounded-2xl border border-brand-border text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>100% Natural & Original</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Energized & Cleansed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Perfect for Meditation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>Gift-ready Packaging</span>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-brand-muted uppercase">Quantity:</span>
                <div className="flex items-center border border-brand-border rounded-xl bg-white px-3 py-1.5">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-1 text-brand-muted hover:text-brand-text">
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 font-bold text-sm">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-1 text-brand-muted hover:text-brand-text">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 py-3.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-darkgold transition-all shadow-luxury flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-3.5 bg-brand-mystic text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-purple transition-all shadow-luxury"
                >
                  BUY NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-border pt-12 space-y-8">
        <div className="flex border-b border-brand-border gap-6">
          {[
            { id: 'desc', label: 'Description' },
            { id: 'benefits', label: 'Spiritual Benefits' },
            { id: 'use', label: 'How to Use' },
            { id: 'care', label: 'Care Instructions' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all relative ${
                activeTab === tab.id
                  ? 'text-brand-gold'
                  : 'text-brand-muted hover:text-brand-text'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full" />
              )}
            </button>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-brand-border text-sm leading-relaxed text-brand-muted space-y-4">
          {activeTab === 'desc' && <p>{product.description}</p>}
          {activeTab === 'benefits' && (
            <ul className="space-y-2">
              {product.benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-2 text-brand-text font-medium">
                  <Sparkles className="w-4 h-4 text-brand-gold flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {activeTab === 'use' && <p>{product.howToUse}</p>}
          {activeTab === 'care' && <p>{product.careInstructions}</p>}
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <h2 className="font-serif text-2xl font-bold text-brand-text">Related Spiritual Products</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((rel) => (
            <div
              key={rel.id}
              onClick={() => navigate(`/shop/${rel.id}`)}
              className="bg-white p-4 rounded-3xl border border-brand-border shadow-sm hover:border-brand-gold cursor-pointer space-y-3"
            >
              <img src={rel.image} alt={rel.name} className="w-full h-40 object-cover rounded-2xl" />
              <p className="font-serif font-bold text-brand-text text-sm">{rel.name}</p>
              <p className="font-serif font-bold text-brand-gold">₹{rel.price.toLocaleString('en-IN')}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
