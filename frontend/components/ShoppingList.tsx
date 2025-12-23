"use client";

import React from 'react';
import { useApp } from '../lib/store';
import Button from './ui/Button';
import { CheckSquare, Square, Trash2, RefreshCw } from 'lucide-react';

const ShoppingList = () => {
  const { shoppingList, toggleShoppingItem, clearShoppingList, generateShoppingList } = useApp();

  if (shoppingList.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckSquare size={40} className="text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your list is empty</h2>
        <p className="text-slate-500 mb-8 max-w-md mx-auto">
          Generate a shopping list from your active meal plan to see all the ingredients you need for the week.
        </p>
        <Button onClick={generateShoppingList}>
          Generate Shopping List
        </Button>
      </div>
    );
  }

  const completedCount = shoppingList.filter(i => i.checked).length;
  const progress = Math.round((completedCount / shoppingList.length) * 100);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Shopping List</h1>
          <p className="text-slate-500">{shoppingList.length} items total</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={generateShoppingList}>
            <RefreshCw size={16} className="mr-2" /> Regenerate
          </Button>
          <Button variant="ghost" size="sm" onClick={clearShoppingList} className="text-red-500 hover:bg-red-50 hover:text-red-600">
            <Trash2 size={16} className="mr-2" /> Clear Checked
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-100 rounded-full h-2 mb-8 overflow-hidden">
        <div 
          className="bg-emerald-500 h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {shoppingList.map((item) => (
          <div 
            key={item.id}
            onClick={() => toggleShoppingItem(item.id)}
            className={`
              flex items-center justify-between p-4 border-b border-slate-100 last:border-0 cursor-pointer transition-colors
              ${item.checked ? 'bg-slate-50' : 'hover:bg-slate-50'}
            `}
          >
            <div className="flex items-center gap-4">
              <div className={`
                transition-colors duration-200
                ${item.checked ? 'text-emerald-500' : 'text-slate-300'}
              `}>
                {item.checked ? <CheckSquare size={24} /> : <Square size={24} />}
              </div>
              <span className={`font-medium ${item.checked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                {item.name}
              </span>
            </div>
            <span className="text-sm text-slate-500 font-medium bg-slate-100 px-3 py-1 rounded-full">
              {item.quantity} {item.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
