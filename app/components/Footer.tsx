"use client";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-600 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Grid Section */}
        <div className="grid md:grid-cols-2 gap-16 mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-amber-200">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  className="hover:text-amber-300 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  className="hover:text-amber-300 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/game"
                  className="hover:text-amber-300 transition-colors"
                >
                  Learning Games
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-amber-300 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-amber-200">
              Contact Us
            </h3>
            <div className="space-y-3 text-slate-100">
              <p>📧 info@speechhearing.com</p>
              <p>📞 +1 (123) 123-4567</p>
              <p>🕒 Mon-Fri: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-6 border-amber-200/30" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
          <p className="text-sm text-amber-100">
            © 2025 Speech & Hearing Platform. All rights reserved.
          </p>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="group bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 cursor-pointer border border-white/30 hover:border-white/50 shadow-lg hover:shadow-amber-200/30"
            aria-label="Scroll to top"
          >
            <span className="transform group-hover:-translate-y-1 transition-transform duration-300 text-2xl">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
