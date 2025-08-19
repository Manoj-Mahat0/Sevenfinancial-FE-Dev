import React from 'react';
import {
  FaFacebookF, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

function Footer() {
  return (
    <footer className="bg-[#0A0F1C]  overflow-hidden text-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-y-12 gap-x-8 lg:gap-x-16">

        {/* Logo & Description */}
        <div className="col-span-1 lg:col-span-2 xl:col-span-1">
          <img
  src="/seven-logo.png"
  alt="Seven Financials"
  className="h-12 md:h-14 bg-transparent  filter brightness-0 invert"
/>

          <p className="text-[#B0B0B0] text-base leading-relaxed mb-3 max-w-xs">
            <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent font-semibold">
              Empowering India with Financial Wisdom
            </span>
            <br />
            At Seven Financials, we make stock market education{' '}
            <span className="text-blue-400 font-medium">simple</span>,{' '}
            <span className="text-emerald-400 font-medium">affordable</span>, and{' '}
            <span className="text-pink-400 font-medium">accessible</span> for all.
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="px-3 py-1 rounded-full bg-blue-900/60 text-blue-300 text-xs font-semibold shadow">
              #FinancialLiteracy
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-900/60 text-emerald-300 text-xs font-semibold shadow">
              #InvestSmart
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-6 font-['Montserrat'] text-[#F8F8F8] border-b-2 border-blue-600 w-fit pb-2">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3 text-[#E0E0E0] text-base">
            <li><a href="/" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="/about" className="hover:text-blue-400 transition">About Us</a></li>
            <li><a href="/services" className="hover:text-blue-400 transition">Services</a></li>
            <li><a href="/products" className="hover:text-blue-400 transition">Products</a></li>
            <li><a href="/contact" className="hover:text-blue-400 transition">Contact</a></li>
            <li><a href={localStorage.getItem('auth_token') ? '/admin' : '/login'} className="hover:text-blue-400 transition">Admin Panel</a></li>
            <li><a href="/privacy-policy" className="hover:text-blue-400 transition">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions" className="hover:text-blue-400 transition">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-6 font-['Montserrat'] text-[#F8F8F8] border-b-2 border-blue-600 w-fit pb-2">
            Contact Us
          </h3>
          <div className="space-y-4 text-base text-[#E0E0E0]">
            <div className="flex items-start">
              <FaMapMarkerAlt className="mt-1 mr-3 text-blue-400" />
              <span>Bank More, Dhanbad, Jharkhand, 826001</span>
            </div>
            <div className="flex items-center">
              <FaPhone className="mr-3 text-blue-400" />
              <a href="tel:+917484950909" className="hover:text-blue-400 transition">+91 7484950909</a>
            </div>
            <div className="flex items-center">
              <FaPhone className="mr-3 text-blue-400" />
              <a href="tel:+917549364149" className="hover:text-blue-400 transition">+91 7549364149</a>
            </div>
            <div className="flex items-center">
              <FaEnvelope className="mr-3 text-blue-400" />
              <a href="mailto:support@sevenfinancials.in" className="hover:text-blue-400 transition">support@sevenfinancials.in</a>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-6 font-['Montserrat'] text-[#F8F8F8] border-b-2 border-blue-600 w-fit pb-2">
            Follow Us
          </h3>
          <div className="flex flex-col space-y-4 text-lg">
            {[
              { href: "https://www.facebook.com/profile.php?id=61577215272650", icon: <FaFacebookF />, label: "Facebook", color: "text-blue-600" },
              { href: "https://www.instagram.com/seven_financials", icon: <FaInstagram />, label: "Instagram", color: "text-pink-600" },
              { href: "https://twitter.com/FinancialsSeven", icon: <FaXTwitter />, label: "Twitter", color: "text-blue-400" },
              { href: "https://www.linkedin.com/in/seven-financials-87a8a5367/", icon: <FaLinkedin />, label: "LinkedIn", color: "text-blue-600" },
            ].map(({ href, icon, label, color }, i) => (
              <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={`flex items-center text-[#E0E0E0] hover:${color} transition`}>
                <span className="mr-3 text-2xl group-hover:scale-110 transition-transform">{icon}</span> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-6 font-['Montserrat'] text-[#F8F8F8] border-b-2 border-blue-600 w-fit pb-2">
            Subscribe
          </h3>
          <p className="text-[#B0B0B0] text-base mb-6">Get the latest updates and offers straight to your inbox.</p>
          <form className="flex flex-col space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              aria-label="Email address"
              className="px-5 py-3 rounded-lg text-gray-800 bg-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
              required
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-16 pt-8 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} Seven Financials. All rights reserved.</p>
        <p className="mt-3 text-xs sm:text-sm">
          Designed and Developed by{' '}
          <a
            href="https://systaio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline font-medium"
          >
            Systaio Technologies
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
