"use client"

import { useState } from "react"
import Link from "next/link"

export default function DashboardPage() {
  const kidName = "Ahmed"

  const recentGames = [
    { id: 1, name: "Word Explorer", icon: "📚", iconBg: "bg-teal-100" },
    { id: 2, name: "Memory Match", icon: "🧩", iconBg: "bg-blue-100" },
    { id: 3, name: "Say it Right", icon: "🗣️", iconBg: "bg-orange-100" }
  ]

  const allStickers = [
    { id: 1, icon: "🌟", label: "Super Star" },
    { id: 2, icon: "🏆", label: "Champion" },
    { id: 3, icon: "🎨", label: "Creative Mind" },
    { id: 4, icon: "🦁", label: "Brave Learner" },
    { id: 5, icon: "🚀", label: "Rocket Learner" }
  ]

  const [stickersUnlocked, setStickersUnlocked] = useState<number>(0)
  const [popupSticker, setPopupSticker] = useState<any | null>(null)

  // Simulate finishing a game = unlock sticker
  const handleFinishGame = () => {
    if (stickersUnlocked < allStickers.length) {
      const newSticker = allStickers[stickersUnlocked]
      setStickersUnlocked(stickersUnlocked + 1)
      setPopupSticker(newSticker)

      setTimeout(() => setPopupSticker(null), 3000)
    }
  }

  return (
    <div className="p-4 md:p-8 bg-gray-50 max-w-7xl mx-auto relative">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-400 rounded-3xl p-8 mb-8 shadow-lg relative overflow-hidden">
        <div className="flex justify-between items-start relative z-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-md">
              Hi {kidName}!
            </h1>
            <p className="text-white text-lg mb-4">Ready to play and learn today?</p>
          </div>
          <div className="overflow-hidden md:block w-24 h-24 bg-white rounded-full shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1499714608240-22fc6ad53fb2?auto=format&fit=crop&w=880&q=80"
              alt=""
            />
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
                  onClick={handleFinishGame}
                  className="px-5 py-2 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition hover:scale-105 hover:cursor-pointer"
                >
                  Play
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Sticker Section */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Stickers</h2>
          <div className="grid grid-cols-3 gap-6">
            {allStickers.map((sticker, index) => (
              <div
                key={sticker.id}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl shadow-md transition ${
                  index < stickersUnlocked
                    ? "bg-gradient-to-br from-teal-300 to-blue-300 text-white"
                    : "bg-gray-200 opacity-50"
                }`}
              >
                <span className="text-4xl">{sticker.icon}</span>
                <p className="mt-2 text-sm font-semibold">{sticker.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-gray-600">
            {stickersUnlocked < allStickers.length
              ? `Play more games to unlock your next sticker!`
              : "🎉 You unlocked all stickers! Great job!"}
          </p>
        </div>
      </div>

      {/* Popup Animation */}
      {popupSticker && (
        <div className="fixed inset-0 flex items-center justify-center bg-transparent bg-opacity-40 z-50">
          <div className="bg-gradient-to-r from-teal-400 to-blue-400 rounded-3xl shadow-xl p-8 flex flex-col items-center text-white animate-bounce">
            <span className="text-6xl">{popupSticker.icon}</span>
            <h3 className="mt-4 text-xl font-bold">New Sticker!</h3>
            <p className="text-lg font-semibold">{popupSticker.label}</p>
          </div>
        </div>
      )}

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
