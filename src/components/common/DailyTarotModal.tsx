import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, RefreshCw, Calendar, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CardData {
  id: number;
  name: string;
  arcana: string;
  element: string;
  keywords: string[];
  message: string;
  affirmation: string;
  recommendedCrystal: string;
  recommendedService: string;
  gradient: string;
  symbol: string;
}

const TAROT_CARDS: CardData[] = [
  {
    id: 1,
    name: 'The Sun',
    arcana: 'Major Arcana XIX',
    element: 'Fire',
    keywords: ['Vitality', 'Abundance', 'Clarity', 'Joy'],
    message: 'Radiant energy surrounds you today. Obstacles vanish as light fills your path. Trust your magnetic power and step forward with unconditional confidence.',
    affirmation: 'I am radiant, abundant, and alignment flows naturally to me.',
    recommendedCrystal: 'Citrine & Pyrite',
    recommendedService: 'Solar Abundance & Success Ritual',
    gradient: 'from-amber-500 via-orange-400 to-yellow-300',
    symbol: '☀️',
  },
  {
    id: 2,
    name: 'The Star',
    arcana: 'Major Arcana XVII',
    element: 'Air',
    keywords: ['Hope', 'Healing', 'Inspiration', 'Serenity'],
    message: 'A season of renewal and calm begins. Divine cosmic forces are blessing your long-held aspirations. Keep your faith steady; your prayers are being answered.',
    affirmation: 'My spirit is calm, my heart is open, and divine blessings flow freely.',
    recommendedCrystal: 'Celestite & Clear Quartz',
    recommendedService: 'Deep Energy & Chakra Alignment',
    gradient: 'from-blue-600 via-indigo-400 to-sky-300',
    symbol: '⭐',
  },
  {
    id: 3,
    name: 'The Empress',
    arcana: 'Major Arcana III',
    element: 'Earth',
    keywords: ['Fertility', 'Nurturing', 'Love', 'Creation'],
    message: 'Embrace beauty, grace, and emotional fulfillment today. Ideas and connections nurtured now will yield rich fruits of love, peace, and material warmth.',
    affirmation: 'I welcome prosperity, love, and creative abundance into my sanctuary.',
    recommendedCrystal: 'Rose Quartz & Emerald',
    recommendedService: 'Love & Relationship Harmonization',
    gradient: 'from-emerald-600 via-teal-400 to-amber-200',
    symbol: '👑',
  },
  {
    id: 4,
    name: 'The High Priestess',
    arcana: 'Major Arcana II',
    element: 'Water',
    keywords: ['Intuition', 'Mysteries', 'Inner Voice', 'Wisdom'],
    message: 'Look beyond the surface. Your inner intuition holds the exact answer you seek. Silence the external noise and listen to the subtle whispers of your soul.',
    affirmation: 'I honor my intuition and trust the deep wisdom within my spirit.',
    recommendedCrystal: 'Amethyst & Moonstone',
    recommendedService: 'Grand Intuitive Tarot Consultation',
    gradient: 'from-purple-700 via-indigo-600 to-pink-400',
    symbol: '🌙',
  },
  {
    id: 5,
    name: 'Wheel of Fortune',
    arcana: 'Major Arcana X',
    element: 'Fire / Spirit',
    keywords: ['Destiny', 'Turning Point', 'Good Karma', 'Shift'],
    message: 'The wheel turns in your favor! Breakthroughs and unexpected synchronicities are unfolding. Release old resistance and step into this powerful new cycle.',
    affirmation: 'I welcome positive shifts and trust the divine rhythm of destiny.',
    recommendedCrystal: 'Tiger’s Eye & Green Aventurine',
    recommendedService: 'Obstacle Removal & Protection Ritual',
    gradient: 'from-amber-600 via-yellow-500 to-amber-300',
    symbol: '☸️',
  },
  {
    id: 6,
    name: 'The Lovers',
    arcana: 'Major Arcana VI',
    element: 'Air / Passion',
    keywords: ['Harmonious Union', 'Soul Connections', 'Choice', 'Values'],
    message: 'Deep alignment in relationships and sacred choices is highlighted. Open your heart to honest expression, unconditional trust, and mutual sacred bond.',
    affirmation: 'I attract loving, authentic, and high-vibrational connections.',
    recommendedCrystal: 'Rhodochrosite & Pink Tourmaline',
    recommendedService: 'Soulmate & Bond Strengthening Ritual',
    gradient: 'from-rose-500 via-pink-400 to-amber-300',
    symbol: '💖',
  },
];

interface DailyTarotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DailyTarotModal: React.FC<DailyTarotModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState<CardData[]>([]);

  const initializeDraw = () => {
    // Pick 3 random cards out of the deck
    const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5).slice(0, 3);
    setShuffledCards(shuffled);
    setSelectedCard(null);
    setIsFlipped(false);
  };

  React.useEffect(() => {
    if (isOpen) {
      initializeDraw();
    }
  }, [isOpen]);

  const handleCardPick = (card: CardData) => {
    if (selectedCard) return;
    setSelectedCard(card);
    setTimeout(() => {
      setIsFlipped(true);
    }, 150);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#0F0D15] border border-brand-gold/40 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
        >
          {/* Subtle Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-all z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center space-y-2 mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/20 border border-brand-gold/30 rounded-full text-brand-gold font-extrabold text-[10px] uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SACRED DAILY GUIDANCE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-brand-gold to-amber-400">
              Draw Your Daily Oracle Card
            </h2>
            <p className="text-xs text-gray-300 max-w-md mx-auto">
              Focus your mind, take a deep breath, and select the card that magnetically calls to your spirit today.
            </p>
          </div>

          {!selectedCard ? (
            /* Card Selection Grid */
            <div className="grid grid-cols-3 gap-3 sm:gap-6 my-8">
              {shuffledCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  whileHover={{ y: -8, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCardPick(card)}
                  className="cursor-pointer group flex flex-col items-center"
                >
                  <div className="relative w-full aspect-[2/3] rounded-2xl bg-gradient-to-b from-[#2A2338] to-[#161224] border-2 border-brand-gold/40 group-hover:border-brand-gold p-3 flex flex-col items-center justify-between shadow-xl transition-all">
                    <div className="w-full h-full border border-brand-gold/20 rounded-xl p-2 flex flex-col items-center justify-center text-center relative overflow-hidden bg-black/20">
                      {/* Geometric Card Back Pattern */}
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#C58A25_1px,transparent_1px)] [background-size:10px_10px]" />
                      <div className="w-10 h-10 rounded-full border border-brand-gold/50 flex items-center justify-center text-brand-gold font-serif text-xs">
                        ✧ {idx + 1} ✧
                      </div>
                      <Sparkles className="w-5 h-5 text-brand-gold/70 mt-2 animate-pulse" />
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-brand-gold mt-2 uppercase tracking-wider group-hover:text-amber-300">
                    Card {idx + 1}
                  </span>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Revealed Card Result */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6 my-4"
            >
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-white/5 border border-brand-gold/30 p-6 rounded-2xl">
                {/* Visual Card Display */}
                <div className={`w-36 aspect-[2/3] flex-shrink-0 rounded-2xl bg-gradient-to-br ${selectedCard.gradient} p-4 flex flex-col justify-between text-white shadow-2xl border-2 border-amber-200/50 text-center relative overflow-hidden`}>
                  <div className="text-right text-[10px] font-mono tracking-widest opacity-80">
                    {selectedCard.arcana}
                  </div>
                  <div className="my-auto space-y-2">
                    <div className="text-4xl">{selectedCard.symbol}</div>
                    <h3 className="font-serif font-bold text-lg leading-tight">{selectedCard.name}</h3>
                  </div>
                  <div className="text-[9px] uppercase tracking-widest font-extrabold bg-black/30 py-1 rounded-md">
                    Element: {selectedCard.element}
                  </div>
                </div>

                {/* Card Interpretation Details */}
                <div className="space-y-3 text-left flex-1">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-gold">
                      {selectedCard.arcana} • {selectedCard.element}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-amber-200">{selectedCard.name}</h3>
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCard.keywords.map((kw) => (
                      <span
                        key={kw}
                        className="px-2.5 py-0.5 bg-brand-gold/20 border border-brand-gold/40 text-brand-gold text-[10px] font-bold rounded-full"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>

                  {/* Guidance Message */}
                  <p className="text-xs text-gray-200 leading-relaxed font-sans">
                    {selectedCard.message}
                  </p>

                  {/* Daily Affirmation */}
                  <div className="p-3 bg-black/40 border-l-2 border-brand-gold rounded-r-xl">
                    <p className="text-[11px] italic text-amber-100 font-serif">
                      "{selectedCard.affirmation}"
                    </p>
                  </div>

                  {/* Recommendations */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                    <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Recommended Crystal</span>
                      <span className="font-semibold text-amber-300">{selectedCard.recommendedCrystal}</span>
                    </div>
                    <div className="bg-white/5 p-2.5 rounded-lg border border-white/10">
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Suggested Ritual</span>
                      <span className="font-semibold text-amber-300">{selectedCard.recommendedService}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    navigate('/book');
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-brand-gold text-black font-extrabold text-xs uppercase tracking-wider rounded-xl hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK PERSONAL READ FOR DEEPER CLARITY</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={initializeDraw}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>DRAW AGAIN</span>
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
