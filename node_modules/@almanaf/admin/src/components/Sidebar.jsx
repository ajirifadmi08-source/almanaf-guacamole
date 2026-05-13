import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: 'dashboard', label: 'Dashboard' },
  { path: '/produk', icon: 'inventory_2', label: 'Produk' },
  { path: '/reseller', icon: 'group', label: 'Reseller' },
  { path: '/shop', icon: 'shopping_bag', label: 'Shop' },
  { path: '/cart', icon: 'shopping_cart', label: 'Cart' },
  { path: '/laporan', icon: 'bar_chart', label: 'Laporan' },
];

const bottomItems = [
  { path: '/settings', icon: 'settings', label: 'Settings' },
  { path: '/support', icon: 'help', label: 'Support' },
];

function SideNavLink({ to, icon, label, active }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all duration-200 active:scale-95 ${
          isActive || active
            ? 'bg-secondary-container text-on-secondary-container'
            : 'text-on-primary/70 hover:text-on-primary hover:bg-on-primary/10'
        }`
      }
    >
      <span className="material-symbols-outlined">{icon}</span>
      {label}
    </NavLink>
  );
}

export default function Sidebar() {
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container font-body-md text-body-md h-screen w-64 fixed left-0 top-0 shadow-md hidden md:flex flex-col py-lg px-md z-50">
        {/* Brand */}
        <div className="mb-lg px-4">
          <h1 className="font-headline-md text-headline-md font-bold text-on-primary dark:text-primary-fixed-dim">
            AlManaf
          </h1>
          <p className="font-label-md text-label-md text-on-primary/70 mt-xs">
            Management System
          </p>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto space-y-sm mt-md">
          {navItems.map((item) => (
            <SideNavLink
              key={item.path}
              to={item.path}
              icon={item.icon}
              label={item.label}
              active={item.path === '/dashboard' && location.pathname === '/'}
            />
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-auto space-y-sm pt-md border-t border-on-primary/20">
          {bottomItems.map((item) => (
            <SideNavLink
              key={item.path}
              to={item.path}
              icon={item.icon}
              label={item.label}
            />
          ))}
          <button className="w-full flex items-center justify-center gap-2 px-4 py-3 text-on-error bg-error hover:bg-error/90 transition-colors rounded-lg mt-md transition-all duration-200 active:scale-95 font-title-md text-title-md">
            Logout
          </button>
        </div>
      </nav>
    </>
  );
}
