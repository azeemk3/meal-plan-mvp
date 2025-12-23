"use client";

import React from 'react';
import { useApp } from '../../lib/store';
import Navbar from '../../components/Navbar';
import ShoppingList from '../../components/ShoppingList';
import { useRouter } from 'next/navigation';

export default function ShoppingListPage() {
  const { user } = useApp();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) router.push('/login');
  }, [user, router]);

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
