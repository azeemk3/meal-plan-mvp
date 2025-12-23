"use client";

import React, { useState } from 'react';
import { Meal } from '../lib/data';
import { CheckCircle, Circle, Clock, Flame } from 'lucide-react';
import Modal from './ui/Modal';

interface MealCardProps {
  meal: Meal;
  isCompleted: boolean;
  onToggleComplete: () => void;
}

const MealCard = ({ meal, isCompleted, onToggleComplete }: MealCardProps) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div className={`
        group relative bg-white rounded-xl p-3 shadow-sm border border-slate-100 transition-all duration-200
        ${isCompleted ? 'bg-emerald-50/50 border-emerald-100' : 'hover:shadow-md hover:border-emerald-200'}
      `}>
        <div className="flex items-start gap-3">
          {/* Checkbox Area */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleComplete();
            }}
            className={`
              mt-1 flex-shrink-0 transition-colors duration-200
              ${isCompleted ? 'text-emerald-500' : 'text-slate-300 hover:text-emerald-400'}
            `}
          >
            {isCompleted ? <CheckCircle size={24} className="fill-emerald-100" /> : <Circle size={24} />}
          </button>

          {/* Content Area */}
          <div 
            className="flex-1 cursor-pointer"
            onClick={() => setShowDetails(true)}
          >
            <div className="flex justify-between items-start">
              <h4 className={`font-medium text-sm mb-1 ${isCompleted ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                {meal.name}
              </h4>
            </div>
            
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
              <span className="flex items-center gap-1">
                <Flame size={12} className="text-orange-400" />
                {meal.nutrition.calories}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={12} className="text-blue-400" />
                {meal.prepTime + meal.cookTime}m
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
        title={meal.name}
      >
        <div className="space-y-6">
          {/* Hero Image */}
          <div className="relative h-48 w-full rounded-xl overflow-hidden">
            <img 
              src={meal.image} 
              alt={meal.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <div className="flex gap-4 text-white text-sm font-medium">
                <span className="flex items-center gap-1">
                  <Clock size={16} /> {meal.prepTime + meal.cookTime} min total
                </span>
                <span className="flex items-center gap-1">
                  <Flame size={16} /> {meal.nutrition.calories} kcal
                </span>
              </div>
            </div>
          </div>

          {/* Nutrition Grid */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-slate-50 p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-slate-800">{meal.nutrition.calories}</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Cals</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-slate-800">{meal.nutrition.protein}g</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Prot</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-slate-800">{meal.nutrition.carbs}g</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Carbs</div>
            </div>
            <div className="bg-slate-50 p-3 rounded-lg text-center">
              <div className="text-lg font-bold text-slate-800">{meal.nutrition.fats}g</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500">Fats</div>
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Ingredients</h3>
            <ul className="space-y-2">
              {meal.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between text-slate-600 border-b border-slate-100 pb-2 last:border-0">
                  <span>{ing.name}</span>
                  <span className="font-medium text-slate-800">{ing.quantity} {ing.unit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-3">Instructions</h3>
            <ol className="space-y-4">
              {meal.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </span>
                  <p className="text-slate-600 leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default MealCard;
