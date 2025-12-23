"use client";

import React from 'react';
import { useApp } from '../../lib/store';
import Navbar from '../../components/Navbar';
import ShoppingList from '../../components/ShoppingList';
import { useRouter } from 'next/navigation';

export default function ShoppingListPage() {
  const { user, isLoaded } = useApp();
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

  return (
    <div className="min-h-screen bg-slate-50 pb-24 md:pb-0">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <ShoppingList />
      </main>
    </div>
  );
}

