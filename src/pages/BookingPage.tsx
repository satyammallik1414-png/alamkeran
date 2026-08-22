import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { servicesData } from '../data/servicesData';
import { useToast } from '../context/ToastContext';

export const BookingPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const {
    booking,
    setService,
    setDateTime,
    setUserDetails,
    setPaymentMethod,
    nextStep,
    prevStep,
    confirmBooking,
    resetBooking,
  } = useBooking();

  const timeSlots = ['10:00 AM', '12:00 PM', '4:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'];

  const steps = [
    { num: 1, title: 'Service' },
    { num: 2, title: 'Date & Time' },
    { num: 3, title: 'Details' },
    { num: 4, title: 'Payment' },
  ];

  // Helper for dates starting today + next 7 days
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      full: d.toISOString().split('T')[0],
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  const handleConfirmPay = (e: React.FormEvent) => {
    e.preventDefault();
    confirmBooking();
    showToast('Booking confirmed successfully!', 'success');
  };

  if (booking.isConfirmed) {
    return (
      <div className="pt-24 md:pt-32 pb-24 max-w-2xl mx-auto px-4 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto border-4 border-white shadow-luxury">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="font-serif text-3xl font-bold text-brand-text">Booking Confirmed!</h1>
        <p className="text-sm text-brand-muted">
          Your spiritual consultation slot with Amal Keran has been reserved.
        </p>

        <div className="bg-white p-6 rounded-3xl border border-brand-border shadow-sm text-left space-y-3">
          <div className="flex justify-between text-xs pb-3 border-b border-brand-border">
            <span className="text-brand-muted">Reference No:</span>
            <span className="font-mono font-bold text-brand-gold">{booking.bookingRef}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-brand-muted">Service:</span>
            <span className="font-bold text-brand-text">{booking.service?.title}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-brand-muted">Date & Time:</span>
            <span className="font-semibold text-brand-text">{booking.date} at {booking.timeSlot}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-brand-muted">Client Name:</span>
            <span className="font-semibold text-brand-text">{booking.fullName}</span>
          </div>
          <div className="flex justify-between text-xs pt-3 border-t border-brand-border font-serif font-bold text-sm">
            <span>Total Paid:</span>
            <span className="text-brand-gold">₹{booking.service?.price.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={() => {
              resetBooking();
              navigate('/');
            }}
            className="px-8 py-3.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all"
          >
            GO TO HOME
          </button>
          <button
            onClick={() => {
              resetBooking();
              navigate('/services');
            }}
            className="px-8 py-3.5 bg-white border border-brand-border text-brand-text font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-cream transition-all"
          >
            BOOK ANOTHER SESSION
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand-text">Book a Session</h1>
        <p className="text-xs sm:text-sm text-brand-muted">
          Select your service, choose a date & time slot, and reserve your guidance session.
        </p>
      </div>

      {/* Multi-step progress bar */}
      <div className="flex items-center justify-between relative max-w-xl mx-auto">
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-brand-border -translate-y-1/2 z-0" />
        {steps.map((step) => {
          const isCompleted = booking.currentStep > step.num;
          const isActive = booking.currentStep === step.num;
          return (
            <div key={step.num} className="relative z-10 flex flex-col items-center gap-1 bg-brand-bg px-2">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                  isCompleted
                    ? 'bg-brand-gold text-white'
                    : isActive
                    ? 'bg-brand-mystic text-white ring-4 ring-brand-gold/30'
                    : 'bg-white text-brand-muted border border-brand-border'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.num}
              </div>
              <span className={`text-[10px] uppercase tracking-wider font-semibold ${isActive ? 'text-brand-gold' : 'text-brand-muted'}`}>
                {step.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="bg-white p-6 sm:p-10 rounded-3xl border border-brand-border shadow-luxury">
        {/* Step 1: Select Service */}
        {booking.currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-text">Step 1 — Select Service</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {servicesData.map((s) => {
                const isSelected = booking.service?.id === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setService(s)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center ${
                      isSelected
                        ? 'border-brand-gold bg-brand-cream/60 shadow-md ring-2 ring-brand-gold/20'
                        : 'border-brand-border hover:border-brand-gold/50 bg-white'
                    }`}
                  >
                    <img src={s.image} alt={s.title} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="font-serif font-bold text-brand-text text-sm">{s.title}</p>
                      <p className="text-xs text-brand-muted">{s.duration} • {s.category}</p>
                      <p className="font-serif font-bold text-brand-gold text-sm mt-1">
                        ₹{s.price.toLocaleString('en-IN')}
                      </p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-brand-gold flex-shrink-0" />}
                  </div>
                );
              })}
            </div>
            <div className="flex justify-end pt-4">
              <button
                disabled={!booking.service}
                onClick={nextStep}
                className="px-8 py-3 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <span>CONTINUE TO DATE & TIME</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {booking.currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-text">Step 2 — Date & Time</h2>

            <div>
              <p className="text-xs font-bold text-brand-muted uppercase mb-3">Select Consultation Date</p>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                {availableDates.map((d) => {
                  const isSelected = booking.date === d.full;
                  return (
                    <button
                      key={d.full}
                      type="button"
                      onClick={() => setDateTime(d.full, booking.timeSlot)}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        isSelected
                          ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                          : 'bg-white border-brand-border text-brand-text hover:bg-brand-cream'
                      }`}
                    >
                      <span className="text-[10px] uppercase font-semibold block">{d.dayName}</span>
                      <span className="font-serif text-lg font-bold block">{d.dayNum}</span>
                      <span className="text-[9px] block opacity-80">{d.month}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-muted uppercase mb-3">Select Time Slot</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {timeSlots.map((slot) => {
                  const isSelected = booking.timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setDateTime(booking.date, slot)}
                      className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                        isSelected
                          ? 'bg-brand-mystic text-white border-brand-mystic shadow-md'
                          : 'bg-white border-brand-border text-brand-text hover:bg-brand-cream'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={prevStep}
                className="px-6 py-3 border border-brand-border text-brand-text font-bold text-xs uppercase rounded-full hover:bg-brand-cream"
              >
                BACK
              </button>
              <button
                disabled={!booking.date || !booking.timeSlot}
                onClick={nextStep}
                className="px-8 py-3 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <span>CONTINUE TO DETAILS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Your Details */}
        {booking.currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-text">Step 3 — Your Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={booking.fullName}
                  onChange={(e) => setUserDetails({ fullName: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={booking.email}
                  onChange={(e) => setUserDetails({ email: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Phone / WhatsApp Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={booking.phone}
                  onChange={(e) => setUserDetails({ phone: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Communication Method</label>
                <select
                  value={booking.communicationMethod}
                  onChange={(e) => setUserDetails({ communicationMethod: e.target.value as any })}
                  className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
                >
                  <option value="Audio Call">Audio Call</option>
                  <option value="WhatsApp">WhatsApp Audio/Text</option>
                  <option value="Zoom">Zoom Video Call</option>
                  <option value="Personal Visit">Personal Visit (Balasore Office)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-brand-muted uppercase block mb-1">Your Primary Concern / Questions</label>
              <textarea
                rows={3}
                placeholder="Briefly describe what guidance or solution you are seeking..."
                value={booking.concern}
                onChange={(e) => setUserDetails({ concern: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-brand-cream/40 border border-brand-border rounded-xl focus:outline-none focus:border-brand-gold"
              />
            </div>

            <div className="flex justify-between pt-4">
              <button
                onClick={prevStep}
                className="px-6 py-3 border border-brand-border text-brand-text font-bold text-xs uppercase rounded-full hover:bg-brand-cream"
              >
                BACK
              </button>
              <button
                disabled={!booking.fullName || !booking.email || !booking.phone}
                onClick={nextStep}
                className="px-8 py-3 bg-brand-gold text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-brand-darkgold transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <span>CONTINUE TO PAYMENT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Payment UI */}
        {booking.currentStep === 4 && (
          <form onSubmit={handleConfirmPay} className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-brand-text">Step 4 — Order Summary & Payment</h2>

            <div className="p-6 bg-brand-cream/50 rounded-2xl border border-brand-border space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-brand-muted">Selected Service:</span>
                <span className="font-bold text-brand-text">{booking.service?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Date & Slot:</span>
                <span className="font-semibold text-brand-text">{booking.date} at {booking.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Client Name:</span>
                <span className="font-semibold text-brand-text">{booking.fullName} ({booking.phone})</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-brand-border font-serif text-lg font-bold text-brand-text">
                <span>Total Payable:</span>
                <span className="text-brand-gold">₹{booking.service?.price.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-brand-muted uppercase mb-3">Select Payment Method (Demo UI)</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['UPI', 'GPay', 'PhonePe', 'Card', 'NetBanking'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method as any)}
                    className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all ${
                      booking.paymentMethod === method
                        ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                        : 'bg-white border-brand-border text-brand-text hover:bg-brand-cream'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button
                type="button"
                onClick={prevStep}
                className="px-6 py-3 border border-brand-border text-brand-text font-bold text-xs uppercase rounded-full hover:bg-brand-cream"
              >
                BACK
              </button>
              <button
                type="submit"
                className="px-10 py-3.5 bg-brand-gold text-white font-bold text-xs uppercase tracking-widest rounded-full hover:bg-brand-darkgold transition-all shadow-luxury"
              >
                PAY ₹{booking.service?.price.toLocaleString('en-IN')} & CONFIRM
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
