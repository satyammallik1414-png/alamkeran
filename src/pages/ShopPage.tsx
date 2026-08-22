import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Sparkles, Filter } from 'lucide-react';
import { productsData } from '../data/productsData';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ShopPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  const categories = ['All', 'Crystals', 'Bracelets', 'Pendants', 'Healing Stones', 'Ritual Products', 'Spiritual Accessories'];

  let filtered = productsData.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesQuery = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  if (sortOption === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-12">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Consecrated & Energized Items</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text">Spiritual Products</h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto">
          Carefully curated crystals, sacred Sindoor, raw stones, and bracelets for your spiritual journey.
        </p>

        {/* Filter Controls */}
        <div className="pt-6 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-brand-gold absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-white border border-brand-border rounded-full focus:outline-none focus:border-brand-gold"
            />
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <Filter className="w-4 h-4 text-brand-muted" />
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="px-4 py-2 text-xs bg-white border border-brand-border rounded-full text-brand-text font-medium focus:outline-none focus:border-brand-gold"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all border ${
                selectedCategory === cat
                  ? 'bg-brand-gold text-white border-brand-gold shadow-sm'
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
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-brand-muted">No spiritual products match your filter criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => {
              const inWish = isInWishlist(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl border border-brand-border p-4 shadow-sm hover:shadow-luxury hover:border-brand-gold transition-all duration-300 flex flex-col justify-between group relative"
                >
                  <div>
                    <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-cream mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        onClick={() => toggleWishlist(product)}
                        className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors ${
                          inWish ? 'bg-red-50 text-red-500' : 'bg-white/80 text-brand-muted hover:text-red-500'
                        }`}
                        aria-label="Wishlist"
                      >
                        <Heart className={`w-4 h-4 ${inWish ? 'fill-red-500' : ''}`} />
                      </button>
                    </div>

                    <h3
                      onClick={() => navigate(`/shop/${product.id}`)}
                      className="font-serif font-bold text-brand-text text-base hover:text-brand-gold transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>
                    <p className="text-xs text-brand-muted line-clamp-2 mt-1">{product.shortDesc}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-serif font-bold text-lg text-brand-gold">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-brand-muted line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-brand-border/40 flex gap-2">
                    <button
                      onClick={() => addToCart(product)}
                      className="flex-1 py-2.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-darkgold transition-all flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>ADD TO CART</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
