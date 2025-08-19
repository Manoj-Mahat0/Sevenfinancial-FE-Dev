import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ApiService, { getImageUrl } from '../../Api';
import { CalendarIcon, EnvelopeIcon } from '@heroicons/react/24/solid';
import fallbackImage from '../../assets/fallback.jpg';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const BlogDetailPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);

  const slugify = (str) =>
    str.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-');

  useEffect(() => {
  ApiService.getBlogsWithImages().then((data) => {
    const updatedData = data.map((item) => ({
      ...item,
      feature_image: item.feature_image || '',
      images: item.images || [],
    }));

    const matched = updatedData.find((item) => slugify(item.title) === slug);
    if (matched) {
      setPost({
        ...matched,
        imageUrl: matched.feature_image || '',
        images: matched.images || [],
      });
    }

    const formatted = updatedData.map((item) => ({
      id: item.id,
      title: item.title,
      slug: slugify(item.title),
      imageUrl: item.feature_image || '',
    }));

    setRecentPosts(formatted.slice(0, 4));
  });
}, [slug]);


  if (!post) {
    return <p className="text-center text-gray-400 mt-20">Loading article...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-10 font-gilroy">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Blog Content */}
        <div className="lg:col-span-2">
          {getImageUrl(post.imageUrl) && (
            <img
              src={getImageUrl(post.imageUrl)}
              alt={post.title}
              className="w-full rounded-lg mb-6 shadow-xl"
              onError={e => { e.target.style.display = 'none'; }}
            />
          )}
          <h1 className="text-4xl font-extrabold mb-4 leading-snug text-indigo-400">{post.title}</h1>
          <p className="text-sm text-gray-400 mb-6 flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2" /> June 19, 2025
          </p>

          <div className="prose prose-invert max-w-none text-gray-200 leading-relaxed text-lg">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => <p className="mb-4">{children}</p>,
                h1: ({ children }) => <h1 className="text-3xl font-bold mt-6 mb-3 text-indigo-400">{children}</h1>,
                h2: ({ children }) => <h2 className="text-2xl font-semibold mt-5 mb-3 text-indigo-300">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-medium mt-4 mb-2 text-indigo-200">{children}</h3>,
                ul: ({ children }) => <ul className="list-disc ml-5 mb-4">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal ml-5 mb-4">{children}</ol>,
                li: ({ children }) => <li className="mb-1">{children}</li>,
                strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                table: ({ children }) => <table className="table-auto border border-gray-600 w-full text-sm mb-6">{children}</table>,
                thead: ({ children }) => <thead className="bg-gray-700 text-white">{children}</thead>,
                tbody: ({ children }) => <tbody>{children}</tbody>,
                tr: ({ children }) => <tr className="border border-gray-600">{children}</tr>,
                th: ({ children }) => <th className="border border-gray-600 px-3 py-2 text-left font-bold">{children}</th>,
                td: ({ children }) => <td className="border border-gray-600 px-3 py-2">{children}</td>,
              }}
            >
              {post.content?.replace(/\\n/g, '\n')}
            </ReactMarkdown>
          </div>

          {/* Optional Gallery Section */}
          {post.images && post.images.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl font-semibold text-indigo-400 mb-4">Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {post.images.map((imgUrl, index) => (
                  <img
                    key={index}
                    src={imgUrl}
                    alt={`Gallery ${index + 1}`}
                    className="rounded-lg shadow border border-gray-600 hover:scale-105 transition-all duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar with Recent Posts & Subscription */}
        <aside className="space-y-10">
          <div className="bg-gray-800 p-6 rounded-xl shadow border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-4">Recent Posts</h3>
            <ul className="space-y-4">
              {recentPosts.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded border border-gray-600"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = fallbackImage;
                    }}
                  />
                  <div>
                    <Link
                      to={`/blog/${item.slug}`}
                      className="text-white font-semibold hover:text-indigo-400 block"
                    >
                      {item.title}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscription Box */}
          <div className="bg-gradient-to-br from-violet-600 to-indigo-800 p-6 rounded-xl shadow-lg text-center">
            <EnvelopeIcon className="h-10 w-10 text-white mx-auto mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Stay Updated</h3>
            <p className="text-gray-100 mb-4 text-sm">
              Subscribe to get the latest insights delivered to your inbox.
            </p>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white text-black rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
              <button
                type="submit"
                className="bg-white text-indigo-700 font-semibold py-2 rounded hover:bg-indigo-50 transition-all"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default BlogDetailPage;
