import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Service } from '../data/servicesData';

export interface BookingState {
  service: Service | null;
  date: string;
  timeSlot: string;
  fullName: string;
  email: string;
  phone: string;
  concern: string;
  communicationMethod: 'WhatsApp' | 'Audio Call' | 'Zoom' | 'Personal Visit';
  paymentMethod: 'UPI' | 'GPay' | 'PhonePe' | 'Card' | 'NetBanking';
  bookingRef: string;
  currentStep: number;
  isConfirmed: boolean;
}

interface BookingContextType {
  booking: BookingState;
  setService: (service: Service) => void;
  setDateTime: (date: string, timeSlot: string) => void;
  setUserDetails: (details: Partial<BookingState>) => void;
  setPaymentMethod: (method: BookingState['paymentMethod']) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  confirmBooking: () => void;
  resetBooking: () => void;
  isBookingModalOpen: boolean;
  setIsBookingModalOpen: (open: boolean) => void;
}

const initialBookingState: BookingState = {
  service: null,
  date: '',
  timeSlot: '',
  fullName: '',
  email: '',
  phone: '',
  concern: '',
  communicationMethod: 'Audio Call',
  paymentMethod: 'UPI',
  bookingRef: '',
  currentStep: 1,
  isConfirmed: false,
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [booking, setBooking] = useState<BookingState>(initialBookingState);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const setService = (service: Service) => {
    setBooking((prev) => ({ ...prev, service }));
  };

  const setDateTime = (date: string, timeSlot: string) => {
    setBooking((prev) => ({ ...prev, date, timeSlot }));
  };

  const setUserDetails = (details: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...details }));
  };

  const setPaymentMethod = (paymentMethod: BookingState['paymentMethod']) => {
    setBooking((prev) => ({ ...prev, paymentMethod }));
  };

  const nextStep = () => {
    setBooking((prev) => ({ ...prev, currentStep: Math.min(prev.currentStep + 1, 4) }));
  };

  const prevStep = () => {
    setBooking((prev) => ({ ...prev, currentStep: Math.max(prev.currentStep - 1, 1) }));
  };

  const goToStep = (step: number) => {
    setBooking((prev) => ({ ...prev, currentStep: step }));
  };

  const confirmBooking = () => {
    const ref = 'AK-' + Math.floor(100000 + Math.random() * 900000);
    setBooking((prev) => ({ ...prev, bookingRef: ref, isConfirmed: true }));
  };

  const resetBooking = () => {
    setBooking(initialBookingState);
  };

  return (
    <BookingContext.Provider
      value={{
        booking,
        setService,
        setDateTime,
        setUserDetails,
        setPaymentMethod,
        nextStep,
        prevStep,
        goToStep,
        confirmBooking,
        resetBooking,
        isBookingModalOpen,
        setIsBookingModalOpen,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within BookingProvider');
  return context;
};
