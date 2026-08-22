export interface Service {
  id: string;
  title: string;
  category: 'Tarot' | 'Astrology' | 'Healing' | 'Rituals' | 'Reports';
  duration: string;
  price: number;
  sessionType?: string;
  image: string;
  shortDesc: string;
  fullDesc: string;
  popular?: boolean;
  rating: number;
  reviewsCount: number;
  whatYouWillGet: string[];
  howItWorks: { step: number; title: string; desc: string }[];
}

export const servicesData: Service[] = [
  {
    id: 'spells-casting',
    title: 'Spells Casting',
    category: 'Rituals',
    duration: '30 Min',
    price: 3500,
    sessionType: 'Custom Ritual Session',
    image: '/images/ritual.png',
    shortDesc: 'Powerful targeted spellwork for love attraction, protection, career success, and block removal.',
    fullDesc: 'Spells casting utilizes ancient elemental energies and personalized manifestation practices. Amal Keran conducts sacred altar rituals tailor-made for your specific desires, whether attracting true love, cleansing negative influences, or opening abundance portals.',
    popular: true,
    rating: 4.9,
    reviewsCount: 142,
    whatYouWillGet: [
      'Personalized altar setup with your full name & date of birth',
      'High-potency candle magic & sacred herb consecration',
      'Video proof & detailed photographic report of ritual completion',
      'Post-spell manifestation instructions & affirmations'
    ],
    howItWorks: [
      { step: 1, title: 'Book Your Session', desc: 'Select your preferred date and share your intention details.' },
      { step: 2, title: 'Share Your Concern', desc: 'Provide photos, names, and energy alignment requirements.' },
      { step: 3, title: 'Ritual Execution', desc: 'Amal Keran performs the ritual at consecrated nocturnal hours.' },
      { step: 4, title: 'Receive Proof & Guidance', desc: 'Get full video clips, remedies, and ongoing advice.' }
    ]
  },
  {
    id: 'tarot-cards-reading',
    title: 'Tarot Cards Reading',
    category: 'Tarot',
    duration: '15 Min',
    price: 1111,
    sessionType: 'Audio Session',
    image: '/images/tarot.png',
    shortDesc: 'Deep intuitive clarity on your immediate past, current crossroads, and future trajectory.',
    fullDesc: 'Get precise, direct spiritual answers via a dedicated 15-minute voice session. Amal Keran pulls sacred cards to unveil unseen influences in your relationships, career decisions, and emotional blockages.',
    popular: true,
    rating: 5.0,
    reviewsCount: 389,
    whatYouWillGet: [
      'Comprehensive 3-Card & Celtic Cross spread evaluation',
      'Past, Present & Future timeline insights',
      'Clear, actionable guidance for key decision points',
      'Recorded audio file to re-listen anytime'
    ],
    howItWorks: [
      { step: 1, title: 'Book Your Session', desc: 'Choose Audio Session slot and complete your booking.' },
      { step: 2, title: 'Share Your Concern', desc: 'Send 2-3 specific questions via WhatsApp or audio memo.' },
      { step: 3, title: 'Get Your Guidance', desc: 'Receive in-depth personalized voice notes within your slot.' },
      { step: 4, title: 'Follow Your Remedies', desc: 'Implement recommended crystal or mantra remedies.' }
    ]
  },
  {
    id: 'seven-chakras-balancing',
    title: 'Seven Chakras Balancing Ritual',
    category: 'Healing',
    duration: '1 Hr',
    price: 3500,
    sessionType: 'Live Distance Healing',
    image: '/images/ritual.png',
    shortDesc: 'Realign all 7 subtle energy centers to dissolve anxiety, restore vitality, and clear karma.',
    fullDesc: 'Experience powerful pranic distance healing and crystal frequency alignment. Blocked chakras cause emotional heaviness and physical fatigue. This 1-hour immersive session unblocks your Root to Crown chakras.',
    popular: true,
    rating: 4.95,
    reviewsCount: 215,
    whatYouWillGet: [
      'Full body aura diagnosis & chakra blockage chart',
      'Distance energy transmission & crystal frequency tuning',
      'Personalized crystal prescription for home balance',
      'Daily 5-minute chakra meditation routine'
    ],
    howItWorks: [
      { step: 1, title: 'Book Your Session', desc: 'Reserve a quiet hour for distance energy reception.' },
      { step: 2, title: 'Preparation', desc: 'Lie down in a relaxed space during the scheduled hour.' },
      { step: 3, title: 'Energy Transmission', desc: 'Amal Keran channels healing energy directly to your chakras.' },
      { step: 4, title: 'Post-Healing Insights', desc: 'Receive your detailed chakra alignment report.' }
    ]
  },
  {
    id: 'astrology-consultation',
    title: 'Astrology Consultation',
    category: 'Astrology',
    duration: '1 Hr',
    price: 999,
    sessionType: '1-on-1 Call / Audio',
    image: '/images/portrait.png',
    shortDesc: 'Vedic Kundali analysis revealing planetary dasha periods, career timing, and marriage compatibility.',
    fullDesc: 'Gain cosmic wisdom based on your exact birth date, time, and location. Discover your planetary strengths, remedies for Rahu/Ketu or Saturn transits, and optimal timings for key life leaps.',
    popular: true,
    rating: 4.88,
    reviewsCount: 278,
    whatYouWillGet: [
      'Detailed Vedic Kundali planetary chart breakdown',
      'Mahadasha & Antardasha timeline forecasts',
      'Effective gemstone & Vedic ritual remedies',
      'Love, Marriage, Wealth & Career destiny guidance'
    ],
    howItWorks: [
      { step: 1, title: 'Book Your Session', desc: 'Select 1 Hour consultation time.' },
      { step: 2, title: 'Submit Birth Details', desc: 'Provide your Date, exact Time, and City of birth.' },
      { step: 3, title: 'Live Consultation', desc: 'Connect on audio call for detailed planetary analysis.' },
      { step: 4, title: 'Receive Kundali Summary', desc: 'Get written summary of remedies and lucky timelines.' }
    ]
  },
  {
    id: 'aura-report',
    title: 'Aura Report',
    category: 'Reports',
    duration: '15 Min',
    price: 799,
    sessionType: 'Digital PDF + Audio',
    image: '/images/tarot.png',
    shortDesc: 'Discover your primary aura color spectrum, energy leaks, and spiritual protection levels.',
    fullDesc: 'Your aura reflects your emotional state, energetic boundaries, and spiritual health. Receive an intuitive reading of your current magnetic aura field and recommendations to shield against evil eye.',
    popular: true,
    rating: 4.92,
    reviewsCount: 164,
    whatYouWillGet: [
      'Aura color breakdown & core energy frequencies',
      'Identification of energetic attachments or evil eye',
      'Customized aura cleansing ritual instructions',
      'Shielding techniques for daily peace'
    ],
    howItWorks: [
      { step: 1, title: 'Book Session', desc: 'Order your aura analysis.' },
      { step: 2, title: 'Submit Photo', desc: 'Upload a recent clear portrait photo.' },
      { step: 3, title: 'Energy Analysis', desc: 'Amal Keran tunes into your aura field.' },
      { step: 4, title: 'Receive Report', desc: 'Get PDF report + personalized voice note.' }
    ]
  },
  {
    id: 'numerology-report',
    title: 'Numerology Report',
    category: 'Reports',
    duration: '1 Hr',
    price: 999,
    sessionType: 'PDF Document + Call',
    image: '/images/portrait.png',
    shortDesc: 'Unlock your Life Path number, lucky dates, name correction, and wealth vibration numbers.',
    fullDesc: 'Numbers govern universal vibrations. Discover how your birth date and full name align with your wealth, business success, and personal relationships.',
    popular: true,
    rating: 4.87,
    reviewsCount: 190,
    whatYouWillGet: [
      'Life Path, Destiny & Soul Urge numbers breakdown',
      'Name spell check for success enhancement',
      'Lucky numbers, mobile number analysis & lucky days',
      'Yearly forecast & wealth number alignment'
    ],
    howItWorks: [
      { step: 1, title: 'Book Session', desc: 'Choose consultation date.' },
      { step: 2, title: 'Share Full Name', desc: 'Provide official full name and birth date.' },
      { step: 3, title: 'Calculations & Analysis', desc: 'Amal Keran prepares your numerical chart.' },
      { step: 4, title: 'Consultation & Report', desc: 'Receive comprehensive PDF and guidance call.' }
    ]
  }
];
