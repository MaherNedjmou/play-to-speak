'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import logo from '../../public/logo.png'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Amina B.",
      role: "Parent",
      text: "My son loves playing the games here! I can see his skills improving while he’s having fun."
    },
    {
      name: "Karim M.",
      role: "Parent",
      text: "This platform made learning enjoyable for my daughter. She asks every day when she can play again."
    },
    {
      name: "Sara L.",
      role: "Parent",
      text: "I really appreciate how the games are both fun and educational. My child is learning faster than before."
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
        <h2 className='text-4xl font-bold text-amber-500 mb-12'>
          TESTIMONIALS
        </h2>

        {/* Content Grid */}
        <div className='grid md:grid-cols-2 items-start'>
          {/* Left Column - Testimonial Card with Navigation */}
          <div className='relative flex items-center gap-4'>
            {/* Left Arrow */}
            <button
              onClick={handlePrev}
              className='flex-shrink-0 w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-amber-400 hover:cursor-pointer transition shadow-md'
              aria-label='Previous testimonial'
            >
              <span className='text-3xl text-gray-600 leading-none'>‹</span>
            </button>

            {/* Testimonial Content */}
            <div className='flex-1 bg-gray-50 rounded-2xl p-8 text-center'>
                {/* Testimonial Text */}
                <p className='text-gray-700 leading-relaxed text-2sm mb-4 italic'>
                    "{testimonials[currentIndex].text}"
                </p>
                {/* Name & Role */}
                <h3 className='text-xl font-bold text-gray-800 mb-1'>
                    {testimonials[currentIndex].name}
                </h3>
                <p className='text-sm text-gray-600 mb-6'>
                    {testimonials[currentIndex].role}
                </p>
            </div>

            {/* Right Arrow */}
            <button
              onClick={handleNext}
              className='flex-shrink-0 w-12 h-12 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 hover:border-amber-400 hover:cursor-pointer transition shadow-md'
              aria-label='Next testimonial'
            >
              <span className='text-3xl text-gray-600 leading-none'>›</span>
            </button>
          </div>

          {/* Right Column - Logo */}
          <div className='flex items-center justify-center min-h-[200px]'>
            <Image src={logo} alt='QISH Logo' className='max-h-48 object-contain' />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials