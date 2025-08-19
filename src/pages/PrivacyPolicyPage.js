import React, { useEffect } from 'react';
import {
  FaShieldAlt, FaUserSecret, FaDatabase, FaWhatsapp, FaEnvelope, FaCookieBite, FaTools
} from 'react-icons/fa';
import { MdUpdate, MdOutlinePrivacyTip } from 'react-icons/md';
import { BsFillPersonCheckFill } from 'react-icons/bs';
import { TbMessage2Check } from 'react-icons/tb';
import { HiOutlineDocumentSearch } from 'react-icons/hi';
import AOS from 'aos';
import 'aos/dist/aos.css';

const sections = [
  {
    icon: <FaUserSecret className="text-4xl text-teal-300 group-hover:scale-110 transition" />,
    title: "1. What Information We Collect",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>Name, email address, phone number (during sign-up or contact)</li>
        <li>Payment details (via secure third-party gateways only)</li>
        <li>Course progress and feedback</li>
        <li>Messages or data you share via WhatsApp or forms</li>
        <li>Website usage data (via cookies or analytics)</li>
      </ul>
    ),
    delay: 0,
  },
  {
    icon: <FaTools className="text-4xl text-indigo-300 group-hover:scale-110 transition" />,
    title: "2. How We Use Your Information",
    content: (
      <>
        <ul className="list-disc list-inside space-y-1">
          <li>Provide access to our courses and services</li>
          <li>Share updates, promotions, and educational content</li>
          <li>Improve our website and customer support</li>
          <li>Send offers via WhatsApp, email, or SMS (with consent)</li>
          <li>Track affiliate performance</li>
        </ul>
        <p className="mt-2 text-emerald-400 font-medium">
          We do <span className="underline">not</span> sell or share your data with advertisers.
        </p>
      </>
    ),
    delay: 100,
  },
  {
    icon: <FaCookieBite className="text-4xl text-yellow-300 group-hover:scale-110 transition" />,
    title: "3. Cookies & Analytics",
    content: (
      <p>
        We use cookies and Google Analytics to improve your experience. These don’t identify you personally.
      </p>
    ),
    delay: 200,
  },
  {
    icon: <FaShieldAlt className="text-4xl text-blue-300 group-hover:scale-110 transition" />,
    title: "4. Data Protection",
    content: (
      <p>
        We follow best security practices and do not store your payment data. Payments go through trusted providers like Razorpay and Instamojo.
      </p>
    ),
    delay: 300,
  },
  {
    icon: <FaWhatsapp className="text-4xl text-green-300 group-hover:scale-110 transition" />,
    title: "5. WhatsApp & Messaging",
    content: (
      <>
        <p>You may receive:</p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li>Course info</li>
          <li>Reminders & Offers</li>
          <li>Support updates</li>
        </ul>
        <p className="text-green-300 mt-1">Reply <strong>STOP</strong> anytime to unsubscribe.</p>
      </>
    ),
    delay: 400,
  },
  {
    icon: <FaDatabase className="text-4xl text-pink-300 group-hover:scale-110 transition" />,
    title: "6. Your Rights",
    content: (
      <ul className="list-disc list-inside space-y-1">
        <li>Access, correct, or delete your data</li>
        <li>Unsubscribe from promotions</li>
        <li>
          Request full data deletion via{" "}
          <a href="mailto:support@sevenfinancials.in" className="text-teal-300 underline">
            support@sevenfinancials.in
          </a>
        </li>
      </ul>
    ),
    delay: 500,
  },
  {
    icon: <MdUpdate className="text-4xl text-orange-300 group-hover:scale-110 transition" />,
    title: "7. Policy Updates",
    content: (
      <p>We may update this policy. Any changes will be shown on this page.</p>
    ),
    delay: 600,
  },
  {
    icon: <FaEnvelope className="text-4xl text-teal-300 group-hover:scale-110 transition" />,
    title: "8. Contact Us",
    content: (
      <>
        <p>If you have privacy concerns, contact us at:</p>
        <p className="mt-1">
          <a href="mailto:support@sevenfinancials.in" className="text-teal-300 underline">
            support@sevenfinancials.in
          </a>
        </p>
      </>
    ),
    delay: 700,
  },
];

const PrivacyPolicyPage = () => {
  useEffect(() => {
    AOS.init({ duration: 900 });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 md:px-20 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Hero Section */}
        <div className="text-center mb-14" data-aos="fade-down">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 shadow-lg mb-4">
            <MdOutlinePrivacyTip className="text-white text-5xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-teal-400 mb-4">Privacy Policy</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            At <span className="text-white font-semibold">Seven Financials</span>, your data is safe. Here's what we collect, why we collect it, and how we keep it protected.
          </p>
        </div>

        {/* Sections */}
        <div className="grid gap-10 md:grid-cols-2">
          {sections.map((sec, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={sec.delay}
              className="group bg-gray-800/30 backdrop-blur-md border border-gray-700 rounded-2xl p-6 shadow-xl transition-all hover:shadow-2xl hover:bg-gray-800/50"
            >
              <div className="flex items-center gap-3 mb-3">
                {sec.icon}
                <h2 className="text-xl font-semibold text-white">{sec.title}</h2>
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">{sec.content}</div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-20 flex flex-col items-center gap-5 text-center" data-aos="zoom-in-up" data-aos-delay="800">
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <BsFillPersonCheckFill className="text-2xl text-teal-400" />
            <span>Your trust is our priority. We protect your data with care.</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <TbMessage2Check className="text-2xl text-green-400" />
            <span>We respond to privacy concerns within 24 hours.</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <HiOutlineDocumentSearch className="text-2xl text-blue-400" />
            <span>Check back for updates to this policy.</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
