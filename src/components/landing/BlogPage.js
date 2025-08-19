import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS CSS
import {
  CalendarIcon,
  UserIcon,
  TagIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  ChevronRightIcon,
  ClockIcon, // For reading time
  HeartIcon, // For "Like" button or similar interaction (placeholder)
  ShareIcon, // For share button (placeholder)
  BookOpenIcon, // For "Read more" section
} from '@heroicons/react/24/solid';

// --- Mock Data for Blog Posts ---
// Using the updated Unsplash image URLs for reliability.
const blogPosts = [
  {
    id: 1,
    title: 'Understanding Personal Loans: A Comprehensive Guide',
    excerpt: 'Personal loans can be a versatile financial tool for various needs. Learn how they work, their benefits, and what you need to qualify for one, empowering your financial journey...',
    content: 'Diving deep into the world of personal loans, this article covers everything from eligibility criteria and application processes to interest rates and repayment strategies. We also discuss common misconceptions and how to choose a loan that best suits your financial health. Understanding these details is crucial for making informed decisions and avoiding common pitfalls. Our aim is to provide clarity and confidence as you consider personal financing options.',
    imageUrl: 'https://images.unsplash.com/photo-1574884280706-7342ca3d4231?q=80&w=811&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: 'Loans',
    date: 'June 10, 2025',
    author: 'Seven Finance Team',
    readingTime: '7 min read',
    slug: 'understanding-personal-loans-guide',
    featured: true,
  },
  {
    id: 2,
    title: 'The Future of Digital Banking: What to Expect',
    excerpt: 'Digital banking is rapidly evolving, bringing unprecedented convenience and innovation. Explore the latest trends, security features, and how it\'s reshaping the financial landscape...',
    content: 'From AI-driven personalized services to blockchain-powered transactions, the future of digital banking promises to revolutionize how we interact with our finances. This article delves into the technological advancements, regulatory challenges, and user expectations that are shaping this exciting frontier. We also touch upon the enhanced security protocols being implemented to protect user data in an increasingly digital world. Stay ahead of the curve with our insights into the next generation of banking.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661434648069-3063192e1ad5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8VGhlJTIwRnV0dXJlJTIwb2YlMjBEaWdpdGFsJTIwQmFua2luZyUzQSUyMFdoYXQlMjB0byUyMEV4cGVjdHxlbnwwfHwwfHx8MA%3D%3D',
    date: 'May 28, 2025',
    author: 'AI Insights',
    readingTime: '6 min read',
    slug: 'future-of-digital-banking',
  },
  {
    id: 3,
    title: 'Why Health Insurance is a Must-Have in Today\'s World',
    excerpt: 'Protecting your health is paramount, and health insurance offers a crucial safety net. Discover the benefits of health insurance and how to choose the best plan for your family...',
    content: 'This piece highlights the escalating costs of healthcare and how a robust health insurance policy can mitigate financial risks. We cover different types of plans, what to look for in a policy, and tips for comparing providers. Understanding your coverage options is essential for ensuring you and your loved ones receive timely and adequate medical care without burdening your savings. Investing in health insurance is investing in peace of mind.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682310231531-148748e7684f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8V2h5JTIwSGVhbHRoJTIwSW5zdXJhbmNlJTIwaXMlMjBhJTIwTXVzdCUyMEhhdmUlMjBpbiUyMFRvZGF5JTVDJ3MlMjBXb3JsZHxlbnwwfHwwfHx8MA%3D%3D',
    category: 'Insurance',
    date: 'May 20, 2025',
    author: 'Dr. Financial Wellness',
    readingTime: '8 min read',
    slug: 'why-health-insurance-is-must-have',
    featured: true,
  },
  {
    id: 4,
    title: 'Smart Investment Strategies for Beginners',
    excerpt: 'New to investing? This guide covers the basics, from understanding risk to building a diversified portfolio. Start your investment journey now...',
    content: 'Embark on your investment journey with confidence. This article breaks down complex investment concepts into easy-to-understand advice. We explore various investment vehicles, risk assessment, and the power of compounding. Learn how to set realistic financial goals and align your investments with your long-term aspirations. Smart investing starts with sound knowledge and a clear strategy.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1726869658093-75814636ad10?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8U21hcnQlMjBJbnZlc3RtZW50JTIwU3RyYXRlZ2llcyUyMGZvciUyMEJlZ2lubmVyc3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Investments',
    date: 'May 15, 2025',
    author: 'Market Guru',
    readingTime: '5 min read',
    slug: 'smart-investment-strategies-beginners',
  },
  {
    id: 5,
    title: 'How to Choose the Right Business Loan for Your Startup',
    excerpt: 'Securing capital is crucial for startups. Learn about different types of business loans and how to select the one that fits your venture...',
    content: 'Navigating the world of business financing can be daunting for new entrepreneurs. This article offers a detailed comparison of various business loan types, including term loans, lines of credit, and venture debt. We provide guidance on preparing your business plan, understanding lender requirements, and negotiating favorable terms. Your startup deserves the right financial backing to thrive.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661391714880-2c032bb035be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8SG93JTIwdG8lMjBDaG9vc2UlMjB0aGUlMjBSaWdodCUyMEJ1c2luZXNzJTIwTG9hbiUyMGZvciUyMFlvdXIlMjBTdGFydHVwJ3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Business',
    date: 'May 01, 2025',
    author: 'Business Advisor',
    readingTime: '7 min read',
    slug: 'choose-right-business-loan-startup',
  },
  {
    id: 6,
    title: 'Demystifying Auto Insurance: Your Guide to Coverage',
    excerpt: 'Understanding auto insurance can be complex, but it\'s essential for every driver. We break down the different types of coverage and how they protect you on the road...',
    content: 'This guide simplifies auto insurance, explaining terms like liability, comprehensive, collision, and uninsured motorist coverage. We provide practical advice on how to assess your needs, compare quotes, and choose a policy that offers optimal protection without overpaying. Driving safely includes having the right insurance, and we’re here to help you understand every aspect of it.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1682089520075-820cb652d56f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8J0RlbXlzdGlmeWluZyUyMEF1dG8lMjBJbnN1cmFuY2UlM0ElMjBZb3VyJTIwR3VpZGUlMjB0byUyMENvdmVyYWdlJyUyQ3xlbnwwfHwwfHx8MA%3D%3D',
    category: 'Insurance',
    date: 'April 25, 2025',
    author: 'Vehicle Safety Expert',
    readingTime: '5 min read',
    slug: 'demystifying-auto-insurance-coverage',
  },
  {
    id: 7,
    title: 'The Importance of Emergency Funds: Building Your Safety Net',
    excerpt: 'An emergency fund is vital for financial stability, acting as your crucial safety net during unexpected events. Learn how to build one and why it\'s your first step towards financial freedom...',
    content: 'Life is unpredictable, and an emergency fund provides a buffer against financial shocks like job loss, medical emergencies, or unexpected home repairs. This article outlines a step-by-step approach to building a robust emergency fund, including how much to save, where to keep it, and how to stay motivated. Secure your financial future by creating this essential safety net.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1661284946633-0bf80b5d0a9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFRoZSUyMEltcG9ydGFuY2UlMjBvZiUyMEVtZXJnZW5jeSUyMEZ1bmRzJTNBJTIwQnVpbGRpbmclMjBZb3VyJTIwU2FmZXR5JTIwTmV0fGVufDB8fDB8fHww',
    category: 'Financial Planning',
    date: 'April 18, 2025',
    author: 'Seven Finance Team',
    readingTime: '4 min read',
    slug: 'importance-of-emergency-funds',
  },
  {
    id: 8,
    title: 'Gold Loans: A Smart Way to Access Quick Capital',
    excerpt: 'Leverage your gold assets for immediate financial needs. Discover the benefits and efficient process of obtaining a gold loan...',
    content: 'Gold loans offer a fast and secure way to unlock liquidity from your idle gold assets without selling them. This article explains the advantages of gold loans over traditional loans, the simple application process, and tips for choosing a reliable lender. It’s an ideal solution for short-term financial requirements, providing quick access to funds with minimal hassle.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1742202420392-7b0a82defbc5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8R29sZCUyMExvYW5zJTNBJTIwQSUyMFNtYXJ0JTIwV2F5JTIwdG8lMjBBY2Nlc3MlMjBRdWljayUyMENhcGl0YWx8ZW58MHx8MHx8fDA%3D',
    category: 'Loans',
    date: 'April 10, 2025',
    author: 'Asset Management',
    readingTime: '6 min read',
    slug: 'gold-loans-quick-capital',
  },
  {
    id: 9,
    title: 'Navigating Retirement Planning: A Step-by-Step Guide',
    excerpt: 'Retirement planning is crucial for a comfortable future. Learn how to start early, set realistic goals, and choose the right investment vehicles...',
    content: 'This comprehensive guide to retirement planning covers essential steps from understanding your current financial situation to estimating future expenses and exploring various retirement savings options like 401(k)s, IRAs, and pension plans. We also discuss the importance of inflation, healthcare costs in retirement, and seeking professional advice to ensure a secure and fulfilling post-working life. It’s never too early or too late to start planning for your golden years.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1664476834680-a25b98cf6136?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8TmF2aWdhdGluZyUyMFJldGlyZW1lbnQlMjBQbGFubmluZyUzQSUyMEElMjBTdGVwJTIwYnklMjBTdGVwJTIwR3VpZGV8ZW58MHx8MHx8fDA%3D',
    category: 'Financial Planning',
    date: 'March 28, 2025',
    author: 'Retirement Expert',
    readingTime: '8 min read',
    slug: 'navigating-retirement-planning',
  },
  {
    id: 10,
    title: 'Understanding Mutual Funds: A Beginner\'s Approach',
    excerpt: 'Mutual funds offer a diversified investment option for many. This article simplifies what mutual funds are, their types, and how they can fit into your portfolio...',
    content: 'For beginners looking to enter the investment world, mutual funds can be an excellent starting point due to their diversification and professional management. This piece explains the fundamental concepts of mutual funds, including their structure, how they are managed, and the different types available (equity, debt, balanced). We also provide insights into choosing the right mutual fund for your risk tolerance and financial goals, demystifying the jargon to help you make informed investment decisions.',
    imageUrl: 'https://plus.unsplash.com/premium_photo-1679785709925-43eebd9d15f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFVuZGVyc3RhbmRpbmclMjBNdXR1YWwlMjBGdW5kcyUzQSUyMEElMjBCZWdpbm5lciU1QydzJTIwQXBwcm9hY2h8ZW58MHx8MHx8fDA%3D',
    category: 'Investments',
    date: 'March 15, 2025',
    author: 'Investment Analyst',
    readingTime: '6 min read',
    slug: 'understanding-mutual-funds',
  },
];

const BlogPage = () => {
  // State to manage the currently active category filter
  const [activeCategory, setActiveCategory] = useState('All'); // 'All' to show all posts initially

  useEffect(() => {
    AOS.init({ duration: 1000, once: true }); // Initialize AOS
  }, []);

  // Filter for featured posts (e.g., top 1-2 featured posts)
  const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 2);

  // All other posts, excluding featured ones, sorted by date (newest first)
  const allOtherPosts = blogPosts.filter(post => !post.featured)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // Filter posts based on the active category
  const filteredPosts = activeCategory === 'All'
    ? allOtherPosts
    : allOtherPosts.filter(post => post.category === activeCategory);

  // Get unique categories for the sidebar, including 'All'
  const categories = ['All', ...new Set(blogPosts.map(post => post.category))].sort();

  // Get recent posts (last 4 by date, or fewer if not enough posts)
  const recentPosts = [...blogPosts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  return (
    <div className="bg-[rgb(10_15_28)] text-white font-gilroy min-h-screen relative overflow-hidden">
      {/* Background pattern - subtle */}
      <div className="absolute inset-0 z-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M36 34.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-42 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 24c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM24 13.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm31.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM12 3c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 3c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM36 45c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-42 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM48 55.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zM24 55.5c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-10.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm31.5 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1zm-21 0c0-.285.2-.5.5-.5h2c.285 0 .5.215.5.5v1c0 .285-.215.5-.5.5h-2c-.285 0-.5-.215-.5-.5v-1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        backgroundSize: 'auto',
      }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 sm:py-20 lg:py-24 relative z-10">

        {/* Blog Hero Section */}
        <section className="text-center mb-20 md:mb-28 lg:mb-36" data-aos="zoom-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Our <span className="text-blue-500">Insights</span> & Financial Wisdom
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Dive into the world of finance with our latest articles, expert analysis, and actionable advice.
            Empowering your financial journey, one post at a time.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="/featured-posts" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 flex items-center gap-2"
               data-aos="fade-up" data-aos-delay="200">
              <BookOpenIcon className="h-5 w-5" /> Featured Reads
            </a>
            <a href="/all-articles" className="bg-transparent border border-gray-500 hover:border-emerald-500 text-gray-200 hover:text-emerald-500 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 transform hover:scale-105 flex items-center gap-2"
               data-aos="fade-up" data-aos-delay="300">
              <ArrowRightIcon className="h-5 w-5" /> All Articles
            </a>
          </div>
        </section>

        {/* Featured Posts Section */}
        {featuredPosts.length > 0 && (
          <section id="featured-posts" className="py-16 md:py-24 mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-purple-400" data-aos="fade-down">
              HIGHLIGHTED <span className="text-white">READS</span>
            </h2>
            <div className={`grid grid-cols-1 ${featuredPosts.length === 1 ? 'md:grid-cols-1 max-w-3xl mx-auto' : 'lg:grid-cols-2'} gap-10`}>
              {featuredPosts.map((post, index) => (
                <div
                  key={post.id}
                  className="bg-gray-800 bg-opacity-70 rounded-xl shadow-2xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300 transform hover:-translate-y-2 group"
                  data-aos="zoom-in-up"
                  data-aos-delay={index * 150}
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-64 object-cover object-center"
                  />
                  <div className="p-8">
                    <div className="flex items-center text-sm text-gray-400 mb-3">
                      <TagIcon className="h-4 w-4 mr-1 text-blue-400" />
                      <span className="mr-3">{post.category}</span>
                      <CalendarIcon className="h-4 w-4 mr-1 text-green-400" />
                      <span className="mr-3">{post.date}</span>
                      <ClockIcon className="h-4 w-4 mr-1 text-yellow-400" />
                      <span>{post.readingTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                    <div className="flex justify-between items-center">
                      <a
                        href={`/blog/${post.slug}`} // Placeholder for individual blog post page link
                        className="inline-flex items-center text-blue-400 font-semibold hover:text-blue-500 transition-colors group"
                      >
                        Read More
                        <ArrowRightIcon className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </a>
                      <div className="flex gap-4">
                        <button className="text-gray-400 hover:text-red-400 transition-colors">
                          <HeartIcon className="h-6 w-6" />
                        </button>
                        <button className="text-gray-400 hover:text-cyan-400 transition-colors">
                          <ShareIcon className="h-6 w-6" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Main Blog Content Grid with Sidebar */}
        <section id="all-articles" className="py-16 md:py-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-500" data-aos="fade-down">
            ALL LATEST <span className="text-white">ARTICLES</span>
          </h2>
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <aside className="lg:w-1/4 space-y-10 order-2 lg:order-1"> {/* Order changed for left sidebar */}
              {/* Search Widget */}
              <div
                className="bg-gray-800 bg-opacity-70 p-6 rounded-xl shadow-lg border border-gray-700"
                data-aos="fade-right" // Changed to fade-right for left sidebar
                data-aos-delay="100"
              >
                <h3 className="text-xl font-bold text-white mb-4">Search Blog</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search articles..."
                    className="w-full bg-gray-900 border border-gray-700 rounded-md py-2 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                </div>
              </div>

              {/* Categories Widget */}
              <div
                className="bg-gray-800 bg-opacity-70 p-6 rounded-xl shadow-lg border border-gray-700"
                data-aos="fade-right" // Changed to fade-right
                data-aos-delay="200"
              >
                <h3 className="text-xl font-bold text-white mb-4">Categories</h3>
                <ul>
                  {categories.map((category, index) => (
                    <li key={index} className="mb-2 last:mb-0">
                      <button
                        onClick={() => setActiveCategory(category)}
                        className={`flex items-center w-full text-left py-1 px-2 rounded-md transition-colors group
                                    ${activeCategory === category
                                      ? 'text-blue-400 bg-gray-700 font-semibold'
                                      : 'text-gray-300 hover:text-blue-400 hover:bg-gray-700'
                                    }`}
                      >
                        <ChevronRightIcon className={`h-4 w-4 mr-2 ${activeCategory === category ? 'text-blue-400' : 'text-gray-500 group-hover:text-blue-400'} transition-colors`} />
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recent Posts Widget */}
              <div
                className="bg-gray-800 bg-opacity-70 p-6 rounded-xl shadow-lg border border-gray-700"
                data-aos="fade-right" // Changed to fade-right
                data-aos-delay="300"
              >
                <h3 className="text-xl font-bold text-white mb-4">Recent Posts</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="flex items-start">
                      <img
                        src={post.imageUrl}
                        alt={post.title}
                        className="w-16 h-16 object-cover rounded-md flex-shrink-0 mr-4"
                      />
                      <div>
                        <a
                          href={`/blog/${post.slug}`}
                          className="text-white hover:text-blue-400 transition-colors duration-200 text-base font-semibold leading-tight"
                        >
                          {post.title}
                        </a>
                        <p className="text-gray-400 text-xs mt-1 flex items-center">
                          <CalendarIcon className="h-3 w-3 mr-1" />
                          {post.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup Widget */}
              <div
                id="newsletter"
                className="bg-gray-800 bg-opacity-70 p-6 rounded-xl shadow-lg border border-gray-700 text-center"
                data-aos="fade-right" // Changed to fade-right
                data-aos-delay="400"
              >
                <EnvelopeIcon className="h-10 w-10 text-emerald-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">Subscribe to Our Newsletter</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Get the latest financial insights and exclusive offers directly to your inbox.
                </p>
                <form className="flex flex-col gap-3">
                  <input
                    type="email"
                    placeholder="Your Email Address"
                    className="w-full bg-gray-900 border border-gray-700 rounded-md py-2 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-md transition duration-300 transform hover:scale-105"
                  >
                    Subscribe Now
                  </button>
                </form>
              </div>
            </aside>

            {/* Blog Posts Grid */}
            <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-8 order-1 lg:order-2"> {/* Order changed for right content */}
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post, index) => (
                  <div
                    key={post.id}
                    className="bg-gray-800 bg-opacity-70 rounded-xl shadow-lg overflow-hidden border border-gray-700 hover:border-emerald-500 transition-all duration-300 transform hover:scale-[1.02] group"
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-48 object-cover object-center"
                    />
                    <div className="p-6">
                      <div className="flex flex-wrap items-center text-sm text-gray-400 mb-3 gap-y-1">
                        <TagIcon className="h-4 w-4 mr-1 text-emerald-400" />
                        <span className="mr-3">{post.category}</span>
                        <CalendarIcon className="h-4 w-4 mr-1 text-yellow-400" />
                        <span className="mr-3">{post.date}</span>
                        <ClockIcon className="h-4 w-4 mr-1 text-purple-400" />
                        <span>{post.readingTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-200">
                        {post.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex justify-between items-center">
                        <a
                          href={`/blog/${post.slug}`} // Placeholder for individual post link
                          className="inline-flex items-center text-emerald-400 font-semibold hover:text-emerald-500 transition-colors group"
                        >
                          Read Article
                          <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                        </a>
                        <p className="text-gray-500 text-xs flex items-center">
                          <UserIcon className="h-4 w-4 mr-1 text-gray-500" /> {post.author}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-1 md:col-span-2 text-center py-10" data-aos="fade-up">
                  <p className="text-xl text-gray-400">No articles found in this category.</p>
                  <button
                    onClick={() => setActiveCategory('All')}
                    className="mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-full transition duration-300"
                  >
                    View All Articles
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BlogPage;