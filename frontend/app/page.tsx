"use client";

import React from 'react';
import { useApp } from '../lib/store';
import Navbar from '../components/Navbar';
import DayColumn from '../components/DayColumn';
import Button from '../components/ui/Button';
import { useRouter } from 'next/navigation';
import { RotateCcw, Plus } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { user, getActivePlan, resetWeek, isLoaded } = useApp();
  const router = useRouter();
  const activePlan = getActivePlan();

  React.useEffect(() => {
    if (isLoaded && !user) {
      router.push('/login');
    }
  }, [user, isLoaded, router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!user) {
    // Redirect to login immediately if not logged in
    if (typeof window !== 'undefined') {
      router.push('/login');
    }
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  if (!activePlan) {
    return (
      <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <Plus size={40} />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-4">No Plan Selected</h1>
            <p className="text-slate-600 mb-8">
              To get started, please select a diet plan that fits your goals.
            </p>
            <Link href="/plans">
              <Button size="lg">Browse Plans</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-full mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 max-w-7xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Your Week</h1>
            <p className="text-slate-500">
              {activePlan.name} • {activePlan.targetCalories} kcal target
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={resetWeek} className="flex items-center gap-2">
              <RotateCcw size={18} /> Reset Week
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory md:grid md:grid-cols-7 md:gap-4 md:overflow-visible">
          {activePlan.days.map((day) => (
            <div key={day.day} className="snap-center">
              <DayColumn dayPlan={day} />
            </div>
          ))}
        </div>

      </main>
    </div>
  );
}



