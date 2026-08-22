export interface BlogPost {
  slug: string;
  title: string;
  category: 'Tarot' | 'Astrology' | 'Healing' | 'Crystals' | 'Rituals' | 'Spiritual Growth';
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const blogsData: BlogPost[] = [
  {
    slug: 'how-tarot-cards-can-guide-your-life-decisions',
    title: 'How Tarot Cards Can Guide Your Life & Career Decisions',
    category: 'Tarot',
    excerpt: 'Tarot is not just future prediction; it is a mirror to your subconscious mind and planetary energies.',
    content: `
      <p class="lead font-medium text-lg text-brand-muted mb-6">When people ask whether Tarot cards can predict the exact future, I tell them: Tarot shows the most likely timeline based on your current energetic momentum. You always hold the divine free will to transform that path.</p>
      
      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">1. Unveiling Subconscious Blockages</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">Often in career or love, we find ourselves repeating the same emotional patterns. Tarot archetype cards like The Moon or The Devil highlight hidden fears and attachments that hold you back in silent ways.</p>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">2. Navigating Career Crossroads</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">Whether you are deciding between two job offers, considering a business partnership, or wanting to launch an enterprise, Tarot spreads illuminate unseen risks and optimal execution windows.</p>

      <blockquote class="border-l-4 border-brand-gold pl-6 italic my-8 text-xl font-serif text-brand-mystic bg-brand-cream/50 py-4 pr-4 rounded-r-lg">
        "Tarot does not take away your power; it returns your power to you with cosmic clarity." — Amal Keran
      </blockquote>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">3. Aligning with Divine Timing</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">Patience is difficult when waiting for career leaps or emotional healing. Tarot readings offer realistic timelines so you can prepare mentally, energetically, and practically.</p>
    `,
    author: 'Amal Keran',
    date: 'August 14, 2026',
    readTime: '5 min read',
    image: '/images/tarot.png',
    featured: true
  },
  {
    slug: '5-powerful-crystals-for-positive-wealth-energy',
    title: '5 Powerful Crystals to Attract Wealth & Positive Energy',
    category: 'Crystals',
    excerpt: 'Discover how natural gemstones like Pyrite and Rose Quartz amplify your magnetic field for abundance.',
    content: `
      <p class="lead font-medium text-lg text-brand-muted mb-6">Crystals are ancient geological energy transmitters. When consecrated with proper Vedic mantras, they continuously resonate at specific vibrational frequencies.</p>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">1. Pyrite — The Ultimate Wealth Magnet</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">Known as Fool's Gold, raw Pyrite resonates with the Solar Plexus chakra. Placing a Pyrite cluster on your cash drawer or work desk boosts financial stamina and invites lucrative contracts.</p>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">2. Black Tourmaline — Essential Aura Protection</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">Before attracting new wealth, you must protect your current assets from Nazar (evil eye) and envy. Black Tourmaline grounds negative vibrations instantly.</p>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">3. Rose Quartz — Harmony & Heart Healing</h3>
      <p class="mb-4 text-brand-muted leading-relaxed">True prosperity includes peaceful relationships and self-worth. Rose Quartz heals heart energy so you radiate attractiveness and calm confidence.</p>
    `,
    author: 'Amal Keran',
    date: 'August 02, 2026',
    readTime: '6 min read',
    image: '/images/pyrite.png',
    featured: false
  },
  {
    slug: 'understanding-7-chakras-for-holistic-healing',
    title: 'Understanding the 7 Chakras for Holistic Healing',
    category: 'Healing',
    excerpt: 'Learn how aligned chakra energy centers eliminate fatigue, restore mental peace, and manifest vitality.',
    content: `
      <p class="lead font-medium text-lg text-brand-muted mb-6">Your body contains 7 primary energy centers called Chakras. When energy flows freely through them, you experience mental clarity, vibrant health, and effortless manifestation.</p>

      <h3 class="text-2xl font-serif font-semibold text-brand-text mt-8 mb-4">Signs of Blocked Chakras</h3>
      <ul class="list-disc pl-6 space-y-2 text-brand-muted mb-6">
        <li><strong>Root Chakra:</strong> Unexplained anxiety, fear of financial instability.</li>
        <li><strong>Solar Plexus Chakra:</strong> Low self-confidence, digestive issues, hesitation.</li>
        <li><strong>Throat Chakra:</strong> Inability to express your true feelings, fear of judgment.</li>
      </ul>
    `,
    author: 'Amal Keran',
    date: 'July 25, 2026',
    readTime: '7 min read',
    image: '/images/ritual.png',
    featured: false
  }
];
