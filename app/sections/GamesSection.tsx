"use client"

import Link from "next/link"
import { Gamepad2, Mic, Brain, BookOpen, Palette } from "lucide-react"

const gameCategories = [
  {
    icon: <Mic className="w-8 h-8 text-teal-400" />,
    title: "ألعاب النطق",
    desc: "تمارين ممتعة تساعد الأطفال على تحسين النطق ومهارات الكلام."
  },
  {
    icon: <Brain className="w-8 h-8 text-teal-400" />,
    title: "الذاكرة والتفكير",
    desc: "تعزز التركيز والذاكرة وحل المشكلات بطرق مرحة."
  },
  {
    icon: <BookOpen className="w-8 h-8 text-teal-400" />,
    title: "ألعاب اللغة",
    desc: "أنشطة تفاعلية تبني المفردات وفهم اللغة."
  },
  {
    icon: <Palette className="w-8 h-8 text-teal-400" />,
    title: "اللعب الإبداعي",
    desc: "يشجع التعبير من خلال الرسم والموسيقى وسرد القصص."
  }
]

const GamesSection = () => {
  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        {/* Intro */}
        <h2 className="text-3xl font-bold text-orange-500 mb-4">
          التعلم من خلال اللعب
        </h2>
        <p className="text-gray-700 mb-12 max-w-2xl mx-auto text-lg">
          ألعابنا مصممة من قبل متخصصين لجعل التعلم ممتعًا وجذابًا.
          كل نشاط يساعد طفلك على تطوير التواصل والذاكرة والثقة.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {gameCategories.map((game, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-center mb-4">{game.icon}</div>
              <h3 className="text-lg font-semibold text-teal-400 mb-2">{game.title}</h3>
              <p className="text-gray-600 text-sm text-center">{game.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/register"
          className="inline-block px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
          سجل الآن لتبدأ اللعب!
        </Link>
      </div>
    </section>
  )
}

export default GamesSection