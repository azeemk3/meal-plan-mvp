"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { DietPlan, dietPlans, Meal, Ingredient } from './data';

// Types
interface User {
  name: string;
  email: string;
}

interface ShoppingItem extends Ingredient {
  id: string;
  checked: boolean;
  mealId: string; // Reference to which meal added this
}

interface WeeklySummary {
  id: string;
  weekStartDate: string;
  totalCalories: number;
  completionRate: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
}

interface AppState {
  user: User | null;
  activePlanId: string | null;
  completedMeals: Record<string, boolean>; // Key: "day-mealId"
  shoppingList: ShoppingItem[];
  weeklySummaries: WeeklySummary[];
  currentWeekStart: string; // ISO Date string
}

interface AppContextType extends AppState {
  isLoaded: boolean;
  login: (name: string, email: string) => void;
  logout: () => void;
  selectPlan: (planId: string) => void;
  toggleMealCompletion: (day: number, meal: Meal) => void;
  generateShoppingList: () => void;
  toggleShoppingItem: (itemId: string) => void;
  clearShoppingList: () => void;
  resetWeek: () => void;
  getActivePlan: () => DietPlan | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'weeklymeal_state_v1';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // Initial State
  const [state, setState] = useState<AppState>({
    user: null,
    activePlanId: null,
    completedMeals: {},
    shoppingList: [],
    weeklySummaries: [],
    currentWeekStart: new Date().toISOString(),
  });

  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        console.error("Failed to save state", e);
      }
    }
  }, [state, isLoaded]);

  // Actions
  const login = (name: string, email: string) => {
    setState(prev => ({ ...prev, user: { name, email } }));
  };

  const logout = () => {
    setState({
      user: null,
      activePlanId: null,
      completedMeals: {},
      shoppingList: [],
      weeklySummaries: [],
      currentWeekStart: new Date().toISOString(),
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  const selectPlan = (planId: string) => {
    setState(prev => ({ ...prev, activePlanId: planId }));
    // Note: We preserve completed meals as per PRD when switching plans
  };

  const toggleMealCompletion = (day: number, meal: Meal) => {
    const key = `${day}-${meal.id}`;
    setState(prev => {
      const newCompleted = { ...prev.completedMeals };
      if (newCompleted[key]) {
        delete newCompleted[key];
      } else {
        newCompleted[key] = true;
      }
      return { ...prev, completedMeals: newCompleted };
    });
  };

  const getActivePlan = () => {
    return dietPlans.find(p => p.id === state.activePlanId);
  };

  const generateShoppingList = () => {
    const plan = getActivePlan();
    if (!plan) return;

    const newItems: ShoppingItem[] = [];
    
    plan.days.forEach(day => {
      Object.values(day.meals).forEach(meal => {
        meal.ingredients.forEach(ing => {
          // Simple aggregation logic could go here, but for MVP we list all
          // To make it better, we'll try to combine duplicates
          const existing = newItems.find(i => i.name === ing.name && i.unit === ing.unit);
          if (existing) {
            existing.quantity += ing.quantity;
          } else {
            newItems.push({
              ...ing,
              id: Math.random().toString(36).substr(2, 9),
              checked: false,
              mealId: meal.id
            });
          }
        });
      });
    });

    setState(prev => ({ ...prev, shoppingList: newItems }));
  };

  const toggleShoppingItem = (itemId: string) => {
    setState(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.map(item => 
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    }));
  };

  const clearShoppingList = () => {
    setState(prev => ({
      ...prev,
      shoppingList: prev.shoppingList.filter(item => !item.checked)
    }));
  };

  const resetWeek = () => {
    const plan = getActivePlan();
    if (!plan) return;

    // Calculate summary stats
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFats = 0;
    let mealsCompletedCount = 0;
    const totalMealsCount = 21; // 7 days * 3 meals

    plan.days.forEach(day => {
      Object.values(day.meals).forEach(meal => {
        const key = `${day.day}-${meal.id}`;
        if (state.completedMeals[key]) {
          totalCalories += meal.nutrition.calories;
          totalProtein += meal.nutrition.protein;
          totalCarbs += meal.nutrition.carbs;
          totalFats += meal.nutrition.fats;
          mealsCompletedCount++;
        }
      });
    });

    const summary: WeeklySummary = {
      id: Math.random().toString(36).substr(2, 9),
      weekStartDate: state.currentWeekStart,
      totalCalories,
      completionRate: Math.round((mealsCompletedCount / totalMealsCount) * 100),
      totalProtein,
      totalCarbs,
      totalFats,
    };

    setState(prev => ({
      ...prev,
      completedMeals: {}, // Clear progress
      weeklySummaries: [summary, ...prev.weeklySummaries], // Add to history
      currentWeekStart: new Date().toISOString(), // Reset start date
    }));
  };

  return (
    <AppContext.Provider value={{
      ...state,
      isLoaded,
      login,
      logout,
      selectPlan,
      toggleMealCompletion,
      generateShoppingList,
      toggleShoppingItem,
      clearShoppingList,
      resetWeek,
      getActivePlan
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};


