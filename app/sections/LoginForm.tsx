"use client"

import { useState } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"

const LoginForm = () => {
  // Mock users for demonstration purposes
  const mockUsers = [
    { email: "admin@example.com", password: "1234", role: "admin" },
    { email: "kid@example.com", password: "1234", role: "kid" },
  ]

  const [formData, setFormData] = useState({ email: "", password: "" })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const user = mockUsers.find(
      (u) => u.email === formData.email && u.password === formData.password
    )

    if (!user) {
      setError("Invalid email or password")
      return
    }

    // Store role for later use
    sessionStorage.setItem("role", user.role)

    // Redirect based on role
    if (user.role === "admin") {
      router.push("/admin")
    } else {
      router.push("/dashboard")
    }
  }

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-orange-500 text-center mb-12">
          Child Login
        </h2>

        <div className="bg-cyan-50 rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Info Column */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-teal-500 mb-6">
                Welcome Back
              </h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Please log in using the credentials provided to you by{" "}
                <span className="font-semibold">ألعب لأتكلم</span>. <br /> 
                If you don't have an account yet, please <span><Link href="/register" className="font-semibold text-orange-500 hover:underline">Register</Link></span> first.
              </p>
              <p className="text-gray-800 font-semibold">
                Forgot your password? Contact our support team.
              </p>
            </div>

            {/* Form Column */}
            <div className="bg-white rounded-xl shadow-md p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  required
                />

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-12 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    required
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button
                  type="submit"
                  className=" px-5 py-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg hover:cursor-pointer transform hover:-translate-y-0.5"
                >
                  Login
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      {/*Mock Users*/}
      <div className="max-w-7xl mx-auto mt-8 text-sm text-gray-500">
        <p>Use the following mock accounts to log in:</p>
        <ul className="list-disc list-inside">
          <li>Admin: <span className="font-semibold">admin@example.com</span> / <span className="font-semibold">1234</span></li>
          <li>Kid: <span className="font-semibold">kid@example.com</span> / <span className="font-semibold">1234</span></li>
        </ul>
      </div>
    </section>
  )
}

export default LoginForm
