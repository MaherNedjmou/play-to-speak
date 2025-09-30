"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, Gamepad2, User, LogOut, Menu, X } from "lucide-react";

const DashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-amber-500 text-white rounded-lg shadow-lg hover:bg-amber-600 transition"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-gradient-to-b from-amber-50 to-amber-100 
          h-screen shadow-2xl flex flex-col p-6
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo / Title */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-amber-600 mb-2">
            Kid Dashboard
          </h2>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2 text-gray-700">
          <Link
            href="/dashboard"
            onClick={closeSidebar}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-200 hover:text-amber-700 transition font-medium group"
          >
            <Home className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Home</span>
          </Link>
          <Link
            href="/dashboard/games"
            onClick={closeSidebar}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-200 hover:text-amber-700 transition font-medium group"
          >
            <Gamepad2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Games</span>
          </Link>
          <Link
            href="/dashboard/profile"
            onClick={closeSidebar}
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-amber-200 hover:text-amber-700 transition font-medium group"
          >
            <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>Profile</span>
          </Link>
        </nav>

        {/* Spacer pushes logout to bottom */}
        <div className="flex-1" />

        {/* Logout Button */}
        <Link
          href="/login"
          onClick={closeSidebar}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition shadow-md hover:shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </Link>
      </aside>
    </>
  );
};

export default DashboardSidebar;