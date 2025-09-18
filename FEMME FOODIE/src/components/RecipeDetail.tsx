import React from 'react';
import { X, Clock, Users, ChefHat, Star, Heart, Share2, Printer as Print } from 'lucide-react';
import { Recipe } from '../types/Recipe';

interface RecipeDetailProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, isOpen, onClose }) => {
  if (!isOpen || !recipe) return null;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeColor = (type: string) => {
    return type === 'Veg' ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl">
          {/* Header */}
          <div className="relative">
            <img 
              src={recipe.image} 
              alt={recipe.title}
              className="w-full h-64 md:h-80 object-cover rounded-t-xl"
            />
            <div className="absolute top-4 right-4">
              <button
                onClick={onClose}
                className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(recipe.type)}`}>
                {recipe.type}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                {recipe.difficulty}
              </span>
              {recipe.featured && (
                <span className="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-600">
                  Featured
                </span>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8">
            {/* Title and Info */}
            <div className="mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                    {recipe.title}
                  </h1>
                  <p className="text-gray-600 flex items-center">
                    <ChefHat className="h-4 w-4 mr-1" />
                    {recipe.cuisine} • {recipe.region}
                  </p>
                </div>
                
                <div className="flex items-center space-x-2 mt-4 md:mt-0">
                  <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50">
                    <Heart className="h-5 w-5" />
                  </button>
                  <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50">
                    <Share2 className="h-5 w-5" />
                  </button>
                  <button className="p-2 border border-gray-300 rounded-full hover:bg-gray-50">
                    <Print className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 text-lg mb-4">{recipe.description}</p>

              {/* Recipe Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <Clock className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                  <div className="text-sm text-gray-600">Cook Time</div>
                  <div className="font-semibold">{recipe.cookingTime} mins</div>
                </div>
                <div className="text-center">
                  <Users className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                  <div className="text-sm text-gray-600">Servings</div>
                  <div className="font-semibold">{recipe.servings}</div>
                </div>
                <div className="text-center">
                  <Star className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                  <div className="text-sm text-gray-600">Rating</div>
                  <div className="font-semibold">{recipe.rating}/5</div>
                </div>
                <div className="text-center">
                  <ChefHat className="h-5 w-5 mx-auto mb-1 text-orange-500" />
                  <div className="text-sm text-gray-600">Level</div>
                  <div className="font-semibold">{recipe.difficulty}</div>
                </div>
              </div>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Ingredients */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Ingredients</h2>
                <ul className="space-y-2">
                  {recipe.ingredients.map((ingredient, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-gray-700">{ingredient}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instructions */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
                <ol className="space-y-4">
                  {recipe.instructions.map((instruction, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3 flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {recipe.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;