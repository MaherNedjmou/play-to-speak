"use client";

import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-r from-slate-600 via-slate-700 to-slate-600 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-16 mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-8 text-cyan-300">
              Quick Links
            </h3>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors text-slate-100">Home</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-300 transition-colors text-slate-100">About Us</Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-cyan-300 transition-colors text-slate-100">Games</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors text-slate-100">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-8 text-orange-300">
              Contact Us
            </h3>
            <div className="space-y-4 text-slate-100">
              <p>📧 playtospeak@gmail.com</p>
              <p>📞 +1 (123) 123-4567</p>
              <p>🕒 Sat-Thu: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-10 border-cyan-300/30" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
          <p className="text-sm text-slate-200">
            © 2025 ألعب لأتكلم Platform. All rights reserved.
          </p>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="group bg-gradient-to-br from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-400/50 transform hover:-translate-y-1"
            aria-label="Scroll to top"
          >
            <span className="transform group-hover:-translate-y-1 transition-transform duration-300 text-2xl text-white font-bold">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}