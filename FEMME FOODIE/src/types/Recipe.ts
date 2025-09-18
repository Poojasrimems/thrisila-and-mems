export interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  region: string;
  image: string;
  cookingTime: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  type: 'Veg' | 'Non-Veg';
  ingredients: string[];
  instructions: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isSubscribed: boolean;
  favoriteRecipes: string[];
}

export interface FilterOptions {
  search: string;
  cuisine: string;
  type: 'All' | 'Veg' | 'Non-Veg';
  difficulty: 'All' | 'Easy' | 'Medium' | 'Hard';
  maxTime: number;
  tags: string[];
}