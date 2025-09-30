"use client";

import Link from "next/link";

const DashboardSidebar = () => {
  return (
    <aside className="w-64 bg-amber-50 h-screen shadow-lg flex flex-col p-6">
      {/* Logo / Title */}
      <h2 className="text-2xl font-bold text-amber-600 mb-10">
        Kid Dashboard
      </h2>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-4 text-gray-700">
        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition"
        >
          🏠 Home
        </Link>
        <Link
          href="/dashboard/games"
          className="px-4 py-2 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition"
        >
          🎮 Games
        </Link>
        <Link
          href="/dashboard/profile"
          className="px-4 py-2 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition"
        >
          👤 Profile
        </Link>
      </nav>

      {/* Spacer pushes logout to bottom */}
      <div className="flex-1" />

      {/* Logout Button */}
      <button className="mt-6 px-4 py-2 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition">
        <Link href="/">Logout</Link>
      </button>
    </aside>
  );
};

export default DashboardSidebar;
