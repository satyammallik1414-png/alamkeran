import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Sparkles, ShoppingBag, User, Compass } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate('/book');
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-brand-border px-4 py-2 flex items-center justify-around shadow-luxury">
      <Link
        to="/"
        className={`flex flex-col items-center gap-0.5 py-1 px-3 ${
          location.pathname === '/' ? 'text-brand-gold font-semibold' : 'text-brand-muted hover:text-brand-text'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[10px]">Home</span>
      </Link>

      <Link
        to="/services"
        className={`flex flex-col items-center gap-0.5 py-1 px-3 ${
          location.pathname.startsWith('/services') ? 'text-brand-gold font-semibold' : 'text-brand-muted hover:text-brand-text'
        }`}
      >
        <Compass className="w-5 h-5" />
        <span className="text-[10px]">Services</span>
      </Link>

      {/* Center Highlighted Action: BOOK */}
      <button
        onClick={handleBookClick}
        className="-mt-5 flex flex-col items-center justify-center w-13 h-13 rounded-full bg-gradient-to-tr from-brand-darkgold via-brand-gold to-brand-lightgold text-white shadow-luxury ring-4 ring-white active:scale-95 transition-transform"
        aria-label="Book Session"
      >
        <Sparkles className="w-6 h-6 animate-pulse" />
        <span className="text-[9px] font-bold uppercase tracking-wider -mt-0.5">Book</span>
      </button>

      <Link
        to="/shop"
        className={`flex flex-col items-center gap-0.5 py-1 px-3 ${
          location.pathname.startsWith('/shop') ? 'text-brand-gold font-semibold' : 'text-brand-muted hover:text-brand-text'
        }`}
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="text-[10px]">Shop</span>
      </Link>

      <Link
        to="/about"
        className={`flex flex-col items-center gap-0.5 py-1 px-3 ${
          location.pathname === '/about' ? 'text-brand-gold font-semibold' : 'text-brand-muted hover:text-brand-text'
        }`}
      >
        <User className="w-5 h-5" />
        <span className="text-[10px]">Profile</span>
      </Link>
    </div>
  );
};
