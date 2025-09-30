"use client"

import { useState } from "react"
import Link from "next/link"

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log("Login submitted:", formData)
    // send login data to backend here
  }

  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-amber-500 text-center mb-12">
          Child Login
        </h2>

        <div className="bg-amber-50 rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info Column */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-amber-500 mb-6">
                Welcome Back
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Please log in using the credentials provided to you by{" "}
                <span className="font-semibold">ألعب لأتعلم</span>.  
                If you don’t have an account yet, please <span><Link href="/register" className="font-semibold text-amber-500 hover:underline">Register</Link></span> first.
              </p>
              <p className="text-gray-800 font-semibold">
                Forgot your password? Contact our support team.
              </p>
            </div>

            {/* Form Column */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email */}
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />

                {/* Password */}
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  required
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-3 bg-amber-500 text-white font-semibold rounded-lg hover:bg-amber-600 transition"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginForm
