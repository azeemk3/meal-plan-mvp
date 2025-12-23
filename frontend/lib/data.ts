
export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner';
  image: string;
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number; // minutes
  cookTime: number; // minutes
  servings: number;
  nutrition: Nutrition;
}

export interface DayPlan {
  day: number;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
  };
}

export interface DietPlan {
  id: string;
  name: string;
  description: string;
  targetCalories: number;
  targetProtein: number; // grams
  targetCarbs: number; // grams
  targetFats: number; // grams
  days: DayPlan[];
  color: string;
}

// Helper to create a meal
const createMeal = (
  id: string,
  name: string,
  type: 'breakfast' | 'lunch' | 'dinner',
  calories: number,
  protein: number,
  carbs: number,
  fats: number,
  image: string
): Meal => ({
  id,
  name,
  type,
  image,
  ingredients: [
    { name: 'Main Ingredient', quantity: 100, unit: 'g' },
    { name: 'Secondary Ingredient', quantity: 1, unit: 'cup' },
    { name: 'Seasoning', quantity: 1, unit: 'tsp' },
  ],
  instructions: [
    'Prepare ingredients by washing and chopping.',
    'Cook main ingredient in a pan over medium heat.',
    'Add secondary ingredients and seasoning.',
    'Simmer for 10 minutes and serve hot.',
  ],
  prepTime: 15,
  cookTime: 20,
  servings: 1,
  nutrition: { calories, protein, carbs, fats },
});

// Mock Data Generation
const generateWeek = (planPrefix: string, calorieTarget: number): DayPlan[] => {
  return Array.from({ length: 7 }, (_, i) => ({
    day: i + 1,
    meals: {
      breakfast: createMeal(
        `${planPrefix}-d${i+1}-b`,
        `${planPrefix} Breakfast Day ${i+1}`,
        'breakfast',
        Math.round(calorieTarget * 0.25),
        20,
        30,
        10,
        'https://images.unsplash.com/photo-1494390248081-4e521a5940db?auto=format&fit=crop&w=800&q=80'
      ),
      lunch: createMeal(
        `${planPrefix}-d${i+1}-l`,
        `${planPrefix} Lunch Day ${i+1}`,
        'lunch',
        Math.round(calorieTarget * 0.35),
        30,
        40,
        15,
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80'
      ),
      dinner: createMeal(
        `${planPrefix}-d${i+1}-d`,
        `${planPrefix} Dinner Day ${i+1}`,
        'dinner',
        Math.round(calorieTarget * 0.40),
        35,
        20,
        20,
        'https://images.unsplash.com/photo-1467003909585-2f8a7270028d?auto=format&fit=crop&w=800&q=80'
      ),
    },
  }));
};

export const dietPlans: DietPlan[] = [
  {
    id: 'balanced',
    name: 'Balanced Lifestyle',
    description: 'A well-rounded approach to nutrition focusing on whole foods and sustained energy.',
    targetCalories: 2000,
    targetProtein: 150,
    targetCarbs: 200,
    targetFats: 65,
    days: generateWeek('Balanced', 2000),
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'weight-loss',
    name: 'Weight Loss',
    description: 'Calorie-conscious meals designed to help you shed pounds without feeling hungry.',
    targetCalories: 1600,
    targetProtein: 140,
    targetCarbs: 120,
    targetFats: 50,
    days: generateWeek('Lean', 1600),
    color: 'from-blue-500 to-indigo-500',
  },
  {
    id: 'muscle-gain',
    name: 'Muscle Gain',
    description: 'High-protein, nutrient-dense meals to fuel your workouts and build strength.',
    targetCalories: 2800,
    targetProtein: 200,
    targetCarbs: 300,
    targetFats: 90,
    days: generateWeek('Power', 2800),
    color: 'from-orange-500 to-red-500',
  },
  {
    id: 'low-carb',
    name: 'Low Carb / Keto',
    description: 'Focus on healthy fats and proteins while minimizing carbohydrates.',
    targetCalories: 1800,
    targetProtein: 140,
    targetCarbs: 30,
    targetFats: 120,
    days: generateWeek('Keto', 1800),
    color: 'from-purple-500 to-pink-500',
  },
];
