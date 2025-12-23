"use client";

import React from 'react';
import { useApp } from '../../lib/store';
import Navbar from '../../components/Navbar';
import Button from '../../components/ui/Button';
import { useRouter } from 'next/navigation';
import { User as UserIcon, LogOut, Trash2 } from 'lucide-react';
import WeeklySummary from '../../components/WeeklySummary';

export default function ProfilePage() {
  const { user, logout, activePlanId, getActivePlan, isLoaded } = useApp();
  const router = useRouter();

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

  if (!user) return null;

  const activePlan = getActivePlan();

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Profile Header */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <UserIcon size={40} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl font-bold text-slate-800">{user.name}</h1>
              <p className="text-slate-500">{user.email}</p>
              <div className="mt-4 inline-flex items-center px-4 py-2 bg-slate-50 rounded-full text-sm font-medium text-slate-600">
                Current Plan: <span className="text-emerald-600 ml-2">{activePlan ? activePlan.name : 'None Selected'}</span>
              </div>
            </div>
            <Button variant="outline" onClick={logout} className="flex items-center gap-2">
              <LogOut size={18} /> Sign Out
            </Button>
          </div>

          {/* History Section */}
          <WeeklySummary />

          {/* Danger Zone */}
          <div className="border-t border-slate-200 pt-8">
            <h3 className="text-lg font-bold text-red-600 mb-4">Danger Zone</h3>
            <Button variant="ghost" className="text-red-500 hover:bg-red-50 hover:text-red-600 flex items-center gap-2">
              <Trash2 size={18} /> Delete Account
            </Button>
          </div>

        </div>
      </main>
    </div>
  );
}

