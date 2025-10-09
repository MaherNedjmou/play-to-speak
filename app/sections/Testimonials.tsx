'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import logo from '../../public/logo.png'

const Testimonials = () => {
  const testimonials = [
    {
      name: "أمينة ب.",
      role: "ولي أمر",
      text: "ابني يحب اللعب هنا! أرى مهاراته تتحسن بينما يستمتع."
    },
    {
      name: "كريم م.",
      role: "ولي أمر",
      text: "جعلت هذه المنصة التعلم ممتعًا لابنتي. تسأل كل يوم متى يمكنها اللعب مرة أخرى."
    },
    {
      name: "سارة ل.",
      role: "ولي أمر",
      text: "أنا حقًا أقدر كيف أن الألعاب ممتعة وتعليمية في نفس الوقت. طفلي يتعلم أسرع من ذي قبل."
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className='bg-gray-50 py-20 px-4'>
      <div className='max-w-7xl mx-auto'>
        {/* Title */}
        <h2 className='text-4xl font-bold text-orange-500 mb-12 text-right'>
          آراء العملاء
        </h2>

        {/* Content Grid */}
        <div className='grid md:grid-cols-2 items-start gap-8 '>
          {/* Right Column - Logo */}
          <div className='flex items-center justify-center order-2 md:order-1'>
            <Image src={logo} alt='شعار ألعب لأتكلم' className='max-h-48 object-contain' />
          </div>

          {/* Left Column - Testimonial Card with Navigation */}
          <div className='relative flex items-center gap-4 order-1 md:order-2'>
            {/* Right Arrow (comes first in RTL) */}
            <button
              onClick={handleNext}
              className='flex-shrink-0 w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-teal-400 hover:cursor-pointer transition shadow-md'
              aria-label='التالي'
            >
              <span className='text-3xl text-gray-600 leading-none'>‹</span>
            </button>

            {/* Testimonial Content */}
            <div className='flex-1 bg-gray-50 rounded-2xl p-8 text-center'>
                {/* Testimonial Text */}
                <p className='text-gray-700 leading-relaxed text-2sm mb-4 italic'>
                    &quot;{testimonials[currentIndex].text}&quot;
                </p>
                {/* Name & Role */}
                <h3 className='text-xl font-bold text-gray-800 mb-1'>
                    {testimonials[currentIndex].name}
                </h3>
                <p className='text-sm text-gray-600 mb-6'>
                    {testimonials[currentIndex].role}
                </p>
            </div>

            {/* Left Arrow (comes last in RTL) */}
            <button
              onClick={handlePrev}
              className='flex-shrink-0 w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-teal-400 hover:cursor-pointer transition shadow-md'
              aria-label='السابق'
            >
              <span className='text-3xl text-gray-600 leading-none'>›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials