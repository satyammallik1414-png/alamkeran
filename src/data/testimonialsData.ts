export interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  category: 'Tarot' | 'Healing' | 'Astrology' | 'Rituals';
  rating: number;
  date: string;
  avatar: string;
  review: string;
  verified: boolean;
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    name: 'Shilpa Agarwal',
    location: 'Mumbai, India',
    service: 'Tarot Cards Reading',
    category: 'Tarot',
    rating: 5,
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    review: 'Her readings are incredibly accurate and the guidance I received brought so much clarity into my life. Highly recommended! Amal Keran accurately predicted my career shift down to the exact month.',
    verified: true
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Delhi NCR',
    service: 'Spells Casting & Love Ritual',
    category: 'Rituals',
    rating: 5,
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    review: 'I was going through a very traumatic relationship patch. Amal Keran performed a custom harmony ritual for us. Within 3 weeks, communication completely transformed. He is truly blessed!',
    verified: true
  },
  {
    id: '3',
    name: 'Rohit Verma',
    location: 'Bengaluru, India',
    service: 'Astrology & Business Kundali',
    category: 'Astrology',
    rating: 5,
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    review: 'The Kundali breakdown was so thorough. Amal Ji suggested wearing energised Pyrite and performing specific Saturday remedies. My startup funding got cleared shortly after. Eternally grateful.',
    verified: true
  },
  {
    id: '4',
    name: 'Anjali Mehta',
    location: 'Kolkata, India',
    service: 'Seven Chakras Balancing Ritual',
    category: 'Healing',
    rating: 5,
    date: '2 months ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    review: 'I felt an immediate weight lift off my chest right during the distance chakra healing session. My persistent insomnia and anxiety disappeared within days.',
    verified: true
  },
  {
    id: '5',
    name: 'Vikramaditya Singh',
    location: 'Jaipur, Rajasthan',
    service: 'Numerology & Name Correction',
    category: 'Astrology',
    rating: 5,
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    review: 'Amal Keran corrected my business brand spelling according to Chaldean numerology. Our monthly inquiries doubled within 45 days. Practical wisdom with zero fluff!',
    verified: true
  },
  {
    id: '6',
    name: 'Meera Deshmukh',
    location: 'Pune, India',
    service: 'Aura & Energy Reading',
    category: 'Healing',
    rating: 5,
    date: '3 months ago',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    review: 'The aura report highlighted exact energy drain spots caused by negative workplace environments. The remedies suggested were simple, practical and deeply effective.',
    verified: true
  }
];
