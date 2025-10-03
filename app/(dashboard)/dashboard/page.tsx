"use client"

import Link from "next/link"
import { Gamepad2 } from 'lucide-react';

export default function DashboardPage() {
  const kidName = "Ahmed"

  const recentGames = [
    { id: 1, name: "Word Explorer", icon: "📚", iconBg: "bg-teal-100" },
    { id: 2, name: "Memory Match", icon: "🧩", iconBg: "bg-blue-100" },
    { id: 3, name: "Say it Right", icon: "🗣️", iconBg: "bg-orange-100" }
  ]

  const profileInfo = {
    name: "Ahmed Benali",
    age: 5,
    gamesPlayed: 5,
    avatar: "https://api.dicebear.com/7.x/big-smile/svg?seed=Ahmed"
  }

  return (
    <div className="p-4 md:p-8 bg-gray-50 max-w-7xl mx-auto relative">
      
      {/* Welcome Banner - ENHANCED */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-400 rounded-3xl p-6 mb-8 shadow-lg relative overflow-hidden">
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-16 h-16 bg-white rounded-full overflow-hidden shadow-md flex-shrink-0">
              <img src={profileInfo.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            {/* Welcome Text */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
                Hi {kidName}!
              </h1>
              <p className="text-white text-sm md:text-base">Ready to play and learn today?</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Games Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Recent Games</h2>
            <Link
              href="/dashboard/games"
              className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-1"
            >
              View All <span>→</span>
            </Link>
          </div>

          <div className="space-y-4">
            {recentGames.map((game) => (
              <div key={game.id} className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 ${game.iconBg} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0`}
                >
                  {game.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800 mb-1">{game.name}</h3>
                </div>
                <button
                  className="px-5 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition hover:scale-105 hover:cursor-pointer"
                >
                  Play
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Quick View Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">My Info</h2>
            <Link
              href="/dashboard/profile"
              className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-1"
            >
              View Profile <span>→</span>
            </Link>
          </div>

          {/* Avatar and Name */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <div className="w-20 h-20 bg-teal-100 rounded-full overflow-hidden shadow-md flex-shrink-0">
              <img src={profileInfo.avatar} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{profileInfo.name}</h3>
              <p className="text-gray-600">{profileInfo.age} years old</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-between bg-orange-100 rounded-xl p-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-white">
                <Gamepad2 className="w-5 h-5 text-orange-500" />
              </div>
              <span className="font-semibold text-gray-700">Games Played</span>
            </div>
            <span className="text-2xl font-bold text-orange-600">{profileInfo.gamesPlayed}</span>
          </div>

        </div>
      </div>

      {/* Motivational Section */}
      <div className="my-18 text-center text-gray-800">
        <div className="bg-teal-200 inline-flex items-center gap-2 bg-opacity-30 px-4 py-2 mb-2 rounded-full">
          <span className="text-2xl">⭐</span>
          <span className="text-gray-800 font-semibold">You're doing amazing!</span>
        </div>
        <p className="max-w-xl mx-auto text-lg mb-6">
          Keep up the fantastic work! Every game you play and every word you learn makes you stronger.  
          You're on an incredible journey of growth and learning!
        </p>
      </div>
    </div>
  )
}