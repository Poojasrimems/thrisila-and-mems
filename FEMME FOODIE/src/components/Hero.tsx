import React from 'react';
import { Search, TrendingUp, Award, Globe } from 'lucide-react';

interface HeroProps {
  onSearchClick: () => void;
  onExploreClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onSearchClick, onExploreClick }) => {
  return (
    <div className="relative bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-orange-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-red-400 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 w-24 h-24 bg-green-400 rounded-full blur-xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Discover
                <span className="text-orange-500 block">Global Flavors</span>
                at Home
              </h1>
              <p className="text-lg lg:text-xl text-gray-600 max-w-xl">
                Explore over 500+ authentic recipes from around the world. From spicy Indian curries to fresh Mediterranean salads, find your next favorite dish.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onSearchClick}
                className="flex items-center justify-center space-x-2 bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Search className="h-5 w-5" />
                <span className="font-semibold">Find Recipes</span>
              </button>
              <button 
                onClick={onExploreClick}
                className="flex items-center justify-center space-x-2 border-2 border-orange-500 text-orange-500 px-8 py-4 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                <Globe className="h-5 w-5" />
                <span className="font-semibold">Explore Cuisines</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-orange-500">500+</div>
                <div className="text-sm text-gray-600">Recipes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-green-500">15+</div>
                <div className="text-sm text-gray-600">Cuisines</div>
              </div>
              <div className="text-center">
                <div className="text-2xl lg:text-3xl font-bold text-red-500">10K+</div>
                <div className="text-sm text-gray-600">Happy Cooks</div>
              </div>
            </div>
          </div>

          {/* Hero Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div className="space-y-4 lg:space-y-6">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400" 
                    alt="Delicious pasta dish"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=400" 
                    alt="Fresh salad bowl"
                    className="w-full h-32 lg:h-40 object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 lg:space-y-6 pt-8">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=400" 
                    alt="Gourmet burger"
                    className="w-full h-32 lg:h-40 object-cover"
                  />
                </div>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src="https://images.pexels.com/photos/1410236/pexels-photo-1410236.jpeg?auto=compress&cs=tinysrgb&w=400" 
                    alt="Asian cuisine"
                    className="w-full h-48 lg:h-64 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
              <TrendingUp className="h-6 w-6 text-green-500" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg">
              <Award className="h-6 w-6 text-yellow-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;