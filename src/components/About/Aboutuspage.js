import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  SparklesIcon,
  GlobeAmericasIcon,
  UsersIcon,
  ChartBarIcon,
  LightBulbIcon,
  ScaleIcon,
  TrophyIcon,
  RocketLaunchIcon,
  ClockIcon,
  ChatBubbleLeftRightIcon,
  EyeIcon,
  StarIcon,
  BuildingOfficeIcon,
  TagIcon,
  PuzzlePieceIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/solid';

const AboutUsPage = () => {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1200, // Animation duration
      once: true,      // Whether animation should happen only once - default
      mirror: false,   // Whether elements should animate out while scrolling past them
    });

    // Scroll to top when the component mounts
    window.scrollTo(0, 0);
  }, []);

  const coreValues = [
    {
      title: 'Integrity & Trust',
      description: 'Building enduring relationships through unwavering honesty and transparent practices in every interaction.',
      icon: <ScaleIcon className="h-8 w-8 text-blue-400" />,
      color: 'bg-blue-800',
    },
    {
      title: 'Client-Centric Approach',
      description: 'Placing our clients at the core of all decisions, tailoring bespoke solutions to meet their unique financial aspirations.',
      icon: <ChatBubbleLeftRightIcon className="h-8 w-8 text-green-400" />,
      color: 'bg-green-800',
    },
    {
      title: 'Innovation & Adaptability',
      description: 'Continuously evolving with cutting-edge technology and agile strategies to navigate dynamic financial landscapes.',
      icon: <LightBulbIcon className="h-8 w-8 text-yellow-400" />,
      color: 'bg-yellow-800',
    },
    {
      title: 'Excellence & Professionalism',
      description: 'Committing to the highest standards of service delivery, expertise, and ethical conduct across all operations.',
      icon: <TrophyIcon className="h-8 w-8 text-purple-400" />,
      color: 'bg-purple-800',
    },
    {
      title: 'Community & Responsibility',
      description: 'Dedicated to fostering sustainable growth and contributing positively to the well-being of the communities we serve.',
      icon: <GlobeAmericasIcon className="h-8 w-8 text-red-400" />,
      color: 'bg-red-800',
    },
    {
      title: 'Collaborative Growth',
      icon: <UsersIcon className="h-8 w-8 text-teal-400" />,
      color: 'bg-teal-800',
      description: 'Empowering our team and partners through shared knowledge and a supportive environment for mutual success.',
    },
  ];

  const teamMembers = [
    {
      name: "Alice Johnson",
      title: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "With over 20 years in financial leadership, Alice drives Seven Finance's strategic vision, focusing on sustainable growth and client satisfaction.",
    },
    {
      name: "Bob Williams",
      title: "Chief Financial Officer",
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Bob oversees all financial operations, ensuring fiscal responsibility and robust financial health for both the company and our clients.",
    },
    {
      name: "Carol Davis",
      title: "Head of Client Relations",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "Carol is dedicated to fostering strong client relationships, ensuring every customer receives personalized support and guidance.",
    },
    {
      name: "David Lee",
      title: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1507003211169-e69adba4c283?q=80&w=1974&auto=format&fit=format&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      bio: "David spearheads our technological advancements, ensuring secure, innovative, and user-friendly digital financial solutions.",
    },
  ];

  const timelineEvents = [
    {
      title: "The Inception",
      description: "Seven Finance was founded with a clear vision to simplify financial access and offer personalized guidance to underserved communities. Started with a focus on micro-loans.",
      icon: <ClockIcon className="mx-auto text-white h-6 w-6" />,
      color: "bg-blue-600",
    },
    {
      title: "Expanding Horizons",
      description: "Expanded our portfolio to include small business loans and personal finance advisory services, reaching a wider client base and setting up regional offices.",
      icon: <ChartBarIcon className="mx-auto text-white h-6 w-6" />,
      color: "bg-green-600",
    },
    {
      title: "Digital Transformation",
      description: "Launched our first digital platform and mobile app, revolutionizing customer access to services and streamlining processes through technology.",
      icon: <LightBulbIcon className="mx-auto text-white h-6 w-6" />,
      color: "bg-yellow-600",
    },
    {
      title: "Strategic Partnerships & ESG",
      description: "Formed key partnerships with fintech innovators and integrated ESG (Environmental, Social, Governance) principles into our core operations.",
      icon: <SparklesIcon className="mx-auto text-white h-6 w-6" />,
      color: "bg-purple-600",
    },
    {
      year: "Today & Beyond",
      title: "Future Forward",
      description: "Continuously expanding our global reach and technological capabilities, focusing on AI-driven insights and hyper-personalized financial planning for the next generation.",
      icon: <RocketLaunchIcon className="mx-auto text-white h-6 w-6" />,
      color: "bg-red-600",
    },
  ];

  return (
    <div className="bg-[rgb(10_15_28)] text-white font-gilroy relative overflow-hidden min-h-screen">
      {/* Background patterns for visual interest */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1564177611049-76e2933c6017?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFib3V0JTIwdXN8ZW58MHx8MHx8fDA%3D")`,
        backgroundSize: 'auto',
      }}></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-blue-950/20 to-transparent z-0"></div>

      <main className="relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-24 md:py-32 text-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-15" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100%' height='100%' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='pattern-hex' x='0' y='0' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M10 0L20 5V15L10 20L0 15V5L10 0Z' fill='%23ffffff' opacity='0.1'%3E%3C/path%3E%3C/pattern%3E%3C/defs%3E%3Crect x='0' y='0' width='100%' height='100%' fill='url(%23pattern-hex)'%3E%3C/rect%3E%3C/svg%3E")`,
            backgroundSize: 'cover',
          }}></div>
          <div className="max-w-7xl mx-auto px-0 sm:px-0 relative z-10">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg" data-aos="fade-down">
              Empowering Your Financial Future
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-blue-100 max-w-4xl mx-auto mb-10 drop-shadow" data-aos="fade-up" data-aos-delay="200">
              At Seven Finance, we are more than just a financial institution; we are your dedicated partners in prosperity. Discover our journey, values, and the people committed to your success.
            </p>
            <a
  href="/services" // The standard HTML href attribute for navigation
  className="bg-white text-blue-800 font-bold py-3 px-8 rounded-full shadow-xl hover:bg-blue-100 transition duration-300 transform hover:scale-105 inline-block" // Ensure inline-block for proper styling
  data-aos="zoom-in"
  data-aos-delay="400"
>
  Explore Our Services
</a>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-20 md:py-32 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div data-aos="fade-right" data-aos-delay="100" className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <RocketLaunchIcon className="h-16 w-16 text-emerald-500 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                To empower individuals and businesses with accessible, reliable, and innovative financial solutions that foster growth, security, and long-term prosperity. We are committed to simplifying complex financial decisions and being a trusted guide on your financial journey.
              </p>
            </div>
            <div data-aos="fade-left" data-aos-delay="200" className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <EyeIcon className="h-16 w-16 text-purple-500 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                To be the most trusted and influential financial partner, recognized for our commitment to customer success, technological leadership, and positive societal impact, shaping a brighter financial future for all.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story / Journey Timeline */}
        <section className="py-20 md:py-32 bg-gray-900 bg-opacity-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-blue-500" data-aos="fade-down">
              OUR JOURNEY: A TIMELINE OF GROWTH
            </h2>
            <div className="relative wrap overflow-hidden p-0 sm:p-10 h-full"> {/* Adjusted padding for smaller screens */}
              {/* This is the vertical line in the middle of the timeline for large screens */}
              <div className="hidden lg:block border-2 border-opacity-20 border-gray-700 h-full absolute" style={{ left: '50%' }}></div>

              {/* Vertical line for small screens (always on the left) */}
              <div className="lg:hidden absolute border-2 border-opacity-20 border-gray-700 h-full border-l" style={{ left: '20px' }}></div>

              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  // Mobile: flex-col (stacks). Desktop: flex-row or flex-row-reverse for alternating.
                  className={`mb-8 flex flex-col lg:flex-row items-center w-full relative
                              ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'} `} // Control row direction for desktop
                >
                  {/* Event Content Block */}
                  <div
                    className={`
                      w-full lg:w-5/12 p-6 rounded-lg shadow-xl bg-gray-800
                      // Mobile specific styles: always on the right of the line
                      ml-12 relative z-10 text-left
                      // Desktop specific styles: conditional ordering and text alignment
                      lg:ml-0 lg:mr-0
                      ${index % 2 === 0 ? 'lg:order-1 lg:text-right' : 'lg:order-3 lg:text-left'}
                    `}
                    data-aos={index % 2 === 0 ? "fade-right" : "fade-left"} // Desktop animation
                    data-aos-delay={100 + index * 100}
                  >
                    <h3 className={`mb-3 font-bold text-xl ${
                      index % 2 === 0 ? 'text-blue-400' : 'text-green-400' // Dynamic color for title
                      }`}>
                      {event.title}
                    </h3>
                    <p className="text-sm leading-snug tracking-wide text-gray-300 text-opacity-100">
                      {event.description}
                    </p>
                  </div>

                  {/* Icon for timeline point - responsive positioning */}
                  <div className={`
                    z-20 flex items-center ${event.color} shadow-xl w-10 h-10 rounded-full flex-shrink-0
                    // Mobile specific positioning: absolute to align with left line
                    absolute left-5 top-1/2 -translate-y-1/2
                    // Desktop specific positioning: relative, centered, order 2
                    lg:relative lg:left-auto lg:top-auto lg:translate-y-0 lg:mx-auto lg:order-2
                  `}>
                    {event.icon}
                  </div>

                  {/* Empty div to push content to the opposite side on desktop */}
                  {/* On mobile, this will be flex-col, so this div doesn't affect layout much */}
                  <div className={`
                      w-full lg:w-5/12
                      ${index % 2 === 0 ? 'lg:order-3' : 'lg:order-1'}
                      hidden lg:block // Only visible on large screens
                  `}>
                    {/* This div is intentionally empty to create spacing for the desktop layout */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* Core Values Section */}
        <section className="py-20 md:py-32">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-emerald-500" data-aos="fade-down">
              OUR GUIDING <span className="text-white">CORE VALUES</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-xl p-6 md:p-8 shadow-2xl border border-gray-700 hover:border-blue-600 transition-all duration-300 transform hover:-translate-y-2 group flex flex-col items-center text-center"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className={`w-16 h-16 md:w-18 md:h-18 rounded-full flex items-center justify-center ${value.color} mb-4 md:mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    {value.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3 text-white">{value.title}</h3>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team Section */}
        <section className="py-20 md:py-32 bg-gray-900 bg-opacity-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-white" data-aos="fade-down">
              MEET OUR <span className="text-orange-500">LEADERSHIP</span> TEAM
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-gray-800 rounded-xl shadow-xl p-6 text-center border border-gray-700 transform hover:scale-105 transition-all duration-300"
                  data-aos="fade-up"
                  data-aos-delay={index * 150}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-full mx-auto object-cover object-center mb-4 sm:mb-6 border-4 border-blue-600 shadow-md"
                  />
                  <h3 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">{member.name}</h3>
                  <p className="text-blue-300 text-xs sm:text-sm font-medium mb-3 md:mb-4">{member.title}</p>
                  <p className="text-gray-400 text-sm leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12 md:mt-16" data-aos="zoom-in" data-aos-delay="600">
              <button className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105">
                View All Team Members
              </button>
            </div>
          </div>
        </section>

        {/* Our Approach / Methodology */}
        <section className="py-20 md:py-32 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-white" data-aos="fade-down">
            OUR <span className="text-emerald-500">STRATEGIC APPROACH</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-green-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="100">
              <TagIcon className="h-14 w-14 md:h-16 md:w-16 text-emerald-400 mb-4 md:mb-6" />
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Personalized Solutions</h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                We understand that every client's financial journey is unique. Our approach involves deep listening and tailored strategies to fit your specific needs and goals.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-green-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
              <PuzzlePieceIcon className="h-14 w-14 md:h-16 md:w-16 text-emerald-400 mb-4 md:mb-6" />
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Integrated Expertise</h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                Our team comprises diverse financial specialists who collaborate to offer a holistic perspective, ensuring comprehensive and well-rounded advice.
              </p>
            </div>
            <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-green-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="300">
              <AcademicCapIcon className="h-14 w-14 md:h-16 md:w-16 text-emerald-400 mb-4 md:mb-6" />
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-2 md:mb-3">Continuous Education</h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                The financial world is ever-changing. We are committed to continuous learning and staying abreast of market trends to provide informed and timely advice.
              </p>
            </div>
          </div>
        </section>

        {/* Awards & Recognitions */}
        <section className="py-20 md:py-32 bg-gray-900 bg-opacity-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-blue-500" data-aos="fade-down">
              AWARDS & <span className="text-white">RECOGNITIONS</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-blue-600 transition-all duration-300 transform hover:rotate-1" data-aos="zoom-in" data-aos-delay="100">
                <StarIcon className="h-14 w-14 md:h-16 md:w-16 text-yellow-500 mb-4 md:mb-6" />
                <h3 className="text-xl font-bold text-white mb-1 md:mb-2">"Innovator of the Year"</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Fintech Excellence Awards 2023</p>
                <p className="text-gray-300 mt-2 md:mt-3 text-sm md:text-base">Recognized for our pioneering digital financial solutions and customer-first technology.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-blue-600 transition-all duration-300 transform hover:rotate-1" data-aos="zoom-in" data-aos-delay="200">
                <TrophyIcon className="h-14 w-14 md:h-16 md:w-16 text-yellow-500 mb-4 md:mb-6" />
                <h3 className="text-xl font-bold text-white mb-1 md:mb-2">"Best Customer Service"</h3>
                <p className="text-gray-400 text-xs sm:text-sm">National Financial Review 2022</p>
                <p className="text-gray-300 mt-2 md:mt-3 text-sm md:text-base">Awarded for our exceptional client support and high satisfaction ratings.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-xl shadow-xl border border-gray-700 hover:border-blue-600 transition-all duration-300 transform hover:rotate-1" data-aos="zoom-in" data-aos-delay="300">
                <BuildingOfficeIcon className="h-14 w-14 md:h-16 md:w-16 text-yellow-500 mb-4 md:mb-6" />
                <h3 className="text-xl font-bold text-white mb-1 md:mb-2">"Top Financial Advisor Firm"</h3>
                <p className="text-gray-400 text-xs sm:text-sm">Global Finance Magazine 2021</p>
                <p className="text-gray-300 mt-2 md:mt-3 text-sm md:text-base">Acknowledged for our comprehensive advisory services and market performance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials / Client Success Stories */}
        <section className="py-20 md:py-32 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-16 text-white" data-aos="fade-down">
            WHAT OUR <span className="text-teal-500">CLIENTS SAY</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-xl shadow-xl p-6 md:p-8 border border-gray-700 hover:border-teal-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="100">
              <ChatBubbleLeftRightIcon className="h-10 w-10 md:h-12 md:w-12 text-teal-400 mb-3 md:mb-4" />
              <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6 italic">
                "Seven Finance transformed my understanding of investments. Their clear guidance and personalized strategies helped me secure my family's future faster than I ever thought possible."
              </p>
              <div className="flex items-center">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Client Testimonial"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 md:mr-4 border-2 border-teal-500"
                />
                <div>
                  <p className="font-bold text-white text-base">Ramesh Kumar</p>
                  <p className="text-sm text-gray-400">Small Business Owner</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-xl p-6 md:p-8 border border-gray-700 hover:border-teal-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="200">
              <ChatBubbleLeftRightIcon className="h-10 w-10 md:h-12 md:w-12 text-teal-400 mb-3 md:mb-4" />
              <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6 italic">
                "The team at Seven Finance made buying my first home a smooth and stress-free process. Their expert advice on mortgages was invaluable. Highly recommend!"
              </p>
              <div className="flex items-center">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Client Testimonial"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 md:mr-4 border-2 border-teal-500"
                />
                <div>
                  <p className="font-bold text-white text-base">Priya Sharma</p>
                  <p className="text-sm text-gray-400">First-Time Homebuyer</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-xl shadow-xl p-6 md:p-8 border border-gray-700 hover:border-teal-600 transition-all duration-300 transform hover:-translate-y-1" data-aos="fade-up" data-aos-delay="300">
              <ChatBubbleLeftRightIcon className="h-10 w-10 md:h-12 md:w-12 text-teal-400 mb-3 md:mb-4" />
              <p className="text-base md:text-lg text-gray-300 mb-4 md:mb-6 italic">
                "Their approach to financial planning is truly holistic. Seven Finance helped me align my financial goals with my personal values, leading to greater peace of mind."
              </p>
              <div className="flex items-center">
                <img
                  src="https://randomuser.me/api/portraits/men/78.jpg"
                  alt="Client Testimonial"
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 md:mr-4 border-2 border-teal-500"
                />
                <div>
                  <p className="font-bold text-white text-base">Sanjay Gupta</p>
                  <p className="text-sm text-gray-400">IT Professional</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutUsPage;