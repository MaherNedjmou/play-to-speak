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
          Register Your Child
        </h2>

        <div className="bg-cyan-50 rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info Column */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-teal-500 mb-6">
                Registration
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                <span className='text-gray-800 font-semibold'>Step 1: </span> Please complete this form with your details and your child’s information.  
                Once submitted, our team will review it and create an account for your child.
              </p>
              <p className="text-gray-800 font-semibold">
                Step 2: You’ll receive the login details (email & password) by email or SMS.
              </p>
            </div>

            {/* Form Column */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Parent Name */}
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="parentFirstName"
                    placeholder="Parent First Name"
                    value={formData.parentFirstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                  <input
                    type="text"
                    name="parentLastName"
                    placeholder="Parent Last Name"
                    value={formData.parentLastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                </div>

                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Parent Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                {/* Phone */}
                <input
                  type="tel"
                  name="phone"
                  placeholder="Parent Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                {/* Child Info */}
                <input
                  type="text"
                  name="childName"
                  placeholder="Child Name"
                  value={formData.childName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                <input
                  type="number"
                  name="childAge"
                  placeholder="Child Age"
                  value={formData.childAge}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                {/* Dropdown for Condition */}
                <select
                  name="condition"
                  value={formData.condition}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                >
                  <option value="">Select Child Condition</option>
                  <option value="speechDelay">Speech Delay</option>
                  <option value="languageDisorder">Language Disorder</option>
                  <option value="autism">Autism</option>
                  <option value="downSyndrome">Down Syndrome</option>
                  <option value="stuttering">Stuttering</option>
                  <option value="cleftPalate">Cleft Palate / Lip</option>
                  <option value="postSurgery">Post-Surgery Complications</option>
                  <option value="other">Other</option>
                </select>

                {/* Show textarea only if "Other" selected */}
                {formData.condition === 'other' && (
                  <textarea
                    name="otherCondition"
                    placeholder="Please describe your child's condition"
                    value={formData.otherCondition}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                    required
                  ></textarea>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  className=" px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:cursor-pointer transform hover:-translate-y-0.5"
                >
                  Submit Registration
                </button>
              </form>
              <p className="mt-4 text-2sm text-gray-600 text-center">
                Already registered?{" "}
                <a
                  href="/login"
                  className="text-orange-500 font-semibold hover:underline"
                >
                  Log in here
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
