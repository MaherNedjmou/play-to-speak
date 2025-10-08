'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import logo from '../../public/logo.png'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'الرئيسية' },
    { href: '/about', label: 'من نحن' },
    { href: '/services', label: 'الخدمات' },
    { href: '/games', label: 'الألعاب' },
    { href: '/contact', label: 'اتصل بنا' },
  ]

  // Add scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`bg-white border-b border-gray-200 sticky top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? 'shadow-lg' : 'shadow-none'
      }`}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <img src={logo.src} alt="شعار" className="h-16 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 font-semibold transition-all relative ${
                  pathname === link.href
                    ? 'text-cyan-600 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-teal-400 after:rounded-full'
                    : 'text-slate-600 hover:text-cyan-600 hover:after:absolute hover:after:bottom-0 hover:after:left-0 hover:after:right-0 hover:after:h-0.5 hover:after:bg-gradient-to-r hover:after:from-blue-400 hover:after:to-cyan-400 hover:after:rounded-full'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Buttons */}
            <div className="flex gap-3 mr-6">
              <Link
                href="/register"
                className="px-5 py-2 bg-gradient-to-r from-orange-400 to-coral-400 text-white rounded-full font-semibold hover:from-orange-500 hover:to-coral-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                style={{backgroundImage: 'linear-gradient(to right, #fb923c, #f97316)'}}
              >
                تسجيل
              </Link>
              <Link
                href="/login"
                className="px-5 py-2 border-3 border-cyan-400 text-cyan-600 rounded-full font-semibold hover:bg-cyan-50 transition-all shadow-sm hover:shadow-md"
              >
                دخول
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-cyan-600 hover:text-cyan-700 focus:outline-none"
            >
              <svg
                className="h-7 w-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t-2 border-cyan-200">
            <div className="px-2 pt-2 pb-3 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 font-semibold transition-all relative text-right ${
                    pathname === link.href
                      ? 'text-cyan-600 after:absolute after:bottom-2 after:left-4 after:right-4 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-teal-400 after:rounded-full'
                      : 'text-slate-600 hover:text-cyan-600'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Auth Buttons */}
              <div className="mt-4 flex flex-col gap-3 pt-2">
                <Link
                  href="/register"
                  className="block text-center px-5 py-3 bg-gradient-to-r from-orange-400 to-coral-400 text-white rounded-full font-semibold shadow-md"
                  style={{backgroundImage: 'linear-gradient(to right, #fb923c, #f97316)'}}
                  onClick={() => setIsOpen(false)}
                >
                  تسجيل
                </Link>
                <Link
                  href="/login"
                  className="block text-center px-5 py-3 border-3 border-cyan-400 text-cyan-600 rounded-full font-semibold hover:bg-cyan-50"
                  onClick={() => setIsOpen(false)}
                >
                  دخول
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}