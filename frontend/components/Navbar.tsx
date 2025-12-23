"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar, ShoppingCart, User, LayoutGrid, LogOut } from 'lucide-react';
import { useApp } from '../lib/store';

const Navbar = () => {
  const pathname = usePathname();
  const { user, logout } = useApp();

  if (!user) return null;

  const navItems = [
    { name: 'Dashboard', href: '/', icon: Calendar },
    { name: 'Plans', href: '/plans', icon: LayoutGrid },
    { name: 'Shopping List', href: '/shopping-list', icon: ShoppingCart },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-slate-200 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Hidden on mobile, visible on desktop */}
          <div className="hidden md:flex items-center">
            <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">
              WeeklyMeal
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-emerald-600' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <item.icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            <button
              onClick={logout}
              className="flex items-center space-x-2 text-sm font-medium text-red-500 hover:text-red-600 ml-4"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden w-full justify-around items-center">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex flex-col items-center justify-center w-full py-2 ${
                    isActive ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  <item.icon size={24} />
                  <span className="text-[10px] mt-1">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
