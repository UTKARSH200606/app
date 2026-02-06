import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Heart, Home, RotateCcw, Sparkles } from 'lucide-react';
import Confetti from 'react-confetti';
import { resultMessages } from '../mock';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, total } = location.state || { score: 0, total: 8 };
  
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    // Stop confetti after 5 seconds
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const percentage = (score / total) * 100;

  const getResultMessage = () => {
    if (score === total) return resultMessages.perfect;
    if (score >= 6) return resultMessages.excellent;
    if (score >= 4) return resultMessages.good;
    return resultMessages.learning;
  };

  const result = getResultMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-100 to-red-100 py-12 px-4 relative overflow-hidden">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={200}
          recycle={false}
          colors={['#FF1744', '#FF69B4', '#FFB6C1', '#FFC0CB', '#E91E63']}
        />
      )}

      {/* Decorative hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Heart className="absolute top-10 left-10 text-red-300 opacity-30 animate-pulse" size={80} fill="currentColor" />
        <Heart className="absolute top-32 right-16 text-pink-300 opacity-25 animate-pulse" size={60} fill="currentColor" />
        <Heart className="absolute bottom-24 left-20 text-rose-300 opacity-30 animate-pulse" size={70} fill="currentColor" />
        <Heart className="absolute bottom-40 right-24 text-red-300 opacity-25 animate-pulse" size={90} fill="currentColor" />
      </div>

      <div className="container mx-auto max-w-3xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="text-yellow-500 animate-spin-slow" size={40} />
            <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-rose-600">
              Quiz Results
            </h1>
            <Sparkles className="text-yellow-500 animate-spin-slow" size={40} />
          </div>
        </div>

        {/* Results card */}
        <Card className="bg-white/90 backdrop-blur-sm shadow-2xl border-4 border-pink-300 mb-8">
          <CardContent className="p-10">
            {/* Score display */}
            <div className="text-center mb-8">
              <div className="inline-block relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-red-400 to-pink-400 flex items-center justify-center shadow-2xl mx-auto mb-6 animate-scale-in">
                  <div className="w-40 h-40 rounded-full bg-white flex flex-col items-center justify-center">
                    <span className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
                      {score}
                    </span>
                    <span className="text-2xl text-gray-600 font-medium">/ {total}</span>
                  </div>
                </div>
                <Heart 
                  className="absolute -top-4 -right-4 text-red-500 animate-bounce" 
                  size={48} 
                  fill="currentColor" 
                />
              </div>

              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                {result.title}
              </h2>
              <p className="text-xl text-gray-700 mb-6">
                {result.message}
              </p>

              {/* Percentage bar */}
              <div className="max-w-md mx-auto">
                <div className="bg-pink-200 rounded-full h-6 overflow-hidden mb-2">
                  <div
                    className="bg-gradient-to-r from-red-500 to-pink-500 h-full flex items-center justify-center transition-all duration-1000 ease-out"
                    style={{ width: `${percentage}%` }}
                  >
                    <span className="text-white text-sm font-bold">{Math.round(percentage)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Special message */}
            <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-6 mb-8 border-2 border-pink-200">
              <p className="text-center text-lg text-gray-700 italic">
                {score === total 
                  ? "You know each other perfectly! Your connection is truly magical. 💕"
                  : score >= 6
                  ? "You have an amazing connection! Keep making beautiful memories together. 💖"
                  : score >= 4
                  ? "You're on a wonderful journey of getting to know each other better! 💗"
                  : "Every day is a chance to learn more about each other. Keep growing together! 💝"
                }
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => navigate('/quiz')}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-6 text-lg"
              >
                <RotateCcw className="mr-2" size={20} />
                Try Again
              </Button>
              <Button
                onClick={() => navigate('/')}
                variant="outline"
                className="border-2 border-pink-400 text-pink-600 hover:bg-pink-50 px-8 py-6 text-lg"
              >
                <Home className="mr-2" size={20} />
                Back Home
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Footer message */}
        <div className="text-center">
          <p className="text-rose-700 text-lg font-medium">
            Thank you for playing! 💕
          </p>
        </div>
      </div>
    </div>
  );
};

export default Results;
