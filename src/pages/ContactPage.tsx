import React, { useState } from 'react';
import { Mail, MapPin, PhoneCall, Send, Sparkles } from 'lucide-react';
import { useToast } from '../context/ToastContext';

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

export const ContactPage: React.FC = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Your message has been sent to Amal Keran! We will respond shortly.', 'success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-16">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>Sacred Guidance Inquiry</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text">Get In Touch</h1>
        <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto">
          We are here to help you. Reach out for session inquiries, custom ritual bookings, or spiritual guidance.
        </p>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-brand-border shadow-luxury">
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-bold text-brand-text">Contact Information</h2>
              <p className="text-xs text-brand-muted leading-relaxed">
                Connect directly with Amal Keran and team via email, WhatsApp or personal consultation.
              </p>
            </div>

            <div className="space-y-6 text-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-brand-text text-xs uppercase tracking-wider">Call / WhatsApp</p>
                  <p className="text-brand-muted mt-0.5 text-xs">+91 98765 43210 (Mon-Sat 10am - 8pm)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-brand-text text-xs uppercase tracking-wider">Email Us</p>
                  <a href="mailto:amalkiran95@gmail.com" className="text-brand-gold font-semibold hover:underline text-xs block mt-0.5">
                    amalkiran95@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand-cream border border-brand-gold/30 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-brand-text text-xs uppercase tracking-wider">Office Address</p>
                  <p className="text-brand-muted text-xs leading-relaxed mt-0.5">
                    Near White House Clinic, O.T. Road, Balasore
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-brand-border/60">
              <p className="text-xs font-bold text-brand-muted uppercase mb-3">Follow Amal Keran</p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-cream border border-brand-border text-brand-text hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-cream border border-brand-border text-brand-text hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-cream border border-brand-border text-brand-text hover:bg-brand-gold hover:text-white transition-colors flex items-center justify-center"
                  aria-label="YouTube"
                >
                  <YoutubeIcon />
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-brand-cream border border-brand-border text-brand-text hover:bg-green-600 hover:text-white transition-colors flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  <PhoneCall className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-brand-border shadow-luxury">
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-brand-text">Send Us a Message</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tarot Reading Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Message</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can Amal Keran help you?"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-brand-gold text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:bg-brand-darkgold transition-all shadow-luxury flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Graphic Mockup */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-brand-border shadow-sm bg-brand-cream flex items-center justify-center text-center p-6">
          <div className="space-y-3 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-brand-gold text-white flex items-center justify-center mx-auto shadow-luxury">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-xl text-brand-text">Balasore Sanctuary Office</h3>
            <p className="text-xs text-brand-muted">
              Near White House Clinic, O.T. Road, Balasore, Odisha
            </p>
            <span className="inline-block px-4 py-1 bg-white border border-brand-border rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-gold">
              Personal Visits By Appointment Only
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
