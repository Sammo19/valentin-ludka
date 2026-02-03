'use client';

import { useState, useRef } from 'react';

interface PlayfulButtonsProps {
  onYes: () => void;
}

interface ConfettiPiece {
  id: number;
  left: number;
  animationDuration: number;
  delay: number;
  color: string;
  rotation: number;
}

export default function PlayfulButtons({ onYes }: PlayfulButtonsProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noButtonSize, setNoButtonSize] = useState(1);
  const [hoverCount, setHoverCount] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const [noButtonVisible, setNoButtonVisible] = useState(true);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const sadMessages = [
    "Ale no tak... 🥺",
    "Si si istá? 😢",
    "Prosíííím 🙏",
    "Aspoň to skús 💔",
    "Posledná šanca! 😭",
    "Fakt nie? 🥺",
    "*smutné zvuky* 😿",
  ];

  const [currentMessage, setCurrentMessage] = useState(0);

  // Generate random position for No button (avoiding Yes button)
  const moveNoButton = () => {
    if (!noButtonRef.current) return;

    const container = noButtonRef.current.parentElement;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const buttonRect = noButtonRef.current.getBoundingClientRect();

    const maxX = containerRect.width - buttonRect.width - 40;
    const maxY = containerRect.height - buttonRect.height - 40;

    // Generate position that avoids the center (where Yes button is)
    let newX, newY;
    let attempts = 0;
    const minDistance = 150 * yesButtonSize; // Minimum distance from center, scales with Yes button

    do {
      newX = Math.random() * maxX - maxX / 2;
      newY = Math.random() * maxY - maxY / 2;

      // Calculate distance from center (where Yes button is)
      const distance = Math.sqrt(newX * newX + newY * newY);

      // If far enough from center, use this position
      if (distance > minDistance) {
        break;
      }

      attempts++;
    } while (attempts < 20); // Try up to 20 times

    setNoButtonPosition({ x: newX, y: newY });
    setHoverCount(prev => prev + 1);

    // Shrink No button
    setNoButtonSize(prev => Math.max(0.3, prev - 0.1));

    // Grow Yes button
    setYesButtonSize(prev => Math.min(2, prev + 0.15));

    // Change message
    setCurrentMessage(prev => (prev + 1) % sadMessages.length);

    // Make No button disappear after 7 attempts
    if (hoverCount >= 6) {
      setNoButtonVisible(false);
    }
  };

  const handleYesClick = () => {
    // Generate confetti
    const newConfetti: ConfettiPiece[] = [];
    const colors = ['#ec4899', '#f43f5e', '#ef4444', '#f97316', '#fbbf24', '#a855f7'];

    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        left: Math.random() * 100,
        animationDuration: 2 + Math.random() * 2,
        delay: Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
      });
    }

    setConfetti(newConfetti);
    setShowConfetti(true);

    // Proceed to next stage after confetti animation
    setTimeout(() => {
      onYes();
    }, 2000);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 overflow-hidden flex items-center justify-center">
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-50">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-3 h-3 animate-confetti-fall"
              style={{
                left: `${piece.left}%`,
                backgroundColor: piece.color,
                animationDuration: `${piece.animationDuration}s`,
                animationDelay: `${piece.delay}s`,
                transform: `rotate(${piece.rotation}deg)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-3xl">
        {/* Question */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-rose-600 mb-8 animate-fade-in">
          Budeš so mnou na Valentína?
        </h1>

        {/* Buttons container */}
        <div className="relative h-64 flex items-center justify-center gap-8 mb-8">
          {/* Yes button */}
          <button
            onClick={handleYesClick}
            className="px-12 py-6 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-2xl font-bold rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 z-20"
            style={{
              transform: `scale(${yesButtonSize})`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            Áno! 💚
          </button>

          {/* No button - moves away on hover */}
          {noButtonVisible && (
            <button
              ref={noButtonRef}
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              className="absolute px-12 py-6 bg-gradient-to-r from-gray-400 to-gray-500 text-white text-2xl font-bold rounded-full shadow-lg transition-all duration-300"
              style={{
                left: '60%',
                top: '50%',
                transform: `translate(${noButtonPosition.x}px, ${noButtonPosition.y}px) scale(${noButtonSize})`,
                transition: 'transform 0.3s ease-out',
              }}
            >
              Nie 😔
            </button>
          )}
        </div>

        {/* Sad message that changes */}
        <div className="min-h-[3rem] mb-8">
          {hoverCount > 0 && noButtonVisible && (
            <p
              key={currentMessage}
              className="text-2xl text-rose-500 animate-bounce-in font-medium"
            >
              {sadMessages[currentMessage]}
            </p>
          )}
        </div>

        {/* Message when No button disappears */}
        {!noButtonVisible && (
          <div className="mb-8 animate-fade-in">
            <p className="text-xl text-rose-500 font-semibold mb-4">
              Vidíš? Ani &quot;Nie&quot; tlačidlo ťa neopustilo tak ako ja! 😄
            </p>
            <p className="text-lg text-rose-400">
              (Tak čo, bude to Áno? 👉👈)
            </p>
          </div>
        )}

        {/* Hint text */}
        {hoverCount === 0 && (
          <p className="mt-12 text-sm text-rose-400 animate-fade-in-delay italic">
            (Skús to &quot;Nie&quot; tlačidlo... Ak sa odvážiš 😏)
          </p>
        )}

        {/* Progress indicator */}
        {hoverCount > 0 && hoverCount < 7 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  i < hoverCount ? 'bg-rose-400' : 'bg-rose-200'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Decorative hearts */}
      <div className="absolute top-10 left-10 text-6xl animate-pulse opacity-20">💕</div>
      <div className="absolute top-20 right-20 text-4xl animate-pulse opacity-20 animation-delay-1000">💖</div>
      <div className="absolute bottom-20 left-20 text-5xl animate-pulse opacity-20 animation-delay-2000">💝</div>
      <div className="absolute bottom-10 right-10 text-6xl animate-pulse opacity-20 animation-delay-1500">💗</div>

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

        @keyframes bounce-in {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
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

        .animate-confetti-fall {
          animation: confetti-fall linear forwards;
        }

        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.5s forwards;
          opacity: 0;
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
