'use client';

import { useState, useEffect } from 'react';

interface FloatingHeart {
  id: number;
  left: number;
  animationDuration: number;
  size: number;
  delay: number;
}

interface HeroProps {
  onContinue: () => void;
}

export default function Hero({ onContinue }: HeroProps) {
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [doubleClickCount, setDoubleClickCount] = useState(0);

  // Generate floating hearts
  useEffect(() => {
    const generateHearts = () => {
      const newHearts: FloatingHeart[] = [];
      for (let i = 0; i < 15; i++) {
        newHearts.push({
          id: i,
          left: Math.random() * 100,
          animationDuration: 10 + Math.random() * 10,
          size: 20 + Math.random() * 30,
          delay: Math.random() * 5,
        });
      }
      setHearts(newHearts);
    };

    generateHearts();
  }, []);

  const handleHeartDoubleClick = () => {
    setDoubleClickCount(prev => prev + 1);
    if (doubleClickCount + 1 === 2) {
      setShowEasterEgg(true);
      setTimeout(() => {
        setShowEasterEgg(false);
        setDoubleClickCount(0);
      }, 3000);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 overflow-hidden flex items-center justify-center">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-pink-300/30 animate-float"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
              animationDuration: `${heart.animationDuration}s`,
              animationDelay: `${heart.delay}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        {/* Large heart with double-click easter egg */}
        <div
          className="text-9xl mb-8 animate-pulse cursor-pointer select-none transition-transform hover:scale-110"
          onDoubleClick={handleHeartDoubleClick}
        >
          💕
        </div>

        {/* Easter egg message */}
        {showEasterEgg && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-4 bg-pink-600 text-white px-6 py-3 rounded-full text-sm font-semibold animate-bounce shadow-lg">
            Ty si tiež moje srdiečko! 💖
          </div>
        )}

        {/* Main heading */}
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-rose-600 mb-6 animate-fade-in">
          Ahojte Ľudka!
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-rose-500 mb-12 animate-fade-in-delay font-light">
          Mám pre teba jednu dôležitú otázku...
        </p>

        {/* Continue button */}
        <button
          onClick={onContinue}
          className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in-delay-2"
        >
          <span className="relative z-10">Pokračovať</span>
          <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        {/* Decorative text */}
        <p className="mt-8 text-sm text-rose-400 animate-fade-in-delay-3 italic">
          (Hint: skús dvakrát kliknúť na srdiečko ↑)
        </p>
      </div>

      {/* Bottom decorative element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/50 to-transparent pointer-events-none"></div>

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float linear infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 1s ease-out 0.6s forwards;
          opacity: 0;
        }

        .animate-fade-in-delay-3 {
          animation: fade-in 1s ease-out 0.9s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
