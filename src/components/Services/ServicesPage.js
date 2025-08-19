import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { AnimatePresence, motion } from 'framer-motion';
import { getImageUrl } from '../../Api';
import {
  UsersIcon,
  HandThumbUpIcon,
  SparklesIcon,
  ArrowPathIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/solid';
import ApiService from '../../Api';

const testimonials = [
  {
    name: 'Ramesh Kumar',
    role: 'Small Business Owner',
    quote: 'Seven Finance transformed my understanding of investments. Their clear guidance and personalized strategies helped me secure my family\'s future faster than I ever thought possible.',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Priya Sharma',
    role: 'First-Time Homebuyer',
    quote: 'The team at Seven Finance made buying my first home a smooth and stress-free process. Their expert advice on mortgages was invaluable. Highly recommend!',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'Sanjay Gupta',
    role: 'IT Professional',
    quote: 'Their approach to financial planning is truly holistic. Seven Finance helped me align my financial goals with my personal values, leading to greater peace of mind.',
    avatar: 'https://randomuser.me/api/portraits/men/78.jpg',
  },
];

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true, mirror: false });
    window.scrollTo(0, 0);
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const servicesData = await ApiService.getServices();
      setServices(servicesData);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const coreFinancialPlanningServices = [
    {
      title: 'Investment Planning',
      description: 'Strategic planning to grow your wealth through diversified portfolios, including stocks, bonds, mutual funds, and real estate. We aim for optimal returns aligning with your risk appetite.',
      icon: <ChartPieIcon className="h-16 w-16 text-blue-400" />,
      aos: 'fade-up',
    },
    {
      title: 'Retirement Planning',
      description: 'Build a secure and comfortable retirement with tailored plans that ensure financial independence. We guide you through pension schemes, annuities, and post-retirement investment strategies.',
      icon: <ClockIcon className="h-16 w-16 text-yellow-400" />,
      aos: 'fade-up',
      aosDelay: '150',
    },
    {
      title: 'Tax Optimization',
      description: 'Maximize your savings and minimize liabilities with our expert tax advisory and optimization strategies. We help you navigate complex tax codes and leverage deductions.',
      icon: <ScaleIcon className="h-16 w-16 text-red-400" />,
      aos: 'fade-up',
      aosDelay: '300',
    },
    {
      title: 'Education Funding',
      description: 'Plan for your children\'s future education with smart investment and savings solutions. We explore options like education loans, child plans, and scholarships.',
      icon: <AcademicCapIcon className="h-16 w-16 text-indigo-400" />,
      aos: 'fade-up',
      aosDelay: '450',
    },
    {
      title: 'Estate Planning',
      description: 'Ensure your legacy is protected and your assets are distributed according to your wishes. Our services include wills, trusts, and succession planning.',
      icon: <HomeModernIcon className="h-16 w-16 text-orange-400" />,
      aos: 'fade-up',
      aosDelay: '600',
    },
    {
      title: 'Budgeting & Debt Management',
      description: 'Gain control of your finances with effective budgeting tools and strategies to manage and reduce debt, paving the way for financial freedom.',
      icon: <CurrencyDollarIcon className="h-16 w-16 text-emerald-400" />,
      aos: 'fade-up',
      aosDelay: '750',
    },
  ];

  const loanSolutions = [
    {
      title: 'Home Loans',
      description: 'Realize your dream of owning a home with our flexible and competitive home loan options. We assist with documentation and swift processing.',
      icon: <HomeModernIcon className="h-14 w-14 text-blue-300" />,
      aos: 'fade-right',
    },
    {
      title: 'Personal Loans',
      description: 'Meet your immediate financial needs, from medical emergencies to weddings, with unsecured personal loans. Quick approval and minimal paperwork.',
      icon: <UsersIcon className="h-14 w-14 text-green-300" />,
      aos: 'fade-right',
      aosDelay: '100',
    },
    {
      title: 'Business Loans',
      description: 'Fuel your business growth with tailored financial support, including working capital and expansion loans. Solutions for startups and established enterprises.',
      icon: <BriefcaseIcon className="h-14 w-14 text-yellow-300" />,
      aos: 'fade-left',
    },
    {
      title: 'Auto Loans',
      description: 'Drive home your new or used vehicle with our attractive auto loan schemes. Simple application process and fast disbursal.',
      icon: <TruckIcon className="h-14 w-14 text-purple-300" />, // Corrected icon usage
      aos: 'fade-left',
      aosDelay: '100',
    },
  ];

  const wealthManagementFeatures = [
    {
      title: 'Strategic Portfolio Management',
      description: 'Dynamic portfolio adjustments based on market analysis and your evolving financial goals.',
      icon: <ChartPieIcon className="h-12 w-12 text-blue-400" />,
    },
    {
      title: 'Proactive Risk Assessment',
      description: 'Identifying and mitigating potential financial risks to protect your investments and assets.',
      icon: <ShieldExclamationIcon className="h-12 w-12 text-red-400" />,
    },
    {
      title: 'Succession & Legacy Planning',
      description: 'Structuring your wealth for inter-generational transfer with optimal tax efficiency and peace of mind.',
      icon: <HomeModernIcon className="h-12 w-12 text-orange-400" />,
    },
    {
      title: 'Exclusive Investment Opportunities',
      description: 'Access to curated, high-growth investment avenues often unavailable to the general public.',
      icon: <WalletIcon className="h-12 w-12 text-purple-400" />,
    },
  ];

  const ourProcessSteps = [
    {
      step: '1',
      title: 'Understand',
      description: 'We begin by deeply understanding your current financial situation, goals, and aspirations through detailed consultations.',
      icon: <ChatBubbleLeftRightIcon className="h-8 w-8 text-blue-400" />,
    },
    {
      step: '2',
      title: 'Analyze & Plan',
      description: 'Our experts analyze your data, identify opportunities and challenges, and craft a bespoke financial plan tailored for you.',
      icon: <ChartPieIcon className="h-8 w-8 text-emerald-400" />,
    },
    {
      step: '3',
      title: 'Implement',
      description: 'We assist you in implementing the plan, including investment execution, loan applications, and insurance policy setup.',
      icon: <ClipboardDocumentCheckIcon className="h-8 w-8 text-yellow-400" />,
    },
    {
      step: '4',
      title: 'Monitor & Adapt',
      description: 'Your financial plan is continuously monitored. We conduct regular reviews and adapt strategies to market changes and your evolving needs.',
      icon: <ArrowPathIcon className="h-8 w-8 text-purple-400" />,
    },
  ];


  return (
    <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 min-h-screen text-white font-gilroy relative overflow-x-hidden">
      {/* Sticky CTA */}
      <a
        href="https://choiceindia.com/open-free-demat-account?refercode=WUNW&source=Q0hPSUNFX0NPTk5FQ1RfQU5EUk9JRA=="
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-full shadow-2xl transition duration-300 transform hover:scale-105"
      >
        Open Free Demat Account
      </a>

      {/* Hero Section */}
      <section className="relative py-28 md:py-40 text-center flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800/80 via-indigo-900/80 to-blue-900/90 z-0" />
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-purple-600 rounded-full opacity-20 blur-3xl z-0 animate-blob" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-green-500 rounded-full opacity-10 blur-2xl z-0 animate-blob animation-delay-2000" />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg bg-gradient-to-r from-blue-400 via-purple-400 to-green-400 bg-clip-text text-transparent" data-aos="fade-down">
            Unlock Your Financial Future
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 drop-shadow" data-aos="fade-up" data-aos-delay="200">
            Discover modern, personalized financial services designed for India\'s new generation. Invest, insure, and grow with confidence.
          </p>
          <a
            href="#services"
            className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-600 hover:to-blue-600 text-white font-bold py-4 px-10 rounded-full shadow-xl transition duration-300 transform hover:scale-105 text-lg"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            Explore Our Services
          </a>
        </div>
      </section>

      {/* SVG Divider */}
      <div className="w-full overflow-hidden -mt-1">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-24">
          <path fill="#181C2A" d="M0,0 C480,100 960,0 1440,100 L1440,100 L0,100 Z" />
        </svg>
      </div>

      {/* Services Section */}
      <section id="services" className="relative py-24 md:py-32 bg-[#181C2A]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent" data-aos="fade-down">
            Our Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 flex flex-col items-center text-center border border-white/20 hover:border-blue-400 hover:shadow-blue-400/20 transition-all duration-300 group relative overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {getImageUrl(service.image) && (
                  <div className="w-full h-44 mb-6 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={getImageUrl(service.image)}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-400 transition-colors duration-300">
                  {service.name}
                </h3>
                <p className="text-gray-300 text-base mb-4 line-clamp-3 min-h-[60px]">
                  {service.description}
                </p>
                <div className="flex justify-center gap-4 mb-6">
                  <span className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-4 py-2 rounded-full font-semibold text-lg shadow">
                    ₹{service.price}
                  </span>
                  {service.duration && (
                    <span className="bg-gray-800 text-gray-200 px-4 py-2 rounded-full font-medium text-base">
                      {service.duration}
                    </span>
                  )}
                </div>
                <a
                  href="https://choiceindia.com/open-free-demat-account?refercode=WUNW&source=Q0hPSUNFX0NPTk5FQ1RfQU5EUk9JRA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg transition duration-300 transform hover:scale-105 mt-auto"
                >
                  Open Demat Account
                </a>
              </motion.div>
            ))}
          </div>
          {loading && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-400">Loading services...</p>
            </div>
          )}
        </div>
      </section>

      {/* SVG Divider */}
      <div className="w-full overflow-hidden -mb-1">
        <svg viewBox="0 0 1440 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-24">
          <path fill="#181C2A" d="M0,100 C480,0 960,100 1440,0 L1440,0 L0,0 Z" />
        </svg>
      </div>

      {/* Testimonials Section */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-blue-900 via-blue-950 to-indigo-950">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-gradient bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent" data-aos="fade-down">
            What Our Clients Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 flex flex-col items-center text-center border border-white/20 hover:border-green-400 hover:shadow-green-400/20 transition-all duration-300 group relative overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={idx * 100}
              >
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-20 h-20 rounded-full border-4 border-green-400 mb-4 shadow-lg"
                />
                <p className="text-lg text-gray-200 italic mb-4">“{t.quote}”</p>
                <h4 className="text-xl font-bold text-white mb-1">{t.name}</h4>
                <span className="text-green-300 text-sm font-medium">{t.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 md:py-32 text-center bg-gradient-to-tr from-blue-700 to-indigo-800 rounded-3xl mb-20 shadow-2xl mx-4" data-aos="zoom-in">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">
            Ready to Secure Your Financial Future?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Our team of dedicated financial experts is ready to help you navigate the complexities of finance and achieve your dreams. Don\'t wait, connect with us today!
          </p>
          <a
            href="https://choiceindia.com/open-free-demat-account?refercode=WUNW&source=Q0hPSUNFX0NPTk5FQ1RfQU5EUk9JRA=="
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105"
          >
            Open Free Demat Account
          </a>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;