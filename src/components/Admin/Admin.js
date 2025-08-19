// AdminPage.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApiService, { getImageUrl } from '../../Api';
import BlogModal from '../Blogs/BlogModal';
import ServiceModal from './ServiceModal';
import { 
  FiLogOut, 
  FiEdit2, 
  FiTrash2, 
  FiPlus, 
  FiFileText, 
  FiSettings, 
  FiUsers, 
  FiTrendingUp,
  FiGrid,
  FiDollarSign,
  FiCalendar,
  FiEye
} from 'react-icons/fi';
import AOS from 'aos';
import 'aos/dist/aos.css';

const AdminPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [blogs, setBlogs] = useState([]);
  const [services, setServices] = useState([]);
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [editBlogData, setEditBlogData] = useState(null);
  const [editServiceData, setEditServiceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    const token = localStorage.getItem('auth_token');
    if (!token) navigate('/login');
    else {
      fetchData();
    }
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [blogsData, servicesData] = await Promise.all([
        ApiService.getBlogsWithImages(),
        ApiService.getServices()
      ]);
      setBlogs(blogsData);
      setServices(servicesData);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Blog handlers
  const handleAddBlog = () => {
    setEditBlogData(null);
    setShowBlogModal(true);
  };

  const handleEditBlog = (blog) => {
    setEditBlogData(blog);
    setShowBlogModal(true);
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm('Delete this blog?')) {
      await ApiService.deleteBlog(id);
      fetchData();
    }
  };

  const handleBlogSubmit = async (data) => {
    try {
      if (editBlogData) {
        await ApiService.updateBlog(editBlogData.id, data);
      } else {
        await ApiService.createBlog(data);
      }
      setShowBlogModal(false);
      fetchData();
    } catch (err) {
      alert('Blog submission failed.');
    }
  };

  // Service handlers
  const handleAddService = () => {
    setEditServiceData(null);
    setShowServiceModal(true);
  };

  const handleEditService = (service) => {
    setEditServiceData(service);
    setShowServiceModal(true);
  };

  const handleDeleteService = async (id) => {
    if (window.confirm('Delete this service?')) {
      await ApiService.deleteService(id);
      fetchData();
    }
  };

  const handleServiceSubmit = async (data) => {
    try {
      if (editServiceData) {
        await ApiService.updateService(editServiceData.id, data);
      } else {
        await ApiService.createService(data);
      }
      setShowServiceModal(false);
      fetchData();
    } catch (err) {
      alert('Service submission failed.');
    }
  };

  const stats = [
    {
      title: 'Total Blogs',
      value: blogs.length,
      icon: FiFileText,
      color: 'bg-blue-500',
      change: '+12%'
    },
    {
      title: 'Total Services',
      value: services.length,
      icon: FiSettings,
      color: 'bg-green-500',
      change: '+8%'
    },
    {
      title: 'Total Revenue',
      value: `₹${services.reduce((sum, service) => sum + (service.price || 0), 0).toLocaleString()}`,
      icon: FiDollarSign,
      color: 'bg-purple-500',
      change: '+15%'
    },
    {
      title: 'Active Users',
      value: '1,234',
      icon: FiUsers,
      color: 'bg-orange-500',
      change: '+5%'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900/50 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <FiGrid className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <p className="text-gray-400 text-sm">Manage your content and services</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors"
            >
              <FiLogOut /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-gray-900/30 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: FiTrendingUp },
              { id: 'blogs', label: 'Blogs', icon: FiFileText },
              { id: 'services', label: 'Services', icon: FiSettings }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 py-4 px-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-sm">{stat.title}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex items-center mt-4 text-green-400 text-sm">
                    <FiTrendingUp className="w-4 h-4 mr-1" />
                    {stat.change}
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <FiFileText className="mr-2" /> Recent Blogs
                </h3>
                <div className="space-y-3">
                  {blogs.slice(0, 5).map((blog) => (
                    <div key={blog.id} className="flex items-center space-x-3 p-3 bg-gray-700/50 rounded-lg">
                      <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <FiFileText className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{blog.title}</p>
                        <p className="text-gray-400 text-xs">{blog.content?.slice(0, 50)}...</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <FiSettings className="mr-2" /> Recent Services
                </h3>
                <div className="space-y-3">
                  {services.slice(0, 5).map((service) => (
                    <div key={service.id} className="flex items-center space-x-3 p-3 bg-gray-700/50 rounded-lg">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <FiSettings className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{service.name}</p>
                        <p className="text-gray-400 text-xs">₹{service.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'blogs' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Blog Management</h2>
              <button
                onClick={handleAddBlog}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors"
              >
                <FiPlus /> Add Blog
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  data-aos="fade-up"
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all"
                >
                  <img
                    src={blog.feature_image || '/fallback.jpg'}
                    alt={blog.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/fallback.jpg';
                    }}
                  />
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">{blog.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-3 mb-4">{blog.content}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditBlog(blog)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteBlog(blog.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <FiCalendar className="w-4 h-4 mr-1" />
                      {new Date(blog.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Service Management</h2>
              <button
                onClick={handleAddService}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
              >
                <FiPlus /> Add Service
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.id}
                  data-aos="fade-up"
                  className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all"
                >
                  {/* Service Image */}
                  {getImageUrl(service.image) && (
                    <img
                      src={getImageUrl(service.image)}
                      alt={service.name}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                      onError={e => { e.target.style.display = 'none'; }}
                    />
                  )}
                  <h3 className="text-lg font-semibold mb-2">{service.name}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">{service.description}</p>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-green-400 font-semibold">₹{service.price}</span>
                    {service.duration && (
                      <span className="text-gray-400 text-sm">{service.duration}</span>
                    )}
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditService(service)}
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <FiEdit2 size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteService(service.id)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <FiCalendar className="w-4 h-4 mr-1" />
                      {new Date(service.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {showBlogModal && (
        <BlogModal
          onClose={() => setShowBlogModal(false)}
          onSubmit={handleBlogSubmit}
          initialData={editBlogData}
        />
      )}

      {showServiceModal && (
        <ServiceModal
          onClose={() => setShowServiceModal(false)}
          onSubmit={handleServiceSubmit}
          initialData={editServiceData}
        />
      )}
    </div>
  );
};

export default AdminPage;
