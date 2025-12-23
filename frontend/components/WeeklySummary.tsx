"use client";

import React from 'react';
import { useApp } from '../lib/store';
import Card from './ui/Card';
import { Trophy, Calendar, TrendingUp } from 'lucide-react';

const WeeklySummary = () => {
  const { weeklySummaries } = useApp();

  if (weeklySummaries.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-500">No weekly summaries yet. Complete a week to see your stats!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">History</h2>
      
      <div className="grid gap-6">
        {weeklySummaries.map((summary) => (
          <Card key={summary.id} className="p-6">
            <div className="flex flex-col md:flex-row justify-between gap-6">
              
              {/* Header Info */}
              <div className="flex items-start gap-4">
                <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                  <Calendar size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800">Week of {new Date(summary.weekStartDate).toLocaleDateString()}</h3>
                  <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                    <Trophy size={14} className="text-orange-500" />
                    <span>{summary.completionRate}% Completion Rate</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-50 p-3 rounded-xl">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Total Cals</div>
                  <div className="text-xl font-bold text-slate-800">{summary.totalCalories}</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Protein</div>
                  <div className="text-xl font-bold text-slate-800">{summary.totalProtein}g</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Carbs</div>
                  <div className="text-xl font-bold text-slate-800">{summary.totalCarbs}g</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Fats</div>
                  <div className="text-xl font-bold text-slate-800">{summary.totalFats}g</div>
                </div>
              </div>

            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default WeeklySummary;
