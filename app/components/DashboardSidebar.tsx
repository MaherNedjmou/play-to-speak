"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Home, Gamepad2, User, LogOut, Menu, X } from "lucide-react";
import logo from '../../public/logo.png';

const DashboardSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const navLinks = [
    { href: "/dashboard", label: "الرئيسية", icon: Home },
    { href: "/dashboard/games", label: "الألعاب", icon: Gamepad2 },
    { href: "/dashboard/profile", label: "الملف الشخصي", icon: User },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-cyan-500 text-white rounded-lg shadow-lg hover:bg-cyan-600 transition"
        aria-label="فتح القائمة"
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
          fixed inset-y-0 right-0 z-40
          w-64 bg-gradient-to-b from-teal-200 to-teal-400 
          h-screen shadow-2xl flex flex-col p-6
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo / Title */}
        <div className="mb-10">
          <img src={logo.src} alt="شعار" className="w-20 h-auto mx-auto mb-4" />
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeSidebar}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg 
                  transition font-medium group relative
                  ${
                    isActive
                      ? "text-cyan-600 bg-white shadow-md hover:scale-105 hover:shadow-lg"
                      : "text-slate-700 hover:text-cyan-600 hover:bg-white/50 hover:scale-105 hover:shadow-md"
                  }
                `}
              >
                <Icon className={`w-5 h-5 transition-transform ${isActive ? "scale-110" : "group-hover:scale-110"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Spacer pushes logout to bottom */}
        <div className="flex-1" />

        {/* Logout Button */}
        <Link
          href="/login"
          onClick={closeSidebar}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-semibold rounded-lg hover:from-orange-500 hover:to-orange-600 transition shadow-md hover:shadow-lg"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل الخروج</span>
        </Link>
      </aside>

    </>
  );
};

export default DashboardSidebar;