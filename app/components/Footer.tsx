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
          <div className="text-right">
            <h3 className="text-xl font-semibold mb-8 text-cyan-300">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-cyan-300 transition-colors text-slate-100">الرئيسية</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-300 transition-colors text-slate-100">من نحن</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-cyan-300 transition-colors text-slate-100">الخدمات</Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-cyan-300 transition-colors text-slate-100">الألعاب</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-300 transition-colors text-slate-100">اتصل بنا</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="text-xl font-semibold mb-8 text-orange-300">
              تواصل معنا
            </h3>
            <div className="space-y-4 text-slate-100">
              <p>📧 playtospeak@gmail.com</p>
              <p>📞 4567-123 (123) 1+</p>
              <p>🕒 السبت-الخميس: 9:00 صباحاً - 6:00 مساءً</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-10 border-cyan-300/30" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-right gap-6">
          <p className="text-sm text-slate-200">
            © 2025 منصة ألعب لأتكلم. جميع الحقوق محفوظة . 
            تم تطوير المنصة من طرف <Link href={"https://www.linkedin.com/in/mahernedjmou"} target="_blank" className="hover:text-cyan-300 transition-colors">Maher Nedjmou</Link>
          </p>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="group bg-gradient-to-br from-cyan-400 to-teal-400 hover:from-cyan-500 hover:to-teal-500 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg hover:shadow-cyan-400/50 transform hover:-translate-y-1"
            aria-label="انتقل للأعلى"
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