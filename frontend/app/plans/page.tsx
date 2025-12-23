"use client";

import React from 'react';
import { useApp } from '../../lib/store';
import { dietPlans } from '../../lib/data';
import PlanCard from '../../components/PlanCard';
import Navbar from '../../components/Navbar';
import { useRouter } from 'next/navigation';

export default function PlansPage() {
  const { activePlanId, selectPlan, user } = useApp();
  const router = useRouter();

  // Redirect if not logged in
  React.useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Choose Your Path</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Select a nutrition plan that aligns with your goals. You can switch plans at any time while preserving your progress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dietPlans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isActive={activePlanId === plan.id}
              onSelect={selectPlan}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
