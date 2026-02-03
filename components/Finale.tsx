'use client';

import { useState, useEffect } from 'react';

interface FinaleProps {
  onComplete: () => void;
}

interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
}

export default function Finale({ onComplete }: FinaleProps) {
  const [showSection1, setShowSection1] = useState(false);
  const [showSection2, setShowSection2] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [dealHoverCount, setDealHoverCount] = useState(0);
  const [showDealEasterEgg, setShowDealEasterEgg] = useState(false);

  // Generate golden sparkles once during initial render
  const [sparkles] = useState<Sparkle[]>(() => {
    const newSparkles: Sparkle[] = [];
    for (let i = 0; i < 30; i++) {
      newSparkles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: 8 + Math.random() * 16,
        delay: Math.random() * 5,
      });
    }
    return newSparkles;
  });

  useEffect(() => {
    // Stagger the appearance of sections
    setTimeout(() => setShowSection1(true), 500);
    setTimeout(() => setShowSection2(true), 1500);
    setTimeout(() => setShowButton(true), 2500);
  }, []);

  const handleDealHover = () => {
    setDealHoverCount(prev => prev + 1);
    if (dealHoverCount + 1 >= 3) {
      setShowDealEasterEgg(true);
      setTimeout(() => {
        setShowDealEasterEgg(false);
        setDealHoverCount(0);
      }, 3000);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 overflow-hidden flex items-center justify-center">
      {/* Golden sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute animate-sparkle"
            style={{
              left: `${sparkle.x}%`,
              top: `${sparkle.y}%`,
              fontSize: `${sparkle.size}px`,
              animationDelay: `${sparkle.delay}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-5xl px-4">
        {/* Section 1: Romantic message */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            showSection1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="mb-8">
            <span className="text-7xl animate-pulse">💖</span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-amber-600 mb-6">
            Tak teda... to bude
          </h1>

          <p className="text-2xl md:text-3xl text-amber-500 mb-6 font-light leading-relaxed">
            Priprav sa na najkrajší Valentín ever! 🌹
          </p>

          <p className="text-xl md:text-2xl text-amber-500/80 leading-relaxed">
            Bude to romantické, zábavné a plné prekvapení
          </p>

          <div className="flex justify-center gap-4 mt-6 text-4xl">
            <span className="animate-bounce animation-delay-0">💝</span>
            <span className="animate-bounce animation-delay-200">🎉</span>
            <span className="animate-bounce animation-delay-400">🥂</span>
            <span className="animate-bounce animation-delay-600">🍫</span>
          </div>
        </div>

        {/* Decorative separator */}
        <div
          className={`flex items-center justify-center gap-4 mb-16 transition-all duration-1000 ${
            showSection2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent flex-1 max-w-xs"></div>
          <span className="text-4xl">💕</span>
          <div className="h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent flex-1 max-w-xs"></div>
        </div>

        {/* Section 2: Outfit request */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            showSection2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-amber-600 mb-6">
            Ale ešte jedna vec...
          </h2>

          <p className="text-xl md:text-2xl text-amber-500 mb-6 leading-relaxed">
            Budeš mať na sebe niečo extra pekné? 👗✨
          </p>

          <p className="text-lg md:text-xl text-amber-500/80 mb-4">
            (Niečo, v čom sa cítiš ako princezná 👑)
          </p>

          <div className="inline-flex items-center gap-3 text-3xl my-6">
            <span className="animate-wiggle animation-delay-0">👠</span>
            <span className="animate-wiggle animation-delay-200">💄</span>
            <span className="animate-wiggle animation-delay-400">💍</span>
            <span className="animate-wiggle animation-delay-600">👗</span>
          </div>

          <p className="text-lg text-amber-500/70 italic">
            Lebo ja sa tiež vyparádiiiim 😎✨
          </p>
        </div>

        {/* "Deal?" with hover easter egg */}
        <div className="text-center mb-12">
          <p
            className="text-3xl md:text-4xl font-serif font-bold text-amber-600 inline-block cursor-pointer select-none hover:scale-110 transition-transform duration-300"
            onMouseEnter={handleDealHover}
          >
            Deal? 🤝
          </p>

          {showDealEasterEgg && (
            <div className="mt-4 bg-amber-600 text-white px-6 py-3 rounded-full text-lg font-semibold animate-bounce-in inline-block shadow-lg">
              Vedel som že súhlasíš! Si naj! 🥰💕
            </div>
          )}
        </div>

        {/* Continue button */}
        {showButton && (
          <div className="text-center animate-fade-in">
            <button
              onClick={onComplete}
              className="group relative px-12 py-5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xl font-bold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10">Deal! Pokračuj! 💛</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            {dealHoverCount === 0 && (
              <p className="mt-6 text-sm text-amber-400 italic">
                (Skús si ponahádzať myšou na &quot;Deal?&quot; 👆)
              </p>
            )}
          </div>
        )}
      </div>

      {/* Decorative corner elements */}
      <div className="absolute top-10 left-10 text-6xl animate-spin-slow opacity-20">⭐</div>
      <div className="absolute top-20 right-20 text-5xl animate-spin-slow opacity-20 animation-delay-1000">🌟</div>
      <div className="absolute bottom-20 left-20 text-5xl animate-spin-slow opacity-20 animation-delay-2000">💫</div>
      <div className="absolute bottom-10 right-10 text-6xl animate-spin-slow opacity-20 animation-delay-1500">✨</div>

      <style jsx>{`
        @keyframes sparkle {
          0%, 100% {
            opacity: 0;
            transform: scale(0) rotate(0deg);
          }
          50% {
            opacity: 1;
            transform: scale(1) rotate(180deg);
          }
        }

        @keyframes wiggle {
          0%, 100% {
            transform: rotate(-5deg);
          }
          50% {
            transform: rotate(5deg);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes bounce-in {
          0% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            opacity: 1;
            transform: scale(1);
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

        .animate-sparkle {
          animation: sparkle 3s ease-in-out infinite;
        }

        .animate-wiggle {
          animation: wiggle 1s ease-in-out infinite;
          display: inline-block;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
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

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-1500 {
          animation-delay: 1.5s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
}
