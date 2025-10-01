"use client"

import { useState } from 'react'

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  return (
    <section className='bg-gray-50 py-20 px-4'>
      <div className='max-w-7xl mx-auto'>
        {/* Title */}
        <h2 className='text-3xl font-bold text-orange-500 text-center mb-12'>
          Contact ألعب لأتكلم
        </h2>

        {/* Contact Section */}
        <div className='bg-cyan-50 rounded-2xl shadow-lg p-8 md:p-12'>
          <div className='grid md:grid-cols-2 gap-12'>
            {/* Left Column - Contact Info */}
            <div>
              <p className='text-gray-700 text-2sm mb-2'>We’re here for you</p>
              <h3 className='text-3xl md:text-4xl font-bold text-teal-500 mb-6'>
                Get In Touch
              </h3>
              <p className='text-gray-700 leading-relaxed mb-6'>
                At <span className='font-semibold'>ألعب لأتكلم</span>, we believe every child deserves the chance 
                to express themselves and grow with confidence.  
                If you have questions about our therapy sessions, want to learn more 
                about our programs, or wish to schedule an evaluation — we’d love to hear from you.
              </p>
              <p className='text-gray-800 font-semibold'>
                Fill out the form below and our team will get back to you as soon as possible.
              </p>
            </div>

            {/* Right Column - Form */}
            <div className='bg-white rounded-xl shadow-md p-8'>
              <form onSubmit={handleSubmit} className='space-y-4'>
                {/* Name Fields */}
                <div className='grid grid-cols-2 gap-4'>
                  <input
                    type='text'
                    name='firstName'
                    placeholder='First Name'
                    value={formData.firstName}
                    onChange={handleChange}
                    className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                    required
                  />
                  <input
                    type='text'
                    name='lastName'
                    placeholder='Last Name'
                    value={formData.lastName}
                    onChange={handleChange}
                    className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                    required
                  />
                </div>

                {/* Email */}
                <input
                  type='email'
                  name='email'
                  placeholder='Email'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                  required
                />

                {/* Phone */}
                <input
                  type='tel'
                  name='phone'
                  placeholder='Phone'
                  value={formData.phone}
                  onChange={handleChange}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent'
                  required
                />

                {/* Message */}
                <textarea
                  name='message'
                  placeholder='Your Message'
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none'
                  required
                ></textarea>

                {/* Submit Button */}
                <button
                  type='submit'
                  className=" px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:cursor-pointer transform hover:-translate-y-0.5"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
