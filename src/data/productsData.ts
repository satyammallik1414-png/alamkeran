export interface Product {
  id: string;
  name: string;
  category: 'Crystals' | 'Bracelets' | 'Pendants' | 'Healing Stones' | 'Ritual Products' | 'Spiritual Accessories';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  gallery: string[];
  inStock: boolean;
  isBestseller?: boolean;
  shortDesc: string;
  description: string;
  benefits: string[];
  howToUse: string;
  careInstructions: string;
}

export const productsData: Product[] = [
  {
    id: 'rose-quartz-crystal',
    name: 'Rose Quartz Crystal',
    category: 'Crystals',
    price: 999,
    originalPrice: 1499,
    rating: 4.9,
    reviewsCount: 148,
    image: '/images/rose-quartz.png',
    gallery: ['/images/rose-quartz.png', '/images/rose-quartz.png'],
    inStock: true,
    isBestseller: true,
    shortDesc: '100% Natural energization crystal for unconditional love, heart healing, and emotional peace.',
    description: 'Rose Quartz is the legendary crystal of universal love. Hand-selected and consecrated by Amal Keran, this crystal radiates gentle, soothing vibrations that open the Heart Chakra, heal past relationship wounds, and attract harmonious soulmate energy into your living space.',
    benefits: [
      '100% Natural & Energized by Amal Keran',
      'Opens & activates the Heart Chakra (Anahata)',
      'Attracts romance, self-love, and deep emotional healing',
      'Creates peaceful energy in bedrooms and meditation altars',
      'Gift-ready velvet pouch & authentication certificate included'
    ],
    howToUse: 'Place near your bedside table, hold during heart chakra meditation, or keep on your desk to promote compassionate communication.',
    careInstructions: 'Cleanse once every full moon under moonlight or smudge with sage incense. Avoid direct harsh chemicals.'
  },
  {
    id: 'pyrite-cluster',
    name: 'Pyrite Cluster',
    category: 'Crystals',
    price: 899,
    originalPrice: 1299,
    rating: 4.95,
    reviewsCount: 210,
    image: '/images/pyrite.png',
    gallery: ['/images/pyrite.png', '/images/pyrite.png'],
    inStock: true,
    isBestseller: true,
    shortDesc: 'The ultimate "Fool’s Gold" abundance magnet for business growth, career wealth, and financial luck.',
    description: 'Pyrite is renowned worldwide as a stone of wealth, financial intelligence, and physical protection. Its brilliant metallic golden hue stimulates the Solar Plexus chakra, instilling confidence, decision-making clarity, and unexpected financial opportunities.',
    benefits: [
      'Natural raw golden Pyrite cluster of premium grade',
      'Energized with planetary sun mantras for wealth attraction',
      'Blocks negative energy fields and psychic vampires',
      'Enhances willpower, stamina, and leadership qualities',
      'Comes with a golden display stand'
    ],
    howToUse: 'Place in your office desk south-east corner (wealth corner), cash locker, or place next to your financial ledgers.',
    careInstructions: 'Keep dry. Wipe with a dry microfiber cloth. Do not soak in water as natural iron pyrite prefers dry cleansing.'
  },
  {
    id: 'kaamya-sindoor',
    name: 'Kaamya Sindoor',
    category: 'Ritual Products',
    price: 3500,
    originalPrice: 4500,
    rating: 5.0,
    reviewsCount: 89,
    image: '/images/ritual.png',
    gallery: ['/images/ritual.png', '/images/ritual.png'],
    inStock: true,
    isBestseller: true,
    shortDesc: 'Sacred consecrated Sindoor for marital harmony, Vashikaran attraction, and divine goddess blessings.',
    description: 'Handcrafted according to ancient Tantric traditions, Kaamya Sindoor is prepared with herbal extracts and consecrated during auspicious planetary muhurtas. Used for centuries to deepen spousal love and eliminate third-party interference.',
    benefits: [
      'Authentic herbal formulation prepared with rare botanical extracts',
      'Consecrated with Kamakhya mantras by Amal Keran',
      'Strengthens love bond, emotional intimacy, and trust',
      'Encased in a hand-engraved solid brass traditional container'
    ],
    howToUse: 'Apply a small dot on the forehead maang during morning prayer or keep on your home mandir altar.',
    careInstructions: 'Store in a cool dry altar space away from direct sunlight.'
  },
  {
    id: 'black-tourmaline-stones',
    name: 'Black Tourmaline Raw Stones',
    category: 'Healing Stones',
    price: 1250,
    originalPrice: 1799,
    rating: 4.88,
    reviewsCount: 132,
    image: '/images/pyrite.png',
    gallery: ['/images/pyrite.png'],
    inStock: true,
    isBestseller: false,
    shortDesc: 'Maximum potency aura shield stone for ground protection, removing evil eye (Nazar), and EMF defense.',
    description: 'Black Tourmaline is the world’s most powerful protective stone. It creates an invisible energy shield around your home, repelling jealousy, negativity, stress, and electromagnetic radiation from electronics.',
    benefits: [
      'Pack of 3 premium raw Black Tourmaline natural chunks',
      'Root Chakra grounding & psychic protection',
      'Absorbs negative thoughts and environmental toxicity',
      'Ideal for home entryways & office desks'
    ],
    howToUse: 'Place four stones in the four corners of your main living room or right at your main entrance doorway.',
    careInstructions: 'Rinse with saltwater once a month and recharge under sunlight for 2 hours.'
  },
  {
    id: 'pyrite-frame',
    name: 'Pyrite Frame',
    category: 'Spiritual Accessories',
    price: 1250,
    originalPrice: 1800,
    rating: 4.91,
    reviewsCount: 76,
    image: '/images/pyrite.png',
    gallery: ['/images/pyrite.png'],
    inStock: true,
    isBestseller: false,
    shortDesc: 'Luxury framed Pyrite crystal artwork designed to command wealth & success in offices.',
    description: 'An elegant glass-encased wooden frame displaying authentic Pyrite clusters arranged in sacred geometric patterns. Perfect for luxury office decor and wealth manifestation.',
    benefits: [
      'Hand-assembled natural Pyrite in solid teakwood frame',
      'Vastu & Feng Shui approved design for modern workspaces',
      'Promotes continuous flow of abundance and financial opportunities'
    ],
    howToUse: 'Hang on your office wall facing the entrance or place on your executive desk.',
    careInstructions: 'Dust frame glass regularly with soft cloth.'
  },
  {
    id: 'hematite-faceted-bracelet',
    name: 'Hematite Faceted Bracelet',
    category: 'Bracelets',
    price: 1200,
    originalPrice: 1600,
    rating: 4.86,
    reviewsCount: 94,
    image: '/images/rose-quartz.png',
    gallery: ['/images/rose-quartz.png'],
    inStock: true,
    isBestseller: false,
    shortDesc: 'Faceted metallic Hematite beads for intense focus, emotional grounding, and blood circulation.',
    description: 'Handcrafted with sparkling faceted metallic Hematite beads, this bracelet balances your magnetic field, calms restless minds, and guards against negative energy drains.',
    benefits: [
      'High polish faceted Hematite beads with elastic cord',
      'Directly grounds overthinking and nervous tension',
      'Unisex luxury minimalist design'
    ],
    howToUse: 'Wear on your non-dominant wrist (left hand for absorbing grounding energy).',
    careInstructions: 'Avoid prolonged water immersion to preserve bead metallic shine.'
  },
  {
    id: 'pyrite-pendant',
    name: 'Pyrite Pendant',
    category: 'Pendants',
    price: 899,
    originalPrice: 1299,
    rating: 4.93,
    reviewsCount: 156,
    image: '/images/pyrite.png',
    gallery: ['/images/pyrite.png'],
    inStock: true,
    isBestseller: true,
    shortDesc: 'Raw Pyrite nugget capped in 18k gold plating with stainless steel chain for daily wealth magnet.',
    description: 'Carry the power of financial abundance wherever you go. This elegant raw Pyrite pendant rests near your Solar Plexus chakra, empowering your confidence and attracting fortune.',
    benefits: [
      'Natural raw Pyrite gemstone with durable gold wire wrap',
      'Includes complimentary 18-inch gold-tone chain',
      'Blessed with Lakshmi financial mantras'
    ],
    howToUse: 'Wear daily during work, client meetings, or important business presentations.',
    careInstructions: 'Remove before bathing or swimming.'
  },
  {
    id: 'lapis-lazuli-bracelet',
    name: 'Lapis Lazuli Bracelet',
    category: 'Bracelets',
    price: 999,
    originalPrice: 1499,
    rating: 4.89,
    reviewsCount: 112,
    image: '/images/rose-quartz.png',
    gallery: ['/images/rose-quartz.png'],
    inStock: true,
    isBestseller: false,
    shortDesc: 'Royal deep blue Lapis Lazuli stone bracelet for Third Eye activation, intuition, and truth.',
    description: 'Lapis Lazuli is the gemstone of ancient kings and high priests. Its rich celestial blue flecked with golden pyrite flecks awakens intuition, wisdom, and inner truth.',
    benefits: [
      'Grade AAA natural Lapis Lazuli round beads',
      'Activates Third Eye (Ajna) and Throat (Vishuddha) chakras',
      'Enhances clear vocal expression and intuitive decision making'
    ],
    howToUse: 'Wear on your right hand when delivering speeches, teaching, or meditating.',
    careInstructions: 'Cleanse with sage smoke once every two weeks.'
  }
];
