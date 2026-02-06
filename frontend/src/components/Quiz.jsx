import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { quizQuestions } from '../mock';

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [hoveredOption, setHoveredOption] = useState(null);

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswerSelect = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: optionIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score and navigate to results
      let score = 0;
      quizQuestions.forEach((question, index) => {
        if (selectedAnswers[index] === question.correctAnswer) {
          score++;
        }
      });
      navigate('/results', { state: { score, total: quizQuestions.length } });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const question = quizQuestions[currentQuestion];
  const isAnswered = selectedAnswers[currentQuestion] !== undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-red-50 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="text-red-500 animate-pulse" size={32} fill="currentColor" />
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
              Couples Quiz
            </h1>
            <Heart className="text-red-500 animate-pulse" size={32} fill="currentColor" />
          </div>
          <p className="text-rose-700 text-lg">
            Question {currentQuestion + 1} of {quizQuestions.length}
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <Progress value={progress} className="h-3 bg-pink-200" />
        </div>

        {/* Quiz card */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-2xl border-2 border-pink-200">
          <CardHeader className="bg-gradient-to-r from-pink-50 to-rose-50">
            <CardTitle className="text-2xl md:text-3xl text-center text-gray-800">
              {question.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[currentQuestion] === index;
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    onMouseEnter={() => setHoveredOption(index)}
                    onMouseLeave={() => setHoveredOption(null)}
                    className={`w-full p-6 rounded-xl text-left transition-all duration-300 transform border-2 ${
                      isSelected
                        ? 'bg-gradient-to-r from-red-400 to-pink-400 text-white border-red-500 scale-105 shadow-lg'
                        : hoveredOption === index
                        ? 'bg-pink-100 border-pink-300 scale-105 shadow-md'
                        : 'bg-white border-pink-200 hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          isSelected ? 'bg-white text-red-500' : 'bg-pink-100 text-pink-600'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                      </span>
                      {isSelected && <Heart size={24} fill="currentColor" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex justify-between items-center mt-10 gap-4">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                className="border-2 border-pink-300 text-pink-600 hover:bg-pink-50 disabled:opacity-50"
              >
                <ArrowLeft className="mr-2" size={20} />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={!isAnswered}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white disabled:opacity-50 disabled:cursor-not-allowed px-8"
              >
                {currentQuestion === quizQuestions.length - 1 ? 'See Results' : 'Next'}
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Fun encouragement */}
        <div className="text-center mt-8">
          <p className="text-pink-600 italic">
            💕 Every answer brings you closer to the results! 💕
          </p>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
