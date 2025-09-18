import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RecipeCard from './components/RecipeCard';
import SearchFilter from './components/SearchFilter';
import RecipeDetail from './components/RecipeDetail';
import Login from './components/Login';
import Footer from './components/Footer';
import { recipes } from './data/recipes';
import { Recipe, FilterOptions } from './types/Recipe';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isRecipeDetailOpen, setIsRecipeDetailOpen] = useState(false);
  
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    cuisine: 'All',
    type: 'All',
    difficulty: 'All',
    maxTime: 120,
    tags: []
  });

  // Filter recipes based on current filters and page
  const filteredRecipes = useMemo(() => {
    let filtered = recipes;

    // Filter by page type
    if (currentPage === 'veg') {
      filtered = filtered.filter(recipe => recipe.type === 'Veg');
    } else if (currentPage === 'non-veg') {
      filtered = filtered.filter(recipe => recipe.type === 'Non-Veg');
    }

    // Apply search filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(recipe =>
        recipe.title.toLowerCase().includes(searchLower) ||
        recipe.description.toLowerCase().includes(searchLower) ||
        recipe.cuisine.toLowerCase().includes(searchLower) ||
        recipe.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchLower)
        )
      );
    }

    if (filters.cuisine !== 'All') {
      filtered = filtered.filter(recipe => recipe.cuisine === filters.cuisine);
    }

    if (filters.type !== 'All') {
      filtered = filtered.filter(recipe => recipe.type === filters.type);
    }

    if (filters.difficulty !== 'All') {
      filtered = filtered.filter(recipe => recipe.difficulty === filters.difficulty);
    }

    filtered = filtered.filter(recipe => recipe.cookingTime <= filters.maxTime);

    if (filters.tags.length > 0) {
      filtered = filtered.filter(recipe =>
        filters.tags.some(tag => recipe.tags.includes(tag))
      );
    }

    return filtered;
  }, [filters, currentPage]);

  const featuredRecipes = recipes.filter(recipe => recipe.featured);

  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsRecipeDetailOpen(true);
  };

  const handleSearchToggle = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const handleExploreClick = () => {
    setCurrentPage('recipes');
  };

  const getPageTitle = () => {
    switch (currentPage) {
      case 'home': return null;
      case 'recipes': return 'All Recipes';
      case 'veg': return 'Vegetarian Recipes';
      case 'non-veg': return 'Non-Vegetarian Recipes';
      case 'about': return 'About Femme Foodie';
      default: return 'Recipes';
    }
  };

  const getPageDescription = () => {
    switch (currentPage) {
      case 'recipes': return 'Discover our complete collection of global recipes';
      case 'veg': return 'Delicious vegetarian dishes from around the world';
      case 'non-veg': return 'Savory meat and seafood recipes for every occasion';
      case 'about': return 'Learn more about our mission to bring global flavors to your kitchen';
      default: return '';
    }
  };

  if (currentPage === 'login') {
    return <Login onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onSearchToggle={handleSearchToggle}
      />

      {currentPage === 'home' && (
        <Hero 
          onSearchClick={handleSearchToggle}
          onExploreClick={handleExploreClick}
        />
      )}

      {currentPage === 'about' && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Femme Foodie</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Celebrating the art of cooking and the joy of sharing delicious food from every corner of the world.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-900">Our Story</h2>
              <p className="text-gray-700 leading-relaxed">
                Femme Foodie was born from a passion for authentic global cuisine and the belief that food brings people together. We've carefully curated over 500 recipes from talented home cooks and professional chefs around the world.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Whether you're a beginner cook or a seasoned chef, our recipes are designed to be approachable, authentic, and absolutely delicious. Each recipe includes detailed instructions, cooking tips, and beautiful photography to guide you every step of the way.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">500+</div>
                  <div className="text-gray-600">Tested Recipes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-500">15+</div>
                  <div className="text-gray-600">Global Cuisines</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Cooking preparation"
                className="rounded-lg shadow-md"
              />
              <img 
                src="https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Global spices"
                className="rounded-lg shadow-md mt-8"
              />
            </div>
          </div>
        </div>
      )}

      {/* Recipe Sections */}
      {currentPage !== 'about' && (
        <>
          {/* Featured Recipes (Home page only) */}
          {currentPage === 'home' && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Recipes</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  Hand-picked favorites from our collection that our community loves most
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredRecipes.map((recipe) => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe} 
                    onRecipeClick={handleRecipeClick}
                  />
                ))}
              </div>
            </section>
          )}

          {/* All Recipes Section */}
          {(currentPage === 'recipes' || currentPage === 'veg' || currentPage === 'non-veg' || currentPage === 'home') && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              {getPageTitle() && (
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{getPageTitle()}</h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">{getPageDescription()}</p>
                  <div className="mt-6">
                    <button 
                      onClick={handleSearchToggle}
                      className="bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600 transition-colors"
                    >
                      Search & Filter Recipes
                    </button>
                  </div>
                </div>
              )}

              {/* Recipe Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(currentPage === 'home' ? recipes.slice(0, 6) : filteredRecipes).map((recipe) => (
                  <RecipeCard 
                    key={recipe.id} 
                    recipe={recipe} 
                    onRecipeClick={handleRecipeClick}
                  />
                ))}
              </div>

              {filteredRecipes.length === 0 && currentPage !== 'home' && (
                <div className="text-center py-16">
                  <p className="text-gray-500 text-lg">No recipes found matching your criteria.</p>
                  <button 
                    onClick={() => setFilters({
                      search: '',
                      cuisine: 'All',
                      type: 'All',
                      difficulty: 'All',
                      maxTime: 120,
                      tags: []
                    })}
                    className="mt-4 text-orange-500 hover:text-orange-600 font-medium"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

              {currentPage === 'home' && (
                <div className="text-center mt-12">
                  <button 
                    onClick={() => setCurrentPage('recipes')}
                    className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition-colors"
                  >
                    View All Recipes
                  </button>
                </div>
              )}
            </section>
          )}
        </>
      )}

      <Footer />

      {/* Modals */}
      <SearchFilter 
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        filters={filters}
        onFiltersChange={setFilters}
      />

      <RecipeDetail 
        recipe={selectedRecipe}
        isOpen={isRecipeDetailOpen}
        onClose={() => setIsRecipeDetailOpen(false)}
      />
    </div>
  );
}

export default App;