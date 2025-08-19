import React, { useEffect, useState, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  CalendarIcon,
  TagIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  EnvelopeIcon,
  ChevronRightIcon,
  ClockIcon,
  HeartIcon,
  ShareIcon,
  SparklesIcon,
} from '@heroicons/react/24/solid';
import { Link } from 'react-router-dom';
import ApiService from '../../Api';
import { getImageUrl } from '../../Api';

const BlogHomePage = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ Define slugify once, outside useEffect
  const slugify = (str) =>
    str
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // remove special characters
      .trim()
      .replace(/\s+/g, '-');

  useEffect(() => {
  AOS.init({ duration: 1000, once: true, offset: 50 });

  ApiService.getBlogsWithImages().then((data) => {
    const formattedPosts = data.map((post) => ({
      id: post.id,
      title: post.title,
      excerpt: post.content.length > 200 ? post.content.slice(0, 200) + '...' : post.content,
      content: post.content,
      imageUrl: post.feature_image || '',
      images: post.images || [],
      category: post.tags && post.tags[0] ? post.tags[0] : 'General',
      date: 'June 19, 2025',
      author: 'Seven Finance Team',
      readingTime: '5 min read',
      featured: false,
    }));

    setBlogPosts(formattedPosts);
    setLoading(false);
  });
}, []);


  const featuredPosts = useMemo(() => blogPosts.filter(post => post.featured).slice(0, 2), [blogPosts]);
  const allOtherPosts = useMemo(() => blogPosts.filter(post => !post.featured), [blogPosts]);

  const filteredPosts = useMemo(() => {
    return allOtherPosts.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allOtherPosts, activeCategory, searchTerm]);

  const categories = useMemo(() => ['All', ...new Set(blogPosts.map(post => post.category))].sort(), [blogPosts]);
  const recentPosts = useMemo(() => [...blogPosts].slice(0, 4), [blogPosts]);

  return (
    <div className="bg-[rgb(10_15_28)] text-white font-gilroy min-h-screen p-6">
      <h1 className="text-5xl font-extrabold mb-10 text-center text-gradient-to-r from-indigo-400 to-purple-500">
        <SparklesIcon className="inline h-8 w-8 mr-2 text-purple-400" /> Seven Finance Blog
      </h1>

      {loading ? (
        <p className="text-center text-gray-400">Loading blogs...</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10">
          <aside className="lg:w-1/4 space-y-8">
            <div className="bg-gray-800 p-4 rounded-xl shadow border border-gray-700">
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <MagnifyingGlassIcon className="h-5 w-5 mr-2" /> Search
              </h2>
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-2 rounded bg-gray-900 border border-gray-600 text-white"
              />
            </div>

            <div className="bg-gray-800 p-4 rounded-xl shadow border border-gray-700">
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <TagIcon className="h-5 w-5 mr-2 text-green-400" /> Categories
              </h2>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  className={`flex items-center w-full px-3 py-2 rounded mb-2 transition-colors ${
                    activeCategory === cat ? 'bg-indigo-600' : 'hover:bg-gray-700'
                  }`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <ChevronRightIcon className="h-4 w-4 mr-2" /> {cat}
                </button>
              ))}
            </div>

            <div className="bg-gray-800 p-4 rounded-xl shadow border border-gray-700">
              <h2 className="text-lg font-semibold mb-3 flex items-center">
                <ClockIcon className="h-5 w-5 mr-2 text-yellow-400" /> Recent Posts
              </h2>
              {recentPosts.map(post => (
                <div key={post.id} className="mb-3">
                  <Link
                    to={`/blog/${slugify(post.title)}`}
                    className="text-indigo-400 hover:underline flex items-start"
                  >
                    <ChevronRightIcon className="h-4 w-4 mt-1 mr-1" /> {post.title}
                  </Link>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-5 rounded-xl text-center shadow-lg">
              <EnvelopeIcon className="h-8 w-8 mx-auto mb-2 text-white" />
              <h3 className="text-lg font-bold mb-2">Stay Updated</h3>
              <p className="text-sm text-gray-200 mb-4">Subscribe to our newsletter for the latest updates.</p>
              <input type="email" placeholder="Enter email" className="w-full p-2 mb-3 rounded bg-white text-black" />
              <button className="bg-white text-indigo-700 font-bold py-2 px-4 rounded hover:bg-indigo-100 transition">
                Subscribe
              </button>
            </div>
          </aside>

          <main className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => (
                <div
                  key={post.id}
                  className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1"
                >
                  {getImageUrl(post.imageUrl) ? (
                    <img 
                      src={getImageUrl(post.imageUrl)} 
                      alt={post.title} 
                      className="w-full h-48 object-cover"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  ) : (
                    <div className="w-full h-48 bg-gray-700 flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-1 text-indigo-400 hover:underline">
                      <Link to={`/blog/${slugify(post.title)}`}>{post.title}</Link>
                    </h3>
                    <p className="text-xs text-gray-400 flex items-center mb-2">
                      <CalendarIcon className="h-4 w-4 mr-1" /> {post.date}{' '}
                      <ClockIcon className="h-4 w-4 ml-2 mr-1" /> {post.readingTime}
                    </p>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex justify-between items-center">
                      <Link
                        to={`/blog/${slugify(post.title)}`}
                        className="text-sm text-indigo-400 font-medium inline-flex items-center hover:underline"
                      >
                        Read More <ArrowRightIcon className="h-4 w-4 ml-1" />
                      </Link>
                      <div className="flex gap-3 text-gray-400">
                        <HeartIcon className="h-5 w-5 hover:text-pink-500 cursor-pointer" />
                        <ShareIcon className="h-5 w-5 hover:text-blue-400 cursor-pointer" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 col-span-full text-center">No matching blogs found.</p>
            )}
          </main>
        </div>
      )}
    </div>
  );
};

export default BlogHomePage;
