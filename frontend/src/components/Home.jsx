import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Heart, Sparkles } from 'lucide-react';
import { loveQuotes } from '../mock';

const Home = () => {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showValentineQuestion, setShowValentineQuestion] = useState(true);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [noClickCount, setNoClickCount] = useState(0);
  const [yesButtonSize, setYesButtonSize] = useState(1);
  const [sadMessage, setSadMessage] = useState('');

  const sadMessages = [
    "Really? You're breaking my heart... 💔",
    "Please? I would be very upset... 🥺",
    "You're making me sad... 😢",
    "I might cry if you say no... 😭",
    "Think of all the good times... 🥹",
    "My heart is breaking... 💔",
    "Please reconsider... 🙏",
    "You're killing me here... 😫",
    "I'll be so lonely... 😞",
    "Don't do this to me... 😔"
  ];

  useEffect(() => {
    // Rotate quotes every 5 seconds
    const quoteInterval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % loveQuotes.length);
    }, 5000);

    return () => clearInterval(quoteInterval);
  }, []);

  const createFloatingHeart = (e) => {
    const heart = {
      id: Date.now() + Math.random(),
      x: e.clientX,
      y: e.clientY,
    };
    setHearts((prev) => [...prev, heart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    }, 2000);
  };

  const handleNoHover = () => {
    // Move button to random position
    const randomX = Math.random() * (window.innerWidth - 200);
    const randomY = Math.random() * (window.innerHeight - 100);
    setNoButtonPosition({ x: randomX, y: randomY });
    
    // Show sad message
    const randomMessage = sadMessages[Math.floor(Math.random() * sadMessages.length)];
    setSadMessage(randomMessage);
    
    // Increase yes button size
    setYesButtonSize((prev) => Math.min(prev + 0.15, 2.5));
    
    // Increment click count
    setNoClickCount((prev) => prev + 1);
  };

  const handleYesClick = () => {
    // Create celebration hearts
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        createFloatingHeart({ clientX: randomX, clientY: randomY });
      }, i * 50);
    }
    
    // Show main content after animation
    setTimeout(() => {
      setShowValentineQuestion(false);
    }, 1500);
  };

  if (showValentineQuestion) {
    return (
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-red-50 to-rose-100">
        {/* Floating hearts animation */}
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="floating-heart absolute pointer-events-none z-50"
            style={{
              left: heart.x,
              top: heart.y,
            }}
          >
            <Heart className="text-red-400" fill="currentColor" size={24} />
          </div>
        ))}

        {/* Decorative background hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Heart className="absolute top-20 left-10 text-pink-200 opacity-40 animate-pulse" size={60} fill="currentColor" />
          <Heart className="absolute top-40 right-20 text-red-200 opacity-30 animate-pulse" size={80} fill="currentColor" />
          <Heart className="absolute bottom-32 left-1/4 text-rose-200 opacity-25 animate-pulse" size={50} fill="currentColor" />
          <Heart className="absolute bottom-20 right-1/3 text-pink-300 opacity-35 animate-pulse" size={70} fill="currentColor" />
        </div>

        {/* Main Valentine's Question */}
        <div className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
          <div className="text-center space-y-8 max-w-3xl">
            {/* Animated hearts header */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <Heart className="text-red-500 animate-pulse" size={50} fill="currentColor" />
              <Heart className="text-pink-500 animate-pulse" size={60} fill="currentColor" />
              <Heart className="text-red-500 animate-pulse" size={50} fill="currentColor" />
            </div>

            {/* Main question */}
            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 mb-8 animate-fade-in">
              Will you be my Valentine? 💕
            </h1>

            {/* Sad message display */}
            {sadMessage && (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border-2 border-pink-300 mb-6 animate-scale-in">
                <p className="text-2xl text-gray-700 font-medium">{sadMessage}</p>
              </div>
            )}

            {/* Counter for attempts */}
            {noClickCount > 3 && (
              <p className="text-rose-600 text-lg font-medium animate-bounce">
                You've tried to say no {noClickCount} times! Just say yes already! 😊
              </p>
            )}

            {/* Buttons container */}
            <div className="relative h-40 flex items-center justify-center gap-6 mt-12">
              {/* Yes button - grows bigger with each no attempt */}
              <Button
                onClick={handleYesClick}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 z-10"
                style={{
                  transform: `scale(${yesButtonSize})`,
                  fontSize: `${16 * yesButtonSize}px`,
                  padding: `${12 * yesButtonSize}px ${24 * yesButtonSize}px`,
                }}
              >
                <Heart className="mr-2" size={24 * yesButtonSize} fill="currentColor" />
                Yes! 💖
              </Button>

              {/* No button - runs away */}
              <Button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover}
                variant="outline"
                className="border-2 border-gray-400 text-gray-600 hover:bg-gray-50 rounded-full transition-all duration-200 absolute"
                style={{
                  left: noButtonPosition.x || 'auto',
                  top: noButtonPosition.y || 'auto',
                  position: noClickCount > 0 ? 'fixed' : 'relative',
                }}
              >
                No 😢
              </Button>
            </div>

            <p className="text-pink-600 text-sm mt-8 italic">
              ✨ Hint: The "Yes" button is getting bigger... maybe that's a sign? ✨
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-red-50 to-rose-100"
      onClick={createFloatingHeart}
    >
      {/* Floating hearts animation */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart absolute pointer-events-none"
          style={{
            left: heart.x,
            top: heart.y,
          }}
        >
          <Heart className="text-red-400" fill="currentColor" size={24} />
        </div>
      ))}

      {/* Decorative background hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Heart className="absolute top-20 left-10 text-pink-200 opacity-40" size={60} fill="currentColor" />
        <Heart className="absolute top-40 right-20 text-red-200 opacity-30" size={80} fill="currentColor" />
        <Heart className="absolute bottom-32 left-1/4 text-rose-200 opacity-25" size={50} fill="currentColor" />
        <Heart className="absolute bottom-20 right-1/3 text-pink-300 opacity-35" size={70} fill="currentColor" />
      </div>

      {/* Main content */}
      <div className="relative z-10 container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center space-y-8 max-w-3xl">
          {/* Animated hearts header */}
          <div className="flex items-center justify-center gap-4 mb-6 animate-pulse">
            <Heart className="text-red-500" size={40} fill="currentColor" />
            <Sparkles className="text-pink-500" size={32} />
            <Heart className="text-red-500" size={40} fill="currentColor" />
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 mb-6 animate-fade-in">
            Happy Valentine's Day!
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-rose-700 font-medium mb-8">
            How Well Do You Know Me?
          </p>

          {/* Love quote carousel */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-lg border-2 border-pink-200 mb-10 transition-all duration-500">
            <p className="text-lg md:text-xl italic text-gray-700 min-h-[60px] flex items-center justify-center">
              "{loveQuotes[currentQuote]}"
            </p>
          </div>

          {/* CTA Button */}
          <Button
            onClick={() => navigate('/find-my-heart')}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-xl px-12 py-8 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50"
          >
            <Heart className="mr-3" size={24} fill="currentColor" />
            Find My Heart
            <Heart className="ml-3" size={24} fill="currentColor" />
          </Button>

          {/* Fun instruction */}
          <p className="text-pink-600 text-sm mt-6 animate-bounce">
            ✨ Click anywhere to spread some love! ✨
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 py-6 text-center">
        <p className="text-rose-600 font-medium">
          Made with <Heart className="inline text-red-500 mx-1" size={16} fill="currentColor" /> for someone special
        </p>
      </div>
    </div>
  );
};

export default Home;
