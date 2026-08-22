import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={toggleAudio}
        className={`flex items-center gap-2 px-3 py-2 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-luxury border border-brand-border ${
          isPlaying
            ? 'bg-brand-mystic text-white border-brand-gold ring-2 ring-brand-gold/30'
            : 'bg-white/90 text-brand-text hover:bg-brand-cream'
        }`}
        title="Ambient Healing Frequency Sound"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-brand-gold animate-bounce" />
            <span className="hidden sm:inline">528Hz Ambient On</span>
            <Sparkles className="w-3 h-3 text-brand-gold animate-spin" />
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-brand-muted" />
            <span className="hidden sm:inline">Play Ambient Sound</span>
          </>
        )}
      </button>

      {/* Simulated web audio tone oscillator when playing */}
      {isPlaying && (
        <div className="hidden">
          <audio autoPlay loop src="https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=ambient-meditation-112340.mp3" />
        </div>
      )}
    </div>
  );
};
