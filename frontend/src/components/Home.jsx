import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Heart, Sparkles } from 'lucide-react';
import { loveQuotes } from '../mock';

const Home = () => {
  const navigate = useNavigate();
  const [hearts, setHearts] = useState([]);
  const [currentQuote, setCurrentQuote] = useState(0);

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
            onClick={() => navigate('/quiz')}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white text-xl px-12 py-8 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 hover:shadow-pink-500/50"
          >
            <Heart className="mr-3" size={24} fill="currentColor" />
            Start the Quiz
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
