import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Shield, HeartHandshake, Flame, Compass } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-semibold text-xs uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Mystic • Healer • Astrologer</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-brand-text leading-tight">
              About Amal Keran
            </h1>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed font-normal">
              I am a dedicated Spiritual Advisor, Ritual Practitioner, and Intuitive Healer. My sacred mission is to bridge ancient esoteric traditions with real, practical life transformations.
            </p>

            <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
              Over the past 8+ years, I have conducted over 500+ altar rituals and counseled 1000+ individuals through love blockages, career leaps, financial shifts, and emotional heaviness. Through Tarot intuition, planetary Kundali alignment, chakra energy balancing, and consecrated remedies, I empower you to claim your divine birthright of abundance.
            </p>

            <div className="pt-2">
              <span className="font-serif italic text-3xl text-brand-gold font-bold">Amal Keran</span>
            </div>

            <div className="pt-4">
              <button
                onClick={() => navigate('/book')}
                className="px-8 py-4 bg-brand-gold text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-darkgold transition-all shadow-luxury"
              >
                BOOK A CONSULTATION
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-t-[12rem] rounded-b-3xl overflow-hidden border-2 border-brand-gold/40 shadow-mystic bg-brand-cream p-2">
              <img
                src="/images/portrait.png"
                alt="Amal Keran Spiritual Master"
                className="w-full h-full object-cover rounded-t-[11.5rem] rounded-b-2xl filter contrast-[1.03]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Grid */}
      <section className="bg-brand-cream/60 py-12 border-y border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: '8+ Years', label: 'Spiritual Practice' },
              { num: '500+', label: 'Rituals Performed' },
              { num: '1000+', label: 'Happy Clients' },
              { num: '100%', label: 'Client Satisfaction' },
            ].map((stat, i) => (
              <div key={i} className="p-4 space-y-1">
                <p className="font-serif text-3xl sm:text-4xl font-bold text-brand-gold">{stat.num}</p>
                <p className="text-xs font-semibold text-brand-muted uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Beliefs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-widest text-brand-gold font-bold">Guiding Pillars</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-text">My Core Beliefs</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Honesty & Integrity', desc: 'No false promises. Every reading is rooted in authentic cosmic reality.', icon: Shield },
            { title: 'Spiritual Wisdom', desc: 'Synthesizing ancient Vedic astrology, Tantric altar traditions, and intuition.', icon: Compass },
            { title: 'Positive Transformation', desc: 'Guidance designed to remove blockages and attract tangible progress.', icon: Flame },
            { title: 'Compassion & Care', desc: 'A safe, non-judgmental space for your deepest emotional concerns.', icon: HeartHandshake },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="p-8 bg-white rounded-3xl border border-brand-border shadow-sm space-y-4 text-center hover:border-brand-gold transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-brand-cream border border-brand-gold/30 flex items-center justify-center mx-auto text-brand-gold">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-xl text-brand-text">{item.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quote Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-mystic text-white rounded-4xl p-10 sm:p-16 text-center space-y-4 border border-brand-gold/30 relative shadow-mystic">
          <Sparkles className="w-8 h-8 text-brand-gold mx-auto animate-pulse" />
          <blockquote className="font-serif text-2xl sm:text-3xl font-medium max-w-3xl mx-auto leading-snug italic text-brand-cream">
            “My mission is to guide you with truth and help you create a life filled with peace, happiness and spiritual abundance.”
          </blockquote>
          <p className="text-xs text-brand-gold uppercase tracking-widest font-bold pt-2">— Amal Keran</p>
        </div>
      </section>
    </div>
  );
};
