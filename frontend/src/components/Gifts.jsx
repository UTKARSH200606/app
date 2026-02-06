import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Home, Sparkles, Calendar, Cake, Gift, ArrowLeft } from 'lucide-react';
import { giftCategories, giftItems } from '../mock';

const Gifts = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);

  const getCategoryIcon = (iconName) => {
    const icons = {
      heart: Heart,
      sparkles: Sparkles,
      calendar: Calendar,
      cake: Cake,
    };
    const Icon = icons[iconName] || Gift;
    return <Icon size={24} />;
  };

  const filteredGifts = selectedCategory === 'All' 
    ? giftItems 
    : giftItems.filter(gift => gift.category === selectedCategory);

  const toggleFavorite = (giftId) => {
    setFavorites(prev => 
      prev.includes(giftId) 
        ? prev.filter(id => id !== giftId)
        : [...prev, giftId]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 py-12 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Button
            onClick={() => navigate('/')}
            variant="ghost"
            className="mb-4 text-rose-600 hover:text-rose-700 hover:bg-rose-100"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back Home
          </Button>
          
          <div className="flex items-center justify-center gap-3 mb-4">
            <Gift className="text-red-500 animate-pulse" size={40} />
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
              Perfect Valentine's Gifts
            </h1>
            <Gift className="text-red-500 animate-pulse" size={40} />
          </div>
          <p className="text-rose-700 text-lg max-w-2xl mx-auto">
            Thoughtfully curated gift ideas to make this Valentine's Day unforgettable
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-10">
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              onClick={() => setSelectedCategory('All')}
              className={`rounded-full px-6 py-3 transition-all duration-300 ${
                selectedCategory === 'All'
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-pink-200 hover:border-pink-400'
              }`}
            >
              <Heart className="mr-2" size={18} fill={selectedCategory === 'All' ? 'currentColor' : 'none'} />
              All Gifts
            </Button>
            {giftCategories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.name)}
                className={`rounded-full px-6 py-3 transition-all duration-300 ${
                  selectedCategory === category.name
                    ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-pink-200 hover:border-pink-400'
                }`}
              >
                <span className="mr-2">{getCategoryIcon(category.icon)}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Favorites Counter */}
        {favorites.length > 0 && (
          <div className="text-center mb-8">
            <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-lg px-6 py-3">
              <Heart className="mr-2" size={18} fill="currentColor" />
              {favorites.length} favorite{favorites.length !== 1 ? 's' : ''} selected
            </Badge>
          </div>
        )}

        {/* Gift Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGifts.map((gift) => (
            <Card 
              key={gift.id} 
              className="bg-white/80 backdrop-blur-sm shadow-xl border-2 border-pink-200 hover:border-pink-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden group"
            >
              {/* Gift Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={gift.image}
                  alt={gift.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(gift.id)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:scale-110 transition-transform duration-200"
                >
                  <Heart
                    size={24}
                    className={favorites.includes(gift.id) ? 'text-red-500' : 'text-gray-400'}
                    fill={favorites.includes(gift.id) ? 'currentColor' : 'none'}
                  />
                </button>

                {/* Category Badge */}
                <Badge className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1">
                  {gift.category}
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-2xl text-gray-800 flex items-start justify-between">
                  {gift.title}
                </CardTitle>
                <p className="text-rose-600 font-semibold text-lg mt-2">
                  {gift.priceRange}
                </p>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-gray-700">
                  {gift.description}
                </p>
                
                <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-3 border border-pink-200">
                  <p className="text-sm text-gray-700 flex items-center gap-2">
                    <Sparkles size={16} className="text-pink-500" />
                    <span className="font-medium">Why it's special:</span>
                  </p>
                  <p className="text-sm text-gray-600 mt-1 italic">
                    {gift.whySpecial}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredGifts.length === 0 && (
          <div className="text-center py-20">
            <Heart className="mx-auto text-pink-300 mb-4" size={60} />
            <p className="text-gray-600 text-xl">No gifts found in this category</p>
          </div>
        )}

        {/* Footer CTA */}
        <div className="text-center mt-16 bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-pink-200">
          <h3 className="text-3xl font-bold text-gray-800 mb-4">
            Can't Decide? 💕
          </h3>
          <p className="text-gray-700 text-lg mb-6 max-w-2xl mx-auto">
            Remember, the best gift is the one that comes from your heart. 
            Consider what makes her smile and what shows how much you care!
          </p>
          <Button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-full"
          >
            <Home className="mr-2" size={20} />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Gifts;
