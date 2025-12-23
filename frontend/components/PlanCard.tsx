"use client";

import React from 'react';
import { DietPlan } from '../lib/data';
import Card from './ui/Card';
import Button from './ui/Button';
import { Check } from 'lucide-react';

interface PlanCardProps {
  plan: DietPlan;
  isActive: boolean;
  onSelect: (id: string) => void;
}

const PlanCard = ({ plan, isActive, onSelect }: PlanCardProps) => {
  return (
    <Card className={`h-full flex flex-col relative overflow-hidden ${isActive ? 'ring-2 ring-emerald-500 ring-offset-2' : ''}`} hoverEffect={true}>
      {isActive && (
        <div className="absolute top-4 right-4 bg-emerald-500 text-white p-1 rounded-full shadow-lg z-10">
          <Check size={16} />
        </div>
      )}
      
      <div className={`h-32 bg-gradient-to-br ${plan.color} p-6 flex items-end`}>
        <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-slate-600 mb-6 flex-1">{plan.description}</p>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 p-3 rounded-lg text-center">
            <span className="block text-2xl font-bold text-slate-800">{plan.targetCalories}</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">Calories</span>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg text-center">
            <span className="block text-2xl font-bold text-slate-800">{plan.targetProtein}g</span>
            <span className="text-xs text-slate-500 uppercase tracking-wider">Protein</span>
          </div>
        </div>

        <Button 
          onClick={() => onSelect(plan.id)}
          variant={isActive ? 'outline' : 'primary'}
          className="w-full"
        >
          {isActive ? 'Current Plan' : 'Select Plan'}
        </Button>
      </div>
    </Card>
  );
};

export default PlanCard;
