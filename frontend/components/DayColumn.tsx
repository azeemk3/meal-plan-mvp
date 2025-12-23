"use client";

import React from 'react';
import { DayPlan } from '../lib/data';
import MealCard from './MealCard';
import { useApp } from '../lib/store';

interface DayColumnProps {
  dayPlan: DayPlan;
}

const DayColumn = ({ dayPlan }: DayColumnProps) => {
  const { completedMeals, toggleMealCompletion } = useApp();

  // Calculate daily totals based on completed meals
  const getDailyTotals = () => {
    let cals = 0, prot = 0, carbs = 0, fats = 0;
    
    ['breakfast', 'lunch', 'dinner'].forEach((type) => {
      const meal = dayPlan.meals[type as keyof typeof dayPlan.meals];
      // We show totals for the WHOLE day plan regardless of completion for planning purposes
      // But visually we might want to show what's been consumed.
      // PRD says: "View daily totals (before consuming)" -> So we show full plan totals
      cals += meal.nutrition.calories;
      prot += meal.nutrition.protein;
      carbs += meal.nutrition.carbs;
      fats += meal.nutrition.fats;
    });

    return { cals, prot, carbs, fats };
  };

  const totals = getDailyTotals();

  return (
    <div className="flex-shrink-0 w-80 md:w-full bg-white/50 backdrop-blur-sm rounded-2xl border border-white/40 p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-slate-800">Day {dayPlan.day}</h3>
        <div className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
          {totals.cals} kcal
        </div>
      </div>

      {/* Daily Macros Summary */}
      <div className="flex justify-between text-[10px] text-slate-500 px-1 mb-2">
        <span>P: {totals.prot}g</span>
        <span>C: {totals.carbs}g</span>
        <span>F: {totals.fats}g</span>
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Breakfast</span>
          <MealCard 
            meal={dayPlan.meals.breakfast} 
            isCompleted={!!completedMeals[`${dayPlan.day}-${dayPlan.meals.breakfast.id}`]}
            onToggleComplete={() => toggleMealCompletion(dayPlan.day, dayPlan.meals.breakfast)}
          />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Lunch</span>
          <MealCard 
            meal={dayPlan.meals.lunch} 
            isCompleted={!!completedMeals[`${dayPlan.day}-${dayPlan.meals.lunch.id}`]}
            onToggleComplete={() => toggleMealCompletion(dayPlan.day, dayPlan.meals.lunch)}
          />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Dinner</span>
          <MealCard 
            meal={dayPlan.meals.dinner} 
            isCompleted={!!completedMeals[`${dayPlan.day}-${dayPlan.meals.dinner.id}`]}
            onToggleComplete={() => toggleMealCompletion(dayPlan.day, dayPlan.meals.dinner)}
          />
        </div>
      </div>
    </div>
  );
};

export default DayColumn;
