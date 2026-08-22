import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Send, Sparkles, PhoneCall } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

// Clean SVG components for Social Icons
const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.583 9 4.615V8z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
  </svg>
);

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { showToast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      showToast('Thank you for subscribing to Amal Keran spiritual insights!', 'success');
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-brand-mystic text-white pt-16 pb-24 lg:pb-12 border-t border-brand-gold/20 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/images/site-logo.png"
                alt="Amal Keran — Guidance · Energy · Transformation"
                className="h-16 w-auto object-contain drop-shadow-md rounded-xl"
              />
            </Link>
            <p className="text-xs text-white/70 leading-relaxed">
              Awakening hearts and restoring divine balance through ancient wisdom, Tarot insights, distance chakra healing, and consecrated rituals.
            </p>
            <div className="flex items-center gap-3 text-brand-gold pt-2">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-serif italic text-white/80">"Every ritual is customized for your unique journey."</span>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-brand-gold tracking-wide uppercase text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li>
                <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-brand-gold transition-colors">About Amal Keran</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-brand-gold transition-colors">All Services</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-brand-gold transition-colors">Spiritual Shop</Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-brand-gold transition-colors">Book a Session</Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-brand-gold transition-colors">Client Testimonials</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-brand-gold transition-colors">Latest Articles</Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — Contact Details */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-brand-gold tracking-wide uppercase text-xs">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-xs text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <a href="mailto:amalkiran95@gmail.com" className="hover:text-brand-gold transition-colors">
                  amalkiran95@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span>Near White House Clinic, O.T. Road, Balasore</span>
              </li>
            </ul>

            <div className="pt-2">
              <p className="text-[11px] text-white/50 uppercase tracking-wider font-semibold mb-2">Connect with Amal</p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-gold transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-gold transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-brand-gold transition-colors"
                  aria-label="YouTube"
                >
                  <YoutubeIcon />
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-green-600 transition-colors"
                  aria-label="WhatsApp"
                >
                  <PhoneCall className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 4 — Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-base font-semibold text-brand-gold tracking-wide uppercase text-xs">
              Spiritual Newsletter
            </h4>
            <p className="text-xs text-white/70 leading-relaxed">
              Stay connected for spiritual insights, full moon ritual updates & exclusive sacred product offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-brand-gold"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-brand-darkgold transition-all flex items-center justify-center gap-2 shadow-luxury"
              >
                <span>SUBSCRIBE</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} Amal Keran. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
