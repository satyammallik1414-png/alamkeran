import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, Clock, CheckCircle2, ShieldCheck, Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { useBooking } from '../context/BookingContext';

export const ServiceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setService, goToStep } = useBooking();

  const service = servicesData.find((s) => s.id === id) || servicesData[1];

  const handleBookNow = () => {
    setService(service);
    goToStep(2);
    navigate('/book');
  };

  const relatedServices = servicesData.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="pt-24 md:pt-32 pb-24 space-y-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/services" className="inline-flex items-center gap-2 text-xs font-semibold text-brand-muted hover:text-brand-gold transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Services</span>
        </Link>
      </div>

      {/* Service Hero Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content Column */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 bg-brand-cream border border-brand-gold/30 text-brand-darkgold font-bold text-[11px] uppercase tracking-wider rounded-full">
                  {service.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-brand-gold font-semibold">
                  <Star className="w-4 h-4 fill-brand-gold" />
                  {service.rating} ({service.reviewsCount} verified reviews)
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-text leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-brand-muted leading-relaxed">
                {service.fullDesc}
              </p>
            </div>

            {/* Quick Session Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 p-6 bg-brand-cream/50 rounded-3xl border border-brand-border">
              <div>
                <span className="text-[10px] uppercase text-brand-muted font-bold block">Duration</span>
                <span className="font-serif font-bold text-base text-brand-text flex items-center gap-1.5 mt-0.5">
                  <Clock className="w-4 h-4 text-brand-gold" />
                  {service.duration}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-brand-muted font-bold block">Session Format</span>
                <span className="font-serif font-bold text-base text-brand-text mt-0.5 block">
                  {service.sessionType || 'Personal Session'}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-brand-muted font-bold block">Privacy</span>
                <span className="font-serif font-bold text-base text-brand-gold mt-0.5 block">
                  100% Confidential
                </span>
              </div>
            </div>

            {/* What You Will Get */}
            <div className="space-y-6 bg-white p-8 rounded-3xl border border-brand-border shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-brand-text">What You Will Get</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.whatYouWillGet.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-brand-text leading-relaxed">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How It Works (4 Steps) */}
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-bold text-brand-text">How It Works</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {service.howItWorks.map((step) => (
                  <div key={step.step} className="p-6 bg-white rounded-3xl border border-brand-border space-y-2 relative shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-brand-gold text-white font-bold flex items-center justify-center text-xs">
                      {step.step}
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brand-text">{step.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar Booking Card */}
          <div className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white p-8 rounded-3xl border-2 border-brand-gold/50 shadow-luxury space-y-6 text-center">
              <div className="relative h-48 rounded-2xl overflow-hidden mb-4 border border-brand-border">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>

              <div>
                <span className="text-xs text-brand-muted uppercase tracking-wider block">Investment</span>
                <span className="font-serif text-4xl font-bold text-brand-gold">
                  ₹{service.price.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                onClick={handleBookNow}
                className="w-full py-4 bg-brand-gold text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-darkgold transition-all shadow-luxury hover:scale-105 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>BOOK THIS SESSION</span>
              </button>

              <div className="pt-2 text-xs text-brand-muted space-y-2 border-t border-brand-border/40">
                <div className="flex items-center justify-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-gold" />
                  <span>Instant Confirmation & Private Slot</span>
                </div>
                <p className="text-[11px] text-brand-muted">Available slots today & tomorrow</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-brand-border pt-16 space-y-8">
        <h2 className="font-serif text-2xl font-bold text-brand-text">Other Popular Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedServices.map((rel) => (
            <div key={rel.id} className="bg-white p-6 rounded-3xl border border-brand-border space-y-4 hover:border-brand-gold transition-colors">
              <img src={rel.image} alt={rel.title} className="w-full h-40 object-cover rounded-2xl" />
              <div>
                <h3 className="font-serif font-bold text-lg text-brand-text">{rel.title}</h3>
                <p className="text-xs text-brand-muted line-clamp-2 mt-1">{rel.shortDesc}</p>
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="font-serif font-bold text-brand-gold">₹{rel.price.toLocaleString('en-IN')}</span>
                <Link to={`/services/${rel.id}`} className="text-xs font-bold text-brand-text hover:text-brand-gold flex items-center gap-1">
                  View <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
