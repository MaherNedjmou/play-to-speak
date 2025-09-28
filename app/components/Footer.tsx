export default function Footer() {

  return (
    <footer className="h-52 bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-500 text-white flex justify-center items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/" className="hover:text-teal-100 transition-colors text-sm">Home</a></li>
              <li><a href="/about" className="hover:text-teal-100 transition-colors text-sm">About Us</a></li>
              <li><a href="/game" className="hover:text-teal-100 transition-colors text-sm">Learning Games</a></li>
              <li><a href="/contact" className="hover:text-teal-100 transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact & Scroll to Top */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm mb-6">
              <p>📧 info@speechhearing.com</p>
              <p>📞 +1 (123) 123-4567</p>
              <p>🕒 Mon-Fri: 9:00 AM - 6:00 PM</p>
            </div>
            
          </div>
        </div>

        { /* Divider */}
        <br />
        {/* Bottom Section */}          
        <div className="flex flex-col md:flex-row justify-center items-center">
          <div className="text-center md:text-right">
            <p className="text-sm text-teal-100 mb- 1">
              © 2025 Speech & Hearing Platform. All rights reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}