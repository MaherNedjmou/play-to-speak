"use client"

import { useState } from 'react'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    parentFirstName: '',
    parentLastName: '',
    email: '',
    phone: '',
    childName: '',
    childAge: '',
    condition: '',
    otherCondition: ''
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Registration submitted:', formData)
    // send formData to backend here
  }

  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-orange-500 text-center mb-12">
          سجل طفلك
        </h2>

        <div className="bg-cyan-50 rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info Column */}
            <div className="text-right order-2 md:order-1">
              <h3 className="text-2xl md:text-3xl font-bold text-teal-500 mb-6">
                التسجيل
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                <span className='text-gray-800 font-semibold'>الخطوة 1: </span> يرجى ملء هذا النموذج ببياناتك ومعلومات طفلك.
                بمجرد الإرسال، سيقوم فريقنا بمراجعته وإنشاء حساب لطفلك.
              </p>
              <p className="text-gray-800 font-semibold">
                الخطوة 2: ستتلقى تفاصيل تسجيل الدخول (البريد الإلكتروني وكلمة المرور) عبر البريد الإلكتروني أو الرسائل القصيرة.
              </p>
            </div>

            {/* Form Column */}
            <div className="bg-white rounded-xl shadow-md p-8 order-1 md:order-2">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Parent Name */}
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="parentFirstName"
                    placeholder="الاسم الأول لولي الأمر"
                    value={formData.parentFirstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                    required
                  />
                  <input
                    type="text"
                    name="parentLastName"
                    placeholder="اسم العائلة لولي الأمر"
                    value={formData.parentLastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                    required
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="البريد الإلكتروني لولي الأمر"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                  required
                />

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  placeholder="رقم هاتف ولي الأمر"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                  required
                />

                {/* Child Info */}
                <input
                  type="text"
                  name="childName"
                  placeholder="اسم الطفل"
                  value={formData.childName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                  required
                />

                <input
                  type="number"
                  name="childAge"
                  placeholder="عمر الطفل"
                  value={formData.childAge}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                  required
                />

                {/* Dropdown for Condition */}
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-right"
                  required
                >
                  <option value="">اختر حالة الطفل</option>
                  <option value="speechDelay">تأخر الكلام</option>
                  <option value="languageDisorder">اضطراب اللغة</option>
                  <option value="autism">التوحد</option>
                  <option value="downSyndrome">متلازمة داون</option>
                  <option value="stuttering">التأتأة</option>
                  <option value="cleftPalate">الشفة الأرنبية / الحنك المشقوق</option>
                  <option value="postSurgery">مضاعفات ما بعد الجراحة</option>
                  <option value="other">أخرى</option>
                </select>

                {/* Show textarea only if "Other" selected */}
                {formData.condition === 'other' && (
                  <textarea
                    name="otherCondition"
                    placeholder="يرجى وصف حالة طفلك"
                    value={formData.otherCondition}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none text-right"
                    required
                  ></textarea>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:cursor-pointer transform hover:-translate-y-0.5"
                >
                  إرسال التسجيل
                </button>
              </form>
              <p className="mt-4 text-2sm text-gray-600 text-center">
                مسجل بالفعل؟{" "}
                <a
                  href="/login"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  سجل الدخول هنا
                </a>
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterForm