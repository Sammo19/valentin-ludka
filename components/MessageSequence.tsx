'use client';

import { useState, useEffect } from 'react';

interface MessageSequenceProps {
  onComplete: () => void;
}

const messages = [
  {
    id: 1,
    text: "Tak za prvé...",
    subtitle: "Chcem ti povedať pár vecí 💭",
  },
  {
    id: 2,
    text: "Si úžasná, najkrajšia na svete, vtipná a múdra",
    subtitle: "A to sú len tie základné veci 🌟",
  },
  {
    id: 3,
    text: "Milujem každú sekundu s tebou",
    subtitle: "aj keď ma kušeš a štucháš len tak 😄",
  },
  {
    id: 4,
    text: "Si pre mňa enough",
    subtitle: "nechcem nič viac ani nikoho iného len teba 💖",
  },
  {
    id: 5,
    text: "Si moje naj-cute, naj-funny, naj-všetko",
    subtitle: "A bez teba by som bol stratený 🧭💕",
    hasEasterEgg: true,
  },
  {
    id: 6,
    text: "Takže... Budeš so mnou oslavovať Valentína?",
    subtitle: "💕",
  },
];

export default function MessageSequence({ onComplete }: MessageSequenceProps) {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [displayedSubtitle, setDisplayedSubtitle] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [showRoses, setShowRoses] = useState(false);
  const [roseCount, setRoseCount] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [heartBeat, setHeartBeat] = useState(false);
  const [easterEggClicks, setEasterEggClicks] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const currentMessage = messages[currentMessageIndex];

  // Typewriter effect for main text
  useEffect(() => {
    setDisplayedText('');
    setDisplayedSubtitle('');
    setIsTypingComplete(false);
    setShowRoses(false);
    setShowHeart(false);

    let currentIndex = 0;
    const text = currentMessage.text;

    const typingInterval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        // Start typing subtitle
        setTimeout(() => {
          let subtitleIndex = 0;
          const subtitle = currentMessage.subtitle;

          const subtitleInterval = setInterval(() => {
            if (subtitleIndex < subtitle.length) {
              setDisplayedSubtitle(subtitle.slice(0, subtitleIndex + 1));
              subtitleIndex++;
            } else {
              clearInterval(subtitleInterval);
              setIsTypingComplete(true);

              // Special effects for certain messages
              if (currentMessageIndex === 1) {
                // Show roses for message 2
                setTimeout(() => setShowRoses(true), 500);
                let roses = 0;
                const roseInterval = setInterval(() => {
                  roses++;
                  setRoseCount(roses);
                  if (roses >= 5) clearInterval(roseInterval);
                }, 300);
              } else if (currentMessageIndex === 2) {
                // Show beating heart for message 3
                setTimeout(() => setShowHeart(true), 500);
                setInterval(() => setHeartBeat(prev => !prev), 800);
              }
            }
          }, 30);
        }, 500);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, [currentMessageIndex, currentMessage]);

  const handleNext = () => {
    if (currentMessageIndex < messages.length - 1) {
      setCurrentMessageIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleEasterEggClick = () => {
    if (!currentMessage.hasEasterEgg) return;

    setEasterEggClicks(prev => prev + 1);

    if (easterEggClicks + 1 === 3) {
      setShowEasterEgg(true);
      setTimeout(() => {
        setShowEasterEgg(false);
        setEasterEggClicks(0);
      }, 4000);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 overflow-hidden flex items-center justify-center">
      {/* Progress indicator */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-3">
        {messages.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === currentMessageIndex
                ? 'w-12 bg-purple-500'
                : index < currentMessageIndex
                ? 'w-2 bg-purple-300'
                : 'w-2 bg-purple-200'
            }`}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        {/* Main text with typewriter */}
        <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-purple-600 mb-6 min-h-[4rem] leading-tight">
          {currentMessage.hasEasterEgg ? (
            <>
              {displayedText.split('naj-cute').map((part, index) => (
                <span key={index}>
                  {part}
                  {index < displayedText.split('naj-cute').length - 1 && (
                    <span
                      className="cursor-pointer hover:text-pink-600 transition-colors"
                      onClick={handleEasterEggClick}
                    >
                      naj-cute
                    </span>
                  )}
                </span>
              ))}
            </>
          ) : (
            displayedText
          )}
          {!isTypingComplete && displayedText.length < currentMessage.text.length && (
            <span className="animate-pulse">|</span>
          )}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-purple-500 mb-12 min-h-[3rem] font-light">
          {displayedSubtitle}
          {isTypingComplete === false && displayedSubtitle.length < currentMessage.subtitle.length && (
            <span className="animate-pulse">|</span>
          )}
        </p>

        {/* Roses animation for message 2 */}
        {showRoses && currentMessageIndex === 1 && (
          <div className="flex justify-center gap-4 mb-8 animate-fade-in">
            {Array.from({ length: roseCount }).map((_, i) => (
              <span
                key={i}
                className="text-6xl animate-bounce-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                🌹
              </span>
            ))}
          </div>
        )}

        {/* Beating heart for message 3 */}
        {showHeart && currentMessageIndex === 2 && (
          <div className="mb-8 animate-fade-in">
            <span
              className={`text-8xl inline-block transition-transform duration-300 ${
                heartBeat ? 'scale-125' : 'scale-100'
              }`}
            >
              💓
            </span>
          </div>
        )}

        {/* Easter egg message */}
        {showEasterEgg && (
          <div className="mb-4 bg-purple-600 text-white px-6 py-3 rounded-full text-lg font-semibold animate-bounce shadow-lg">
            A ty si moje naj-naj-NAJ všetko! 😍💕✨
          </div>
        )}

        {/* Next/Continue button */}
        {isTypingComplete && (
          <button
            onClick={handleNext}
            className="group relative px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 animate-fade-in"
          >
            <span className="relative z-10">
              {currentMessageIndex < messages.length - 1 ? 'Ďalej →' : 'Poďme na to! 💕'}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        )}

        {/* Easter egg hint for message 4 */}
        {currentMessage.hasEasterEgg && isTypingComplete && easterEggClicks === 0 && (
          <p className="mt-6 text-sm text-purple-400 animate-fade-in italic">
            (Psst... skús 3x kliknúť na &quot;naj-cute&quot; v texte ↑)
          </p>
        )}

        {/* Message counter */}
        <p className="mt-8 text-sm text-purple-400">
          {currentMessageIndex + 1} / {messages.length}
        </p>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-4xl animate-pulse opacity-20">💜</div>
      <div className="absolute top-40 right-20 text-5xl animate-pulse opacity-20 animation-delay-1000">💖</div>
      <div className="absolute bottom-40 left-20 text-4xl animate-pulse opacity-20 animation-delay-2000">💝</div>
      <div className="absolute bottom-20 right-10 text-5xl animate-pulse opacity-20 animation-delay-1500">💕</div>

      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-float opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${15 + Math.random() * 10}s`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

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

        @keyframes bounce-in {
          0% {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.2) rotate(10deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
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

        .animate-float {
          animation: float linear infinite;
        }

        .animate-bounce-in {
          animation: bounce-in 0.6s ease-out forwards;
          display: inline-block;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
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
