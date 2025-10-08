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
          اتصل بـ ألعب لأتكلم
        </h2>

        {/* Contact Section */}
        <div className='bg-cyan-50 rounded-2xl shadow-lg p-8 md:p-12'>
          <div className='grid md:grid-cols-2 gap-12'>
            {/* Right Column - Contact Info */}
            <div className='text-right order-2 md:order-1'>
              <p className='text-gray-700 text-2sm mb-2'>نحن هنا من أجلك</p>
              <h3 className='text-3xl md:text-4xl font-bold text-teal-500 mb-6'>
                تواصل معنا
              </h3>
              <p className='text-gray-700 leading-relaxed mb-6'>
                في <span className='font-semibold'>ألعب لأتكلم</span>، نؤمن بأن كل طفل يستحق الفرصة
                للتعبير عن نفسه والنمو بثقة.
                إذا كانت لديك أسئلة حول جلساتنا العلاجية، أو ترغب في معرفة المزيد
                عن برامجنا، أو تريد جدولة تقييم — نحن نحب أن نسمع منك.
              </p>
              <p className='text-gray-800 font-semibold'>
                املأ النموذج أدناه وسيتواصل معك فريقنا في أقرب وقت ممكن.
              </p>
            </div>

            {/* Left Column - Form */}
            <div className='bg-white rounded-xl shadow-md p-8 order-1 md:order-2'>
              <form onSubmit={handleSubmit} className='space-y-4'>
                {/* Name Fields */}
                <div className='grid grid-cols-2 gap-4'>
                  <input
                    type='text'
                    name='firstName'
                    placeholder='الاسم الأول'
                    value={formData.firstName}
                    onChange={handleChange}
                    className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-right'
                    required
                  />
                  <input
                    type='text'
                    name='lastName'
                    placeholder='اسم العائلة'
                    value={formData.lastName}
                    onChange={handleChange}
                    className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-right'
                    required
                  />
                </div>

                {/* Email */}
                <input
                  type='email'
                  name='email'
                  placeholder='البريد الإلكتروني'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-right'
                  required
                />

                {/* Phone */}
                <input
                  type='tel'
                  name='phone'
                  placeholder='رقم الهاتف'
                  value={formData.phone}
                  onChange={handleChange}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-right'
                  required
                />

                {/* Message */}
                <textarea
                  name='message'
                  placeholder='رسالتك'
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className='w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none text-right'
                  required
                ></textarea>

                {/* Submit Button */}
                <button
                  type='submit'
                  className="w-full px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:cursor-pointer transform hover:-translate-y-0.5"
                >
                  إرسال الرسالة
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