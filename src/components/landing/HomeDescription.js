import React, { useEffect } from 'react';
import { useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  ShieldCheckIcon,
  GlobeAltIcon,
  UserGroupIcon,
  BoltIcon,
  BuildingLibraryIcon,
  WalletIcon,
  HomeIcon,
  CreditCardIcon,
  HeartIcon,
  UserIcon,
  TruckIcon, // Using TruckIcon for Auto Insurance
  BookOpenIcon, // For Education Loans
  CurrencyDollarIcon, // For Gold Loans (represents value/money)
  PaperAirplaneIcon, // For Travel Insurance
  BuildingOffice2Icon, // For Property/Business Insurance
  ChartPieIcon, // For Financial Planning
  HandRaisedIcon, // For Advisory/Support
  LightBulbIcon, // For Innovation/Vision
  ChatBubbleLeftRightIcon, // For Testimonials
  QuestionMarkCircleIcon, // For FAQ
  PhoneIcon, // For Contact
  MapPinIcon, // For Location
  BriefcaseIcon, // For Business
} from '@heroicons/react/24/solid';

// Data for the "Why Choose Seven Finance" features
const features = [
  {
    title: 'Trusted',
    subtitle: 'Trusted Since Years',
    description: 'Providing reliable financial solutions for decades, built on a foundation of trust and integrity.',
    icon: <ShieldCheckIcon className="h-6 w-6 text-white" />,
    color: 'bg-blue-600',
  },
  {
    title: 'Coverage',
    subtitle: 'Wide Coverage',
    description: 'Comprehensive financial products and services covering all aspects of your personal and business needs.',
    icon: <GlobeAltIcon className="h-6 w-6 text-white" />,
    color: 'bg-emerald-600',
  },
  {
    title: 'Support',
    subtitle: 'Customer Support',
    description: 'Dedicated 24/7 customer support to assist you promptly and efficiently, anytime, anywhere.',
    icon: <UserGroupIcon className="h-6 w-6 text-white" />,
    color: 'bg-yellow-500',
  },
  {
    title: 'Easy Process',
    subtitle: 'Easy Application Process',
    description: 'Streamlined and user-friendly application procedures for all our services, ensuring a hassle-free experience.',
    icon: <BoltIcon className="h-6 w-6 text-white" />,
    color: 'bg-red-500',
  },
  {
    title: 'Network',
    subtitle: 'Vast Network',
    description: 'An extensive network of partners, branches, and digital platforms for seamless access and convenience.',
    icon: <BuildingLibraryIcon className="h-6 w-6 text-white" />,
    color: 'bg-purple-600',
  },
  {
    title: 'Affordable',
    subtitle: 'Affordable Plans',
    description: 'Financial solutions designed to be budget-friendly and accessible, offering great value without compromise.',
    icon: <WalletIcon className="h-6 w-6 text-white" />,
    color: 'bg-green-600',
  },
];

// Data for Testimonials
const testimonials = [
  {
    name: 'Priya Sharma',
    quote: "Seven Finance helped me secure a home loan with incredible ease. Their team was supportive and transparent throughout the process. Highly recommended!",
    city: 'Mumbai',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    quote: "I found the perfect health insurance plan for my family through Seven Finance. The coverage is excellent, and the customer service is outstanding.",
    city: 'Delhi',
    rating: 5,
  },
  {
    name: 'Anjali Singh',
    quote: "Their business loan solutions were exactly what my startup needed to scale. Quick approvals and flexible terms made a huge difference.",
    city: 'Bengaluru',
    rating: 4,
  },
  {
    name: 'Vikram Patel',
    quote: "The financial planning advice I received was invaluable. Seven Finance truly understands individual needs and provides tailored strategies.",
    city: 'Chennai',
    rating: 5,
  },
];

// Data for FAQ
const faqTabs = [
  {
    label: "General",
    icon: "🔰",
    faqs: [
      {
        question: "What is Seven Financials?",
        answer: "Seven Financials is a financial education platform that helps beginners understand stock market investing, SIPs, mutual funds, and personal finance—starting from just ₹100.",
      },
      {
        question: "Who is this platform for?",
        answer: "Students, job-seekers, housewives, freelancers, and anyone looking to start their investment journey from scratch.",
      },
      {
        question: "Do I need any prior financial knowledge?",
        answer: "Not at all. Our beginner course is designed for complete newcomers.",
      },
      {
        question: "Is this SEBI-registered?",
        answer: "We do not provide stock tips or advisory services. We are an educational platform focused on financial literacy.",
      },
      {
        question: "Is it safe to invest through your platform?",
        answer: "We do not directly handle investments. We guide you through trusted third-party apps like Zerodha, Groww, or Upstox.",
      },
    ],
  },
  {
    label: "Course",
    icon: "🎓",
    faqs: [
      {
        question: "What is included in the ₹499 stock market course?",
        answer: "7-day video modules\nPDF worksheets\nReal examples\nBonus: Mutual fund & ETF guides\nLifetime access",
      },
      {
        question: "Is it live or recorded?",
        answer: "All modules are pre-recorded and self-paced.",
      },
      {
        question: "Can I watch the videos multiple times?",
        answer: "Yes, you get lifetime access and unlimited views.",
      },
      {
        question: "Will I get a certificate?",
        answer: "Yes, you receive a branded certificate after completing the course.",
      },
      {
        question: "What language is the course in?",
        answer: "Currently available in simple Hindi with mix of English terms. English version is launching soon.",
      },
    ],
  },
  {
    label: "Payments & Access",
    icon: "💸",
    faqs: [
      {
        question: "How can I pay for the course?",
        answer: "You can pay using UPI, debit card, credit card, net banking, or wallets.",
      },
      {
        question: "Is there EMI available?",
        answer: "Not needed—our course is very affordable at ₹499.",
      },
      {
        question: "I paid but didn’t get access. What should I do?",
        answer: "Please message us on WhatsApp with your payment screenshot or email: support@sevenfinancials.in",
      },
      {
        question: "Is there a refund policy?",
        answer: "Since this is a digital product, we do not offer refunds once access is granted.",
      },
      {
        question: "Can I share the course with a friend?",
        answer: "No. Sharing login credentials violates our policy and may lead to account suspension.",
      },
    ],
  },
  {
    label: "Investing Basics",
    icon: "📈",
    faqs: [
      {
        question: "Can I really start investing with ₹100?",
        answer: "Yes! Many mutual funds and ETFs allow SIPs from ₹100/month.",
      },
      {
        question: "What is a SIP?",
        answer: "SIP stands for Systematic Investment Plan — a method of investing small amounts regularly into mutual funds.",
      },
      {
        question: "What is a Demat account?",
        answer: "It’s a digital account to hold your shares, mutual funds, or ETFs — required for investing in the stock market.",
      },
      {
        question: "Which app do you recommend to start investing?",
        answer: "We recommend trusted platforms like Zerodha, Groww, INDmoney, and Upstox.",
      },
      {
        question: "Do I need a PAN card to invest?",
        answer: "Yes, a PAN card and KYC verification are required to open a Demat account in India.",
      },
    ],
  },
  {
    label: "Security & Legal",
    icon: "🔒",
    faqs: [
      {
        question: "Is my data secure?",
        answer: "Yes, we follow strict privacy practices. Payment data is handled securely via trusted gateways.",
      },
      {
        question: "Do you sell my information to others?",
        answer: "No. Your information is never sold or shared with third parties.",
      },
      {
        question: "Do you guarantee returns on investments?",
        answer: "No. All investments are subject to market risk. We provide education—not predictions or tips.",
      },
    ],
  },
  {
    label: "Certificates & Bonuses",
    icon: "🧾",
    faqs: [
      {
        question: "How do I get my certificate?",
        answer: "After completing all modules and quizzes, your certificate will be emailed or sent via WhatsApp.",
      },
      {
        question: "Can I add this certificate to LinkedIn or my resume?",
        answer: "Yes, it shows your initiative and understanding of financial concepts.",
      },
      {
        question: "Do you offer advanced courses?",
        answer: "Coming soon! We’re working on intermediate-level trading, options, and tax planning courses.",
      },
    ],
  },
  {
    label: "Support & Community",
    icon: "📲",
    faqs: [
      {
        question: "How do I contact support?",
        answer: "Email: support@sevenfinancials.in or WhatsApp: 7484950909",
      },
      {
        question: "Do you have a Telegram channel?",
        answer: "Yes! Join us at t.me/+Fbp33PQHyDc0OTQ1 for updates, blogs, and resources.",
      },
      {
        question: "Is there a community for learners?",
        answer: "Yes, you’ll be added to a private group after joining the course.",
      },
      {
        question: "Can I give feedback or request a new topic?",
        answer: "Absolutely! We love hearing from our learners. Drop us a DM or email any time.",
      },
    ],
  },
];

const HomeDescription = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Increased duration for smoother animations
  }, []);
  const [activeFaqTab, setActiveFaqTab] = useState(0);

  return (
    <section className="bg-[rgb(10_15_28)] text-white font-gilroy relative overflow-hidden">
      {/* Background pattern - subtle */}
      <div className="absolute inset-0 z-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-42 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 24c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM24 13.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm31.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM12 3c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 3c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM36 45c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-42 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 55.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM24 55.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm31.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: 'auto',
      }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 lg:py-24 relative z-10">

        {/* Hero-like Introduction */}
        <section className="text-center mb-20 md:mb-28 lg:mb-36" data-aos="zoom-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Your Partner in <span className="text-blue-500">Financial Growth</span> & Security
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            At Seven Finance, we are dedicated to providing comprehensive and innovative financial solutions,
            from personalized loans to robust insurance plans, designed to empower your future.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
                    data-aos="fade-up" data-aos-delay="200">
              Explore Services
            </button>
            <button className="bg-transparent border border-gray-500 hover:border-blue-500 text-gray-200 hover:text-blue-500 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
                    data-aos="fade-up" data-aos-delay="300">
              Get in Touch
            </button>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20" data-aos="fade-up">
          <div data-aos="fade-right" data-aos-delay="200">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-blue-500">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              Our mission is to be the most trusted and customer-centric financial service provider,
              simplifying access to essential financial products and fostering long-term prosperity for
              individuals and businesses across the nation. We are committed to transparency, innovation,
              and unwavering support.
            </p>
          </div>
          <div data-aos="fade-left" data-aos-delay="300">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-emerald-500">Our Vision</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              We envision a future where financial well-being is accessible to everyone. By leveraging
              technology, personalized service, and a deep understanding of market needs, we aim to be
              the preferred choice for all loan and insurance solutions, setting new benchmarks for
              excellence in the financial industry.
            </p>
          </div>
        </section>

        {/* Loan Services Section */}
        <section className="py-16 md:py-24 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6" data-aos="fade-down">
            OUR COMPREHENSIVE <span className="text-blue-500">LOAN</span> SERVICES
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-14 text-base md:text-lg" data-aos="fade-down" data-aos-delay="100">
            Empowering your aspirations with our diverse range of loan solutions, tailored to meet your
            unique financial needs and help you achieve your dreams.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Personal Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <BoltIcon className="h-10 w-10 text-blue-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Personal Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Quick and flexible personal loans for any need – be it a wedding, medical emergency, or vacation. Simple documentation and fast disbursal.
              </p>
              <button className="mt-6 text-blue-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Business Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <BriefcaseIcon className="h-10 w-10 text-green-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Business Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Customized funding solutions to kickstart your startup, expand operations, or manage working capital efficiently. Grow your enterprise with us.
              </p>
              <button className="mt-6 text-green-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Home Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <HomeIcon className="h-10 w-10 text-yellow-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Home Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Turn your dream home into a reality with our attractive home loan interest rates and flexible repayment options. Your home awaits.
              </p>
              <button className="mt-6 text-yellow-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Education Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <BookOpenIcon className="h-10 w-10 text-indigo-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Education Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Invest in your future with our education loans, covering tuition fees, accommodation, and study materials for higher education.
              </p>
              <button className="mt-6 text-indigo-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Vehicle Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <TruckIcon className="h-10 w-10 text-orange-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Vehicle Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Drive home your dream car or bike with our easy and affordable vehicle loan options. New or used, we've got you covered.
              </p>
              <button className="mt-6 text-orange-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Gold Loans */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <CurrencyDollarIcon className="h-10 w-10 text-amber-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Gold Loans</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Unlock the value of your gold quickly and securely with our instant gold loan services. Best rates and flexible repayment.
              </p>
              <button className="mt-6 text-amber-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Learn More
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <div className="text-center mt-16" data-aos="zoom-in" data-aos-delay="700">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Ready to Apply for a Loan?</h3>
            <p className="text-gray-300 max-w-xl mx-auto mb-6">
              Our experts are ready to guide you through a smooth and efficient application process.
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
              Apply Now
            </button>
          </div>
        </section>

        {/* Insurance Offerings Section */}
        <section className="py-16 md:py-24 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6" data-aos="fade-down">
            EXPLORE OUR <span className="text-emerald-500">INSURANCE</span> OFFERINGS
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-14 text-base md:text-lg" data-aos="fade-down" data-aos-delay="100">
            Secure your future and protect what matters most with our comprehensive range of insurance
            plans, providing peace of mind and financial stability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Health Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <HeartIcon className="h-10 w-10 text-red-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Health Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Comprehensive health coverage for you and your family, ensuring access to quality medical care without financial stress.
              </p>
              <button className="mt-6 text-red-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Life Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <UserIcon className="h-10 w-10 text-blue-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Life Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Protect your loved ones' financial future with our flexible and reliable life insurance policies. Secure their dreams.
              </p>
              <button className="mt-6 text-blue-300 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Auto Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <TruckIcon className="h-10 w-10 text-purple-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Auto Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Drive with confidence knowing you're protected with our comprehensive auto insurance coverage. Tailored plans for your vehicle.
              </p>
              <button className="mt-6 text-purple-300 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Travel Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <PaperAirplaneIcon className="h-10 w-10 text-cyan-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Travel Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Travel worry-free with our comprehensive travel insurance, covering medical emergencies, trip cancellations, and lost luggage.
              </p>
              <button className="mt-6 text-cyan-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Property Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              <BuildingOffice2Icon className="h-10 w-10 text-lime-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Property Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Protect your most valuable asset with our robust property insurance, safeguarding your home against unforeseen events.
              </p>
              <button className="mt-6 text-lime-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            {/* Business Insurance */}
            <div
              className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <BuildingLibraryIcon className="h-10 w-10 text-fuchsia-500 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Business Insurance</h3>
              <p className="text-gray-400 text-base leading-relaxed">
                Safeguard your enterprise from risks with tailored business insurance solutions, covering property, liability, and more.
              </p>
              <button className="mt-6 text-fuchsia-400 font-medium flex items-center gap-2 hover:gap-3 transition-all">
                Get Quote
                <svg className="w-5 h-5 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
          <div className="text-center mt-16" data-aos="zoom-in" data-aos-delay="700">
            <h3 className="text-2xl font-bold mb-4 text-emerald-400">Need an Insurance Quote?</h3>
            <p className="text-gray-300 max-w-xl mx-auto mb-6">
              Get a personalized quote quickly and easily. Protect your future today!
            </p>
            <button className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-10 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
              Request a Quote
            </button>
          </div>
        </section>

        {/* Why Choose Seven Finance Section */}
        <section className="py-16 md:py-24 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 text-blue-500" data-aos="fade-down">
            WHY CHOOSE <span className="text-white">SEVEN FINANCE</span>
          </h2>
          <p
            className="text-gray-300 max-w-2xl mx-auto mb-14 text-base md:text-lg text-center"
            data-aos="fade-down"
            data-aos-delay="100"
          >
            Seven Finance stands out as a reliable and innovative financial partner, committed to your success and security.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative bg-gray-900 p-6 rounded-2xl shadow-xl border border-gray-800 hover:shadow-2xl transition duration-300 ease-in-out hover:border-blue-700 transform hover:-translate-y-1"
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center ${item.color} shadow-lg group-hover:scale-110 transition transform duration-300 mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-1">{item.subtitle}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                <div className="mt-5">
                  <button className="text-sm text-blue-500 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                    Know More
                    <svg
                      className="w-4 h-4 transform transition-transform duration-200"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Our Expertise / Financial Planning & Advisory */}
        <section className="py-16 md:py-24 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6" data-aos="fade-down">
            OUR <span className="text-yellow-500">EXPERTISE</span> & ADVISORY
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-14 text-base md:text-lg" data-aos="fade-down" data-aos-delay="100">
            Beyond products, we offer expert guidance to help you navigate complex financial landscapes and make informed decisions for a secure future.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group" data-aos="fade-right" data-aos-delay="100">
              <ChartPieIcon className="h-10 w-10 text-purple-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Wealth Management</h3>
              <p className="text-gray-400 text-base">Personalized strategies to grow and preserve your wealth across generations.</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group" data-aos="fade-up" data-aos-delay="200">
              <HandRaisedIcon className="h-10 w-10 text-teal-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Retirement Planning</h3>
              <p className="text-gray-400 text-base">Secure your golden years with robust retirement plans designed for peace of mind.</p>
            </div>
            <div className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group" data-aos="fade-left" data-aos-delay="300">
              <LightBulbIcon className="h-10 w-10 text-orange-400 mb-5 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-2xl font-semibold mb-3">Investment Guidance</h3>
              <p className="text-gray-400 text-base">Expert advice to help you make informed investment decisions and maximize returns.</p>
            </div>
          </div>
        </section>

        {/* Client Testimonials Section */}
        <section className="py-16 md:py-24 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6" data-aos="fade-down">
            WHAT OUR <span className="text-pink-500">CLIENTS SAY</span>
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-14 text-base md:text-lg" data-aos="fade-down" data-aos-delay="100">
            Hear directly from our satisfied customers about their experiences with Seven Finance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-800 bg-opacity-70 rounded-lg p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                data-aos="zoom-in-up"
                data-aos-delay={index * 150}
              >
                <ChatBubbleLeftRightIcon className="h-8 w-8 text-blue-400 mb-4" />
                <p className="text-lg italic text-gray-300 mb-6">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    {/* Placeholder for avatar, could add real images */}
                    <div className="h-12 w-12 rounded-full bg-blue-700 flex items-center justify-center text-xl font-bold text-white">
                      {testimonial.name.charAt(0)}
                    </div>
                  </div>
                  <div className="ml-4">
                    <p className="font-semibold text-lg text-white">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.city}</p>
                    <div className="flex mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.543 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.788.565-1.843-.197-1.543-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      {[...Array(5 - testimonial.rating)].map((_, i) => (
                        <svg key={i} className="h-4 w-4 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.683-1.543 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.788.565-1.843-.197-1.543-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section - Tabbed */}
      <section className="py-16 md:py-24 mb-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6" data-aos="fade-down">
          FREQUENTLY ASKED <span className="text-teal-500">QUESTIONS</span>
        </h2>
        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10 text-base md:text-lg" data-aos="fade-down" data-aos-delay="100">
          Find quick answers to the most common questions about our services.
        </p>
        <div className="max-w-3xl mx-auto">
          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {faqTabs.map((tab, idx) => (
              <button
                key={tab.label}
                className={`px-4 py-2 rounded-full font-semibold transition-colors duration-200 ${
                  activeFaqTab === idx
                    ? 'bg-teal-500 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-teal-700 hover:text-white'
                }`}
                onClick={() => setActiveFaqTab(idx)}
              >
                <span className="mr-1">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
          {/* FAQ List */}
          {faqTabs[activeFaqTab].faqs.map((faq, index) => (
            <div
              key={index}
              className="mb-4 border-b border-gray-700 pb-4"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <details className="group">
                <summary className="flex justify-between items-center cursor-pointer py-2 font-semibold text-lg text-white hover:text-blue-400 transition-colors duration-200">
                  {faq.question}
                  <span className="ml-4 flex-shrink-0">
                    <QuestionMarkCircleIcon className="w-6 h-6 group-open:hidden text-gray-400" />
                  </span>
                </summary>
                <p className="pt-2 pb-4 text-gray-300 leading-relaxed text-base whitespace-pre-line">
                  {faq.answer}
                </p>
              </details>
            </div>
          ))}
        </div>
      </section>

        {/* Call to Action / Contact Section */}
        <section className="py-16 md:py-24 text-center bg-gray-900 rounded-3xl shadow-2xl border border-gray-800" data-aos="zoom-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Ready to Take the Next Step?
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-10 text-lg">
            Whether you need a loan, insurance, or financial advice, our team at Seven Finance is here to help.
            Reach out to us today!
          </p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 flex items-center gap-2">
              <PhoneIcon className="h-5 w-5" /> Contact Us
            </a>
            <a href="#services" className="bg-transparent border border-gray-500 hover:border-emerald-500 text-gray-200 hover:text-emerald-500 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 flex items-center gap-2">
              <GlobeAltIcon className="h-5 w-5" /> Our Services
            </a>
          </div>
        </section>

      </div>
    </section>
  );
};

export default HomeDescription;