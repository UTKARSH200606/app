import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Heart, Home, X } from 'lucide-react';

const FindMyHeart = () => {
  const navigate = useNavigate();
  const [heartsFound, setHeartsFound] = useState(0);
  const [revealedSpots, setRevealedSpots] = useState([]);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [confetti, setConfetti] = useState([]);

  // Hiding spots with emojis
  const hidingSpots = [
    { id: 1, emoji: '💐', hasHeart: false },
    { id: 2, emoji: '🎁', hasHeart: false },
    { id: 3, emoji: '🎁', hasHeart: false },
    { id: 4, emoji: '🧸', hasHeart: false },
    { id: 5, emoji: '☁️', hasHeart: true },
    { id: 6, emoji: '🧁', hasHeart: true },
    { id: 7, emoji: '🌹', hasHeart: false },
    { id: 8, emoji: '🧸', hasHeart: true },
    { id: 9, emoji: '🎁', hasHeart: false },
    { id: 10, emoji: '💌', hasHeart: false },
    { id: 11, emoji: '🍬', hasHeart: false },
    { id: 12, emoji: '💐', hasHeart: false },
  ];

  const createSparkles = (x, y) => {
    const newSparkles = Array.from({ length: 15 }, (_, i) => ({
      id: Date.now() + i,
      x,
      y,
      angle: (360 / 15) * i,
    }));
    setSparkles((prev) => [...prev, ...newSparkles]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.find((ns) => ns.id === s.id)));
    }, 1000);
  };

  const createConfetti = () => {
    const colors = ['#FF69B4', '#FF1493', '#FF69B4', '#FFB6C1', '#FFC0CB'];
    const newConfetti = Array.from({ length: 50 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
    }));
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 3000);
  };

  const handleSpotClick = (spot, index, e) => {
    if (revealedSpots.includes(index)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    setRevealedSpots([...revealedSpots, index]);

    if (spot.hasHeart) {
      createSparkles(x, y);
      const newCount = heartsFound + 1;
      setHeartsFound(newCount);
      
      if (newCount === 3) {
        setTimeout(() => {
          setShowEnvelope(true);
          createConfetti();
        }, 800);
      }
    }
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    setTimeout(() => {
      setShowLetter(true);
    }, 800);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-100 via-purple-100 to-red-100">
      {/* Background animated shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-64 h-64 bg-pink-200 rounded-full opacity-20 animate-float" style={{ top: '10%', left: '10%' }} />
        <div className="absolute w-96 h-96 bg-purple-200 rounded-full opacity-20 animate-float-delayed" style={{ top: '50%', right: '10%' }} />
        <div className="absolute w-48 h-48 bg-red-200 rounded-full opacity-20 animate-float-slow" style={{ bottom: '10%', left: '50%' }} />
      </div>

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute pointer-events-none"
          style={{
            left: sparkle.x,
            top: sparkle.y,
            transform: `translate(-50%, -50%) rotate(${sparkle.angle}deg) translateY(0)`,
            animation: 'sparkleMove 1s ease-out forwards',
          }}
        >
          <span className="text-2xl">✨</span>
        </div>
      ))}

      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0 w-3 h-3 rounded-full pointer-events-none"
          style={{
            left: `${piece.x}%`,
            backgroundColor: piece.color,
            animation: `confettiFall 3s ease-out forwards ${piece.delay}s`,
          }}
        />
      ))}

      {/* Game Stage */}
      {!showEnvelope && (
        <div className="relative z-10 container mx-auto px-4 py-12">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="mb-4 text-rose-600 hover:text-rose-700 hover:bg-rose-100"
          >
            <Home className="mr-2" size={20} />
            Back Home
          </Button>

          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-red-600 to-purple-600 mb-4">
              Find My Heart
            </h1>
            <p className="text-xl text-gray-700 mb-6">
              I've hidden 3 hearts inside these gifts and surprises.<br />
              Click them to find where my heart lies! 💕
            </p>
            <div className="inline-block bg-white/80 backdrop-blur-sm rounded-full px-8 py-4 shadow-lg border-2 border-pink-300">
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
                Hearts Found: {heartsFound}/3
              </span>
            </div>
          </div>

          {/* Hiding Spots Grid */}
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {hidingSpots.map((spot, index) => (
              <button
                key={spot.id}
                onClick={(e) => handleSpotClick(spot, index, e)}
                disabled={revealedSpots.includes(index)}
                className={`aspect-square rounded-2xl flex items-center justify-center text-6xl transition-all duration-300 ${
                  revealedSpots.includes(index)
                    ? spot.hasHeart
                      ? 'bg-gradient-to-br from-red-400 to-pink-400 scale-110 shadow-2xl'
                      : 'bg-gray-200 opacity-50 scale-95'
                    : 'bg-white/80 backdrop-blur-sm hover:scale-110 hover:shadow-xl hover:bg-gradient-to-br hover:from-pink-100 hover:to-purple-100 cursor-pointer shadow-lg'
                }`}
                style={{
                  animation: !revealedSpots.includes(index) && spot.hasHeart ? 'pulse 2s infinite' : '',
                }}
              >
                {revealedSpots.includes(index) && spot.hasHeart ? '❤️' : spot.emoji}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Envelope Stage */}
      {showEnvelope && !showLetter && (
        <div className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-red-600 mb-12 animate-fade-in">
            You found them all! 💝
          </h2>

          <div className={`relative ${envelopeOpened ? 'envelope-open' : ''}`}>
            {/* Envelope */}
            <div className="relative w-80 h-64 mb-8 animate-scale-in">
              {/* Envelope body */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg shadow-2xl" />
              
              {/* Envelope flap */}
              <div
                className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-br from-red-500 to-pink-600 origin-top transition-transform duration-1000 ${
                  envelopeOpened ? 'rotate-180' : ''
                }`}
                style={{
                  clipPath: 'polygon(0 0, 50% 80%, 100% 0)',
                }}
              />
              
              {/* Heart seal */}
              <div
                className={`absolute top-20 left-1/2 transform -translate-x-1/2 text-6xl transition-all duration-500 ${
                  envelopeOpened ? 'scale-0 opacity-0' : 'scale-100'
                }`}
              >
                ❤️
              </div>

              {/* Letter peeking out */}
              <div
                className={`absolute bottom-4 left-1/2 transform -translate-x-1/2 w-64 h-48 bg-white rounded-lg shadow-xl transition-transform duration-1000 ${
                  envelopeOpened ? 'translate-y-[-100px]' : 'translate-y-0'
                }`}
              >
                <div className="p-6 text-gray-600 text-sm">
                  <div className="h-2 bg-gray-200 rounded mb-2" />
                  <div className="h-2 bg-gray-200 rounded mb-2" />
                  <div className="h-2 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
            </div>

            {!envelopeOpened && (
              <Button
                onClick={handleOpenEnvelope}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-12 py-6 text-xl rounded-full shadow-2xl animate-bounce"
              >
                <Heart className="mr-2" fill="currentColor" />
                Open Me
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Letter View */}
      {showLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 md:p-12 relative animate-scale-in">
            <button
              onClick={() => {
                setShowLetter(false);
                setTimeout(() => navigate('/'), 500);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={32} />
            </button>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600 mb-6 font-serif">
                My Dearest Valentine,
              </h2>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Just like you found these hidden hearts, you've found the deepest parts of my soul.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Every moment with you is a surprise I cherish, a gift I never want to stop opening.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Thank you for being my adventure, my comfort, and my love.
              </p>
              
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Happy Valentine's Day! ❤️
              </p>
              
              <p className="text-gray-600 text-right text-xl italic">
                - Yours forever
              </p>
            </div>

            <Button
              onClick={() => navigate('/')}
              className="mt-8 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-4 rounded-full mx-auto block"
            >
              <Home className="mr-2" size={20} />
              Back Home
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindMyHeart;
