import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Calendar, ShoppingBag, Search, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Logo } from '../common/Logo';

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SERVICES', path: '/services' },
    { name: 'SHOP', path: '/shop' },
    { name: 'ABOUT', path: '/about' },
    { name: 'BOOK A SESSION', path: '/book' },
    { name: 'TESTIMONIALS', path: '/testimonials' },
    { name: 'BLOG', path: '/blog' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 flex items-center justify-between h-20 md:h-22">
        {/* Left: Circular Brand Logo */}
        <Logo />

        {/* Center: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[11px] font-bold tracking-[0.08em] transition-colors relative py-1 uppercase whitespace-nowrap ${
                  isActive
                    ? 'text-brand-gold'
                    : 'text-brand-text/80 hover:text-brand-gold'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] bg-brand-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Search, Book Button, Cart */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={onOpenSearch}
            className="p-2 text-brand-text/60 hover:text-brand-gold transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Outlined BOOK A SESSION button — exact match to screenshot */}
          <button
            onClick={() => navigate('/book')}
            className="flex items-center gap-2 px-5 py-2.5 bg-white text-brand-text border border-brand-border rounded-xl hover:border-brand-gold hover:bg-brand-cream transition-all text-[11px] font-bold uppercase tracking-wider shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5 text-brand-gold" />
            <span>BOOK A SESSION</span>
          </button>

          {/* Cart Icon with gold badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-1.5 text-brand-text hover:text-brand-gold transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-brand-gold text-white text-[9px] font-extrabold rounded-full flex items-center justify-center px-0.5 border-2 border-white">
              {cartCount}
            </span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-3">
          <button onClick={() => setIsCartOpen(true)} className="relative p-1.5 text-brand-text" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-brand-gold text-white text-[9px] font-extrabold rounded-full flex items-center justify-center px-0.5 border-2 border-white">
              {cartCount}
            </span>
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-1.5 text-brand-text" aria-label="Menu">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-brand-border px-6 py-5 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block text-sm font-bold uppercase tracking-wider py-1.5 transition-colors ${
                location.pathname === link.path ? 'text-brand-gold' : 'text-brand-text hover:text-brand-gold'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-brand-border">
            <button
              onClick={() => { setIsMobileMenuOpen(false); navigate('/book'); }}
              className="w-full py-3 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-xl"
            >
              BOOK A SESSION
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
