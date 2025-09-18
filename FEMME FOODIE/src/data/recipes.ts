import { Recipe } from '../types/Recipe';

export const recipes: Recipe[] = [
  {
    id: '1',
    title: 'Butter Chicken',
    description: 'Creamy and aromatic Indian curry with tender chicken in a rich tomato-based sauce',
    cuisine: 'Indian',
    region: 'North India',
    image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 45,
    difficulty: 'Medium',
    servings: 4,
    type: 'Non-Veg',
    ingredients: [
      '1 lb chicken breast, cubed',
      '1 cup heavy cream',
      '1 can crushed tomatoes',
      '2 tbsp butter',
      '1 onion, diced',
      '3 cloves garlic, minced',
      '1 tbsp ginger, grated',
      '2 tsp garam masala',
      '1 tsp cumin',
      'Salt and pepper to taste'
    ],
    instructions: [
      'Marinate chicken with spices for 30 minutes',
      'Cook chicken in butter until golden',
      'Sauté onions, garlic, and ginger',
      'Add tomatoes and spices, simmer',
      'Add cream and cooked chicken',
      'Simmer for 15 minutes until thick'
    ],
    tags: ['spicy', 'creamy', 'comfort food', 'dinner'],
    rating: 4.8,
    reviewCount: 324,
    featured: true
  },
  {
    id: '2',
    title: 'Mediterranean Quinoa Salad',
    description: 'Fresh and healthy quinoa salad with vegetables, feta cheese, and lemon dressing',
    cuisine: 'Mediterranean',
    region: 'Greece',
    image: 'https://images.pexels.com/photos/1059905/pexels-photo-1059905.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 25,
    difficulty: 'Easy',
    servings: 6,
    type: 'Veg',
    ingredients: [
      '1 cup quinoa',
      '1 cucumber, diced',
      '2 tomatoes, chopped',
      '1/2 red onion, sliced',
      '1/2 cup feta cheese',
      '1/4 cup olive oil',
      '2 tbsp lemon juice',
      'Fresh herbs (parsley, mint)',
      'Salt and pepper'
    ],
    instructions: [
      'Cook quinoa according to package directions',
      'Let quinoa cool completely',
      'Mix vegetables and herbs',
      'Whisk olive oil and lemon juice',
      'Combine all ingredients',
      'Chill for 30 minutes before serving'
    ],
    tags: ['healthy', 'fresh', 'gluten-free', 'lunch'],
    rating: 4.6,
    reviewCount: 189,
    featured: true
  },
  {
    id: '3',
    title: 'Beef Tacos',
    description: 'Authentic Mexican street tacos with seasoned ground beef and fresh toppings',
    cuisine: 'Mexican',
    region: 'Mexico',
    image: 'https://images.pexels.com/photos/4958792/pexels-photo-4958792.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 30,
    difficulty: 'Easy',
    servings: 4,
    type: 'Non-Veg',
    ingredients: [
      '1 lb ground beef',
      '8 corn tortillas',
      '1 onion, diced',
      '2 tsp chili powder',
      '1 tsp cumin',
      'Lettuce, shredded',
      'Tomatoes, diced',
      'Cheese, grated',
      'Sour cream',
      'Salsa'
    ],
    instructions: [
      'Cook ground beef with onions',
      'Add spices and cook until fragrant',
      'Warm tortillas in dry skillet',
      'Assemble tacos with beef',
      'Top with fresh ingredients',
      'Serve immediately'
    ],
    tags: ['mexican', 'street food', 'quick', 'dinner'],
    rating: 4.7,
    reviewCount: 256
  },
  {
    id: '4',
    title: 'Vegetable Pad Thai',
    description: 'Classic Thai stir-fried noodles with vegetables in a sweet and tangy sauce',
    cuisine: 'Thai',
    region: 'Thailand',
    image: 'https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 35,
    difficulty: 'Medium',
    servings: 4,
    type: 'Veg',
    ingredients: [
      '8 oz rice noodles',
      '2 tbsp tamarind paste',
      '3 tbsp fish sauce (or soy sauce)',
      '2 tbsp brown sugar',
      '2 eggs, beaten',
      'Bean sprouts',
      'Carrots, julienned',
      'Bell peppers, sliced',
      'Peanuts, crushed',
      'Lime wedges'
    ],
    instructions: [
      'Soak noodles in warm water until soft',
      'Mix tamarind, fish sauce, and sugar',
      'Heat oil in wok or large pan',
      'Scramble eggs, then add vegetables',
      'Add noodles and sauce, toss well',
      'Garnish with peanuts and lime'
    ],
    tags: ['thai', 'stir-fry', 'noodles', 'vegetarian'],
    rating: 4.5,
    reviewCount: 143
  },
  {
    id: '5',
    title: 'Margherita Pizza',
    description: 'Classic Italian pizza with fresh tomatoes, mozzarella, and basil',
    cuisine: 'Italian',
    region: 'Naples, Italy',
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 60,
    difficulty: 'Medium',
    servings: 2,
    type: 'Veg',
    ingredients: [
      'Pizza dough',
      '1/2 cup marinara sauce',
      '8 oz fresh mozzarella',
      'Fresh basil leaves',
      '2 tomatoes, sliced',
      'Olive oil',
      'Salt and pepper',
      'Parmesan cheese'
    ],
    instructions: [
      'Preheat oven to 500°F',
      'Roll out pizza dough',
      'Spread marinara sauce evenly',
      'Add mozzarella and tomato slices',
      'Bake for 10-12 minutes',
      'Top with fresh basil and serve'
    ],
    tags: ['italian', 'classic', 'cheese', 'dinner'],
    rating: 4.9,
    reviewCount: 412,
    featured: true
  },
  {
    id: '6',
    title: 'Chicken Teriyaki Bowl',
    description: 'Japanese-inspired rice bowl with glazed chicken and steamed vegetables',
    cuisine: 'Japanese',
    region: 'Japan',
    image: 'https://images.pexels.com/photos/769969/pexels-photo-769969.jpeg?auto=compress&cs=tinysrgb&w=800',
    cookingTime: 40,
    difficulty: 'Easy',
    servings: 4,
    type: 'Non-Veg',
    ingredients: [
      '1 lb chicken thighs',
      '1/4 cup soy sauce',
      '2 tbsp mirin',
      '2 tbsp brown sugar',
      '1 tbsp rice vinegar',
      '2 cups cooked rice',
      'Broccoli florets',
      'Carrots, sliced',
      'Sesame seeds',
      'Green onions'
    ],
    instructions: [
      'Marinate chicken in teriyaki sauce',
      'Cook chicken until golden and cooked through',
      'Steam vegetables until tender-crisp',
      'Prepare rice in bowls',
      'Top with chicken and vegetables',
      'Drizzle with remaining sauce'
    ],
    tags: ['japanese', 'healthy', 'rice bowl', 'dinner'],
    rating: 4.4,
    reviewCount: 198
  }
];

export const cuisines = [
  'All', 'Indian', 'Mediterranean', 'Mexican', 'Thai', 'Italian', 'Japanese', 'Chinese', 
  'French', 'Spanish', 'Korean', 'Vietnamese', 'Lebanese', 'Moroccan', 'Brazilian'
];

export const popularTags = [
  'healthy', 'quick', 'spicy', 'vegetarian', 'gluten-free', 'comfort food',
  'street food', 'dessert', 'breakfast', 'lunch', 'dinner', 'appetizer'
];