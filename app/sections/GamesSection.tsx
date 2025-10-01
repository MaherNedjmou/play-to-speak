"use client"

import Link from "next/link"
import { Gamepad2, Mic, Brain, BookOpen, Palette } from "lucide-react"

const gameCategories = [
  {
    icon: <Mic className="w-8 h-8 text-cyan-500" />,
    title: "Speech Games",
    desc: "Fun exercises that help children improve their pronunciation and speaking skills."
  },
  {
    icon: <Brain className="w-8 h-8 text-cyan-500" />,
    title: "Memory & Thinking",
    desc: "Boosts focus, memory, and problem-solving in playful ways."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-cyan-500" />,
    title: "Language Games",
    desc: "Interactive activities that build vocabulary and language understanding."
  },
  {
    icon: <Palette className="w-8 h-8 text-cyan-500" />,
    title: "Creative Play",
    desc: "Encourages expression through drawing, music, and storytelling."
  }
]

const GamesSection = () => {
  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Intro */}
        <h2 className="text-3xl font-bold text-orange-500 mb-4">
          Learn Through Play
        </h2>
        <p className="text-gray-700 mb-12 max-w-2xl mx-auto text-lg">
          Our games are designed by specialists to make learning fun and engaging. 
          Each activity helps your child grow their communication, memory, and confidence.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {gameCategories.map((game, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{game.icon}</div>
              <h3 className="text-lg font-semibold text-teal-500 mb-2">{game.title}</h3>
              <p className="text-gray-600 text-sm">{game.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/register"
          className=" px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          Register Now to Start Playing!
        </Link>
      </div>
    </section>
  )
}

export default GamesSection
