import React, { useEffect } from 'react';
import {
  FaUserCheck, FaBookOpen, FaUserShield, FaMoneyCheckAlt, FaGavel, FaLink,
  FaCopyright, FaGlobe, FaSyncAlt, FaEnvelope
} from 'react-icons/fa';
import { MdSecurity, MdOutlineContactSupport } from 'react-icons/md';
import { BsFillPersonCheckFill } from 'react-icons/bs';
import { TbMessage2Check } from 'react-icons/tb';
import { HiOutlineDocumentSearch } from 'react-icons/hi';
import AOS from 'aos';
import 'aos/dist/aos.css';

const terms = [
  {
    icon: <FaUserCheck className="text-4xl text-teal-300 group-hover:scale-110 transition" />,
    title: "1. Acceptance of Terms",
    content: "By using this website or our services, you accept all the terms outlined in this document, as well as our Privacy Policy. If you do not agree, please do not use the website.",
    delay: 0,
  },
  {
    icon: <FaBookOpen className="text-4xl text-indigo-300 group-hover:scale-110 transition" />,
    title: "2. Educational Purpose Only",
    content: (
      <>
        All content, including courses, blogs, videos, and downloadable material, is provided for educational and informational purposes only. <br />
        <span className="text-yellow-300 font-semibold">We do not provide personalized investment advice or financial planning.</span><br />
        Investments are subject to risk. Seven Financials is not responsible for any losses.
      </>
    ),
    delay: 100,
  },
  {
    icon: <FaUserShield className="text-4xl text-blue-300 group-hover:scale-110 transition" />,
    title: "3. User Eligibility",
    content: "You must be 18+ or have guardian consent to use our services.",
    delay: 200,
  },
  {
    icon: <FaMoneyCheckAlt className="text-4xl text-green-300 group-hover:scale-110 transition" />,
    title: "4. Purchases & Payments",
    content: (
      <>
        All course sales are <span className="text-pink-300 font-semibold">final and non-refundable</span> unless stated. Payments are securely processed by third-party gateways.
      </>
    ),
    delay: 300,
  },
  {
    icon: <MdSecurity className="text-4xl text-yellow-300 group-hover:scale-110 transition" />,
    title: "5. User Conduct",
    content: (
      <>
        <span>You agree not to:</span>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Distribute or sell our content without permission</li>
          <li>Engage in unlawful or abusive behavior</li>
          <li>Share your login credentials</li>
        </ul>
        <p className="mt-2 text-red-300">We may suspend accounts that violate these rules.</p>
      </>
    ),
    delay: 400,
  },
  {
    icon: <FaLink className="text-4xl text-purple-300 group-hover:scale-110 transition" />,
    title: "6. Affiliate Links & Promotions",
    content: (
      <>
        We may use affiliate links (e.g. Zerodha, Upstox). We earn a commission with no extra cost to you. <br />
        <span className="text-purple-300">We only recommend trusted platforms.</span>
      </>
    ),
    delay: 500,
  },
  {
    icon: <FaCopyright className="text-4xl text-pink-300 group-hover:scale-110 transition" />,
    title: "7. Intellectual Property",
    content: (
      <>
        All content is owned by Seven Financials. <br />
        <span className="text-pink-300">Copying or redistribution may lead to legal action.</span>
      </>
    ),
    delay: 600,
  },
  {
    icon: <FaGlobe className="text-4xl text-cyan-300 group-hover:scale-110 transition" />,
    title: "8. Website Access",
    content: (
      <>
        We strive for uninterrupted access, but cannot guarantee:
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Error-free or uninterrupted service</li>
          <li>Virus-free access</li>
        </ul>
        <span className="block mt-2 text-cyan-300">We’re not liable for technical issues.</span>
      </>
    ),
    delay: 700,
  },
  {
    icon: <FaSyncAlt className="text-4xl text-orange-300 group-hover:scale-110 transition" />,
    title: "9. Modifications",
    content: "We may modify these terms at any time. Updated versions will be posted here.",
    delay: 800,
  },
  {
    icon: <MdOutlineContactSupport className="text-4xl text-teal-300 group-hover:scale-110 transition" />,
    title: "10. Contact",
    content: (
      <>
        Questions? Contact us at:<br />
        <span className="flex items-center gap-2 mt-1">
          <FaEnvelope className="inline text-teal-300" />
          <a href="mailto:support@sevenfinancials.in" className="underline text-teal-300">
            support@sevenfinancials.in
          </a>
        </span>
      </>
    ),
    delay: 900,
  },
];

const TermsAndConditionsPage = () => {
  useEffect(() => {
    AOS.init({ duration: 900 });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 md:px-20 py-16">
      <div className="max-w-5xl mx-auto">

        {/* Header Section */}
        <div className="text-center mb-14" data-aos="zoom-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-blue-500 shadow-lg mb-4">
            <FaGavel className="text-white text-4xl" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-teal-400 mb-3">Terms & Conditions</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Welcome to <span className="text-white font-semibold">Seven Financials</span>. By using our services, you agree to the following terms.
          </p>
        </div>

        {/* Terms Section */}
        <div className="grid gap-10 md:grid-cols-2">
          {terms.map((term, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={term.delay}
              className="group bg-gray-800/30 backdrop-blur-md border border-gray-700 rounded-2xl p-6 shadow-xl transition-all hover:shadow-2xl hover:bg-gray-800/50"
            >
              <div className="flex items-center gap-3 mb-3">
                {term.icon}
                <h2 className="text-xl font-semibold text-white">{term.title}</h2>
              </div>
              <div className="text-gray-300 text-sm leading-relaxed">{term.content}</div>
            </div>
          ))}
        </div>

        {/* Footer Notes */}
        <div className="mt-20 flex flex-col items-center gap-5 text-center" data-aos="zoom-in-up" data-aos-delay="1000">
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <BsFillPersonCheckFill className="text-2xl text-teal-400" />
            <span>Your trust is our priority. We maintain transparency and fairness.</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <TbMessage2Check className="text-2xl text-green-400" />
            <span>We respond to queries within 24 hours.</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-base">
            <HiOutlineDocumentSearch className="text-2xl text-blue-400" />
            <span>Please check this page regularly for updates.</span>
          </div>
        </div>

        {/* Agreement Footer */}
        <p className="mt-12 text-sm text-center text-gray-500">
          By continuing to use our services, you acknowledge and agree to these Terms.
        </p>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
