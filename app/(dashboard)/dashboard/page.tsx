"use client"

import Link from "next/link"
import { Gamepad2 } from 'lucide-react';

export default function DashboardPage() {
  const kidName = "أحمد"

  const recentGames = [
    { id: 1, name: "مغامرة ارنوبة", icon: "🌲", iconBg: "bg-teal-100" },
    { id: 2, name: "الببغاء توتو وميمي يتعلمان معا", icon: "🦜", iconBg: "bg-blue-100" },
    { id: 3, name: "قلها صح", icon: "🗣️", iconBg: "bg-orange-100" }
  ]

  const profileInfo = {
    name: "أحمد بن علي",
    age: 5,
    gamesPlayed: 5,
    avatar: "https://api.dicebear.com/7.x/big-smile/svg?seed=Ahmed"
  }

  const motivationMessages = [
    {
      id: 1, 
      title: "أنت تقوم بعمل رائع!",
      message:" استمر في العمل الرائع! كل لعبة تلعبها وكل كلمة تتعلمها تجعلك أقوى."
    },
    {
      id: 2, 
      title: "أنت رائع!",
      message:"أنت تتقدم شيئا فشيئا نحو القمة"
    },
    {
      id: 3, 
      title: "وفقك الله!",
      message:"كلامك يحقق النجاح.استمر يا بطل!"
    },
    {
      id: 4, 
      title: "أحسنت يا بطل!",
      message:" بالجد و العمل تحقق النجاح. استمر في العمل الرائع!"
    },
    {
      id: 5, 
      title: "نجاحك هو منهجك!",
      message:" نجاحك هو منهجك. استمر في العمل الرائع!"
    },
    {
      id: 6,
      title: "واصل المثابرة!",
      message:"أنت تتعلم أسرع مما تتصور , واصل على هذا المنوال "
    }
  ]

  let motivationMessage = motivationMessages[Math.floor(Math.random() * motivationMessages.length)];

  return (
    <div className="p-4 md:p-8 bg-gray-50 max-w-7xl mx-auto relative">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-400 rounded-3xl p-6 mb-8 shadow-lg relative overflow-hidden">
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-4 w-full">
            {/* Avatar */}
            <div className="w-16 h-16 bg-white rounded-full overflow-hidden shadow-md flex-shrink-0">
              <img src={profileInfo.avatar} alt="الملف الشخصي" className="w-full h-full object-cover" />
            </div>
            {/* Welcome Text */}
            <div className="text-right">
              <h1 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md">
                مرحباً {kidName}!
              </h1>
              <p className="text-white text-sm md:text-base">هل أنت مستعد للعب والتعلم اليوم؟</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Games Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <Link
              href="/dashboard/games"
              className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-1"
            >
              <span>←</span> عرض الكل
            </Link>
            <h2 className="text-2xl font-bold text-gray-800">الألعاب الأخيرة</h2>
          </div>

          <div className="space-y-4">
            {recentGames.map((game) => (
              <div key={game.id} className="flex items-center gap-4 flex-row-reverse">
                <div
                  className={`w-14 h-14 ${game.iconBg} rounded-2xl flex items-center justify-center text-2xl flex-shrink-0`}
                >
                  {game.icon}
                </div>
                <div className="flex-1 text-right">
                  <h3 className="font-semibold text-gray-800 mb-1">{game.name}</h3>
                </div>
                <button
                  className="px-5 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition hover:scale-105 hover:cursor-pointer"
                >
                  العب
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Quick View Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <div className="flex justify-between items-center mb-6">
            <Link
              href="/dashboard/profile"
              className="text-orange-500 hover:text-orange-600 font-semibold flex items-center gap-1"
            >
              <span>←</span> عرض الملف
            </Link>
            <h2 className="text-2xl font-bold text-gray-800">معلوماتي</h2>
          </div>

          {/* Avatar and Name */}
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <div className="w-20 h-20 bg-teal-100 rounded-full overflow-hidden shadow-md flex-shrink-0">
              <img src={profileInfo.avatar} alt="الملف الشخصي" className="w-full h-full object-cover" />
            </div>
            <div className="text-right">
              <h3 className="text-xl font-bold text-gray-800">{profileInfo.name}</h3>
              <p className="text-gray-600">{profileInfo.age} سنوات</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex items-center justify-between bg-orange-100 rounded-xl p-3 flex-row-reverse">
            <div className="flex items-center gap-3 flex-row-reverse">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center text-white">
                <Gamepad2 className="w-5 h-5 text-orange-500" />
              </div>
              <span className="font-semibold text-gray-700">الألعاب المجربة</span>
            </div>
            <span className="text-2xl font-bold text-orange-600">{profileInfo.gamesPlayed}</span>
          </div>

        </div>
      </div>

      {/* Random Motivational Section */}
      <div className="my-18 text-center text-gray-800">
        <div className="bg-teal-200 inline-flex items-center gap-2 bg-opacity-30 px-4 py-2 mb-2 rounded-full">
          <span className="text-2xl">⭐</span>
          <h2 className="text-2xl font-bold">{motivationMessage.title}</h2>
        </div>
        <p className="max-w-xl mx-auto text-lg mb-6">
          {motivationMessage.message}
        </p>
      </div>
    </div>
  )
}