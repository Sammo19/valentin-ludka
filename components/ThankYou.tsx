'use client';

import { useState, useEffect, useRef } from 'react';

interface ThankYouProps {
  onRestart: () => void;
}

interface ConfettiPiece {
  id: number;
  left: number;
  animationDuration: number;
  delay: number;
  color: string;
  rotation: number;
  size: number;
}

// Konami code: up, up, down, down, left, right, left, right, b, a
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

export default function ThankYou({ onRestart }: ThankYouProps) {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [showKonamiEasterEgg, setShowKonamiEasterEgg] = useState(false);
  const confettiIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const konamiSequenceRef = useRef<string[]>([]);

  // Generate floating hearts positions once
  const [floatingHearts] = useState(() =>
    Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 15 + Math.random() * 10,
      delay: Math.random() * 5,
    }))
  );

  // Generate confetti continuously
  useEffect(() => {

    const generateConfetti = () => {
      const colors = ['#ec4899', '#f43f5e', '#ef4444', '#f97316', '#fbbf24', '#a855f7', '#3b82f6', '#10b981'];
      const newConfetti: ConfettiPiece[] = [];

      for (let i = 0; i < 20; i++) {
        newConfetti.push({
          id: Date.now() + i,
          left: Math.random() * 100,
          animationDuration: 3 + Math.random() * 2,
          delay: Math.random() * 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          size: 8 + Math.random() * 8,
        });
      }

      setConfetti(prev => [...prev, ...newConfetti]);

      // Clean up old confetti
      setTimeout(() => {
        setConfetti(prev => prev.slice(20));
      }, 5000);
    };

    // Initial burst
    generateConfetti();

    // Continuous confetti
    confettiIntervalRef.current = setInterval(generateConfetti, 2000);

    return () => {
      if (confettiIntervalRef.current) {
        clearInterval(confettiIntervalRef.current);
      }
    };
  }, []);

  // Konami code listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      konamiSequenceRef.current = [...konamiSequenceRef.current, e.key];
      const relevantSequence = konamiSequenceRef.current.slice(-KONAMI_CODE.length);

      // Check if the sequence matches
      if (relevantSequence.length === KONAMI_CODE.length) {
        const matches = relevantSequence.every((key, index) => key === KONAMI_CODE[index]);
        if (matches) {
          setShowKonamiEasterEgg(true);
          setTimeout(() => {
            setShowKonamiEasterEgg(false);
          }, 5000);
          konamiSequenceRef.current = [];
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 overflow-hidden flex items-center justify-center">
      {/* Falling confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-40">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="absolute animate-confetti-fall"
            style={{
              left: `${piece.left}%`,
              backgroundColor: piece.color,
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              animationDuration: `${piece.animationDuration}s`,
              animationDelay: `${piece.delay}s`,
              transform: `rotate(${piece.rotation}deg)`,
              borderRadius: '2px',
            }}
          />
        ))}
      </div>

      {/* Konami easter egg */}
      {showKonamiEasterEgg && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-12 py-8 rounded-2xl shadow-2xl animate-bounce-in text-center max-w-md">
          <div className="text-6xl mb-4">🎮✨</div>
          <h3 className="text-3xl font-bold mb-3">Super Secret Unlocked!</h3>
          <p className="text-xl mb-2">Si hráčka aj v láske! 😄💕</p>
          <p className="text-lg opacity-90">+1000 Valentín points!</p>
          <div className="flex justify-center gap-2 mt-4 text-3xl">
            <span className="animate-bounce animation-delay-0">🏆</span>
            <span className="animate-bounce animation-delay-200">🌟</span>
            <span className="animate-bounce animation-delay-400">💖</span>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl transition-all duration-1000 opacity-100 translate-y-0">
        {/* Large heart */}
        <div className="text-9xl mb-8 animate-pulse">
          💖
        </div>

        {/* Main message */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-pink-600 mb-6">
          Ďakujem! 🥰
        </h1>

        <p className="text-2xl md:text-3xl text-purple-600 mb-6 leading-relaxed">
          Teším sa na najkrajší Valentín s najkrajšou dievčinou! 💕
        </p>

        <p className="text-xl md:text-2xl text-purple-500 mb-12 font-light">
          Bude to nezabudnuteľné, sľubujem! ✨
        </p>

        {/* Emojis */}
        <div className="flex justify-center gap-6 mb-12 text-5xl flex-wrap">
          <span className="animate-bounce animation-delay-0">🌹</span>
          <span className="animate-bounce animation-delay-200">💝</span>
          <span className="animate-bounce animation-delay-400">🥂</span>
          <span className="animate-bounce animation-delay-600">🍫</span>
          <span className="animate-bounce animation-delay-800">💐</span>
        </div>

        {/* Love message */}
        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 mb-12 shadow-lg">
          <p className="text-2xl font-serif text-pink-600 mb-4">
            &quot;Milujem ťa po Mesiac a späť&quot;
          </p>
          <p className="text-lg text-purple-500 italic">
            (A to je veľmi-veľmi-veľmi ďaleko 🌙✨)
          </p>
        </div>

        {/* Restart button */}
        <button
          onClick={onRestart}
          className="group relative px-10 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-6"
        >
          <span className="relative z-10">Zobraziť znova 🔄</span>
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        {/* Konami code hint */}
        <p className="text-sm text-purple-400 italic mt-8">
          (Skús Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A)
        </p>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-purple-200">
          <p className="text-lg text-purple-500 mb-2">
            Made with 💕 by tvoj Samko
          </p>
          <p className="text-sm text-purple-400">
            Valentín 2026 ✨
          </p>
        </div>
      </div>

      {/* Decorative floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-4xl animate-float opacity-20"
            style={{
              left: `${heart.left}%`,
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.2;
          }
          90% {
            opacity: 0.2;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes bounce-in {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.1) rotate(10deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        .animate-confetti-fall {
          animation: confetti-fall linear forwards;
        }

        .animate-float {
          animation: float linear infinite;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out forwards;
        }

        .animation-delay-0 {
          animation-delay: 0s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .animation-delay-800 {
          animation-delay: 0.8s;
        }
      `}</style>
    </div>
  );
}
