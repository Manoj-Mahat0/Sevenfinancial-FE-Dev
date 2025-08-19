import axios from 'axios';
import BASE_URL from './config';

// 🔐 Get auth token
const getToken = () => localStorage.getItem('auth_token');

// 🧱 Create reusable Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    Accept: 'application/json'
  }
});

// 🛑 Centralized error handler
const handleError = (err, context) => {
  const message = err?.response?.data?.message || err?.message || 'Unknown error';
  console.error(`❌ [${context}]`, message);
  return null;
};

// Utility function to replace localhost URLs with production URLs
const replaceLocalhostUrl = (url) => {
  if (!url) return url;
  
  // Debug logging
  console.log('Original URL:', url);
  
  // Handle various localhost patterns
  if (url.includes('localhost')) {
    const replaced = url
      .replace(/http:\/\/localhost:\d+/, 'https://backend.sevenfinancials.in')
      .replace(/https:\/\/localhost:\d+/, 'https://backend.sevenfinancials.in');
    console.log('Replaced localhost URL:', replaced);
    return replaced;
  }
  
  // If it's a relative path (like uploads/...), construct the full URL
  if (url.startsWith('uploads/') || url.startsWith('/uploads/')) {
    const fullUrl = `https://backend.sevenfinancials.in/${url.replace(/^\/+/, '')}`;
    console.log('Constructed full URL:', fullUrl);
    return fullUrl;
  }
  
  // If it's already a full URL but not localhost, ensure HTTPS
  if (url.startsWith('http://') || url.startsWith('https://')) {
    // Force HTTPS to prevent mixed content issues
    const httpsUrl = url.replace('http://', 'https://');
    console.log('Ensured HTTPS URL:', httpsUrl);
    return httpsUrl;
  }
  
  // For any other relative paths, assume they should be served from backend
  if (!url.startsWith('http')) {
    const fullUrl = `https://backend.sevenfinancials.in/${url.replace(/^\/+/, '')}`;
    console.log('Constructed full URL for relative path:', fullUrl);
    return fullUrl;
  }
  
  return url;
};

// Utility to get the correct image URL
export const getImageUrl = (imgPath) => {
  if (!imgPath) return '';
  const cleanPath = imgPath.trim();
  if (/^https?:\/\//.test(cleanPath) && !cleanPath.includes('localhost')) return cleanPath;
  if (cleanPath.includes('localhost')) {
    return cleanPath.replace(/https?:\/\/localhost:\d+/, 'https://backend.sevenfinancials.in');
  }
  return `https://backend.sevenfinancials.in/${cleanPath.replace(/^\/+/, '')}`;
};

const ApiService = {
  // 📄 Get all blogs
  getBlogsWithImages: async () => {
    try {
      const res = await api.get('/blogs/with-images');
      const data = res.data.map(blog => ({
        ...blog,
        feature_image: getImageUrl(blog.feature_image),
        images: blog.images?.map(getImageUrl) || []
      }));
      return data;
    } catch (err) {
      return handleError(err, 'getBlogsWithImages') || [];
    }
  },

  // 📄 Get single blog by ID
  getBlogById: async (id) => {
    try {
      const res = await api.get(`/blogs/${id}`);
      return res.data;
    } catch (err) {
      return handleError(err, 'getBlogById');
    }
  },

  // ➕ Create new blog (multipart)
  createBlog: async (formData) => {
  try {
    const res = await api.post('/blogs', formData, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
        'Content-Type': 'multipart/form-data', // correct
      },
    });
    return res.data;
  } catch (err) {
    return handleError(err, 'createBlog');
  }
},


  // ✏️ Update blog by ID (JSON or multipart)
  updateBlog: async (id, data) => {
    try {
      let headers = {
        Authorization: `Bearer ${getToken()}`
      };
      // Log the request payload
      if (data instanceof FormData) {
        console.log('[updateBlog] Sending FormData:');
        for (let [key, value] of data.entries()) {
          console.log('  ', key, value);
        }
        headers['Content-Type'] = 'multipart/form-data';
      } else {
        console.log('[updateBlog] Sending JSON:', data);
        headers['Content-Type'] = 'application/json';
      }
      const res = await api.put(`/blogs/${id}`, data, { headers });
      console.log('[updateBlog] Response:', res.data);
      return res.data;
    } catch (err) {
      return handleError(err, 'updateBlog');
    }
  },

  // ❌ Delete blog by ID
  deleteBlog: async (id) => {
    try {
      const res = await api.delete(`/blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });
      return res.data;
    } catch (err) {
      return handleError(err, 'deleteBlog');
    }
  },

  // 🔧 SERVICES API ENDPOINTS
  // 📄 Get all services
  getServices: async () => {
    try {
      const res = await api.get('/services');
      const data = res.data.map(service => ({
        ...service,
        image: getImageUrl(service.image)
      }));
      return data;
    } catch (err) {
      return handleError(err, 'getServices') || [];
    }
  },

  // 📄 Get single service by ID
  getServiceById: async (id) => {
    try {
      const res = await api.get(`/services/${id}`);
      const data = res.data;
      return {
        ...data,
        image: replaceLocalhostUrl(data.image)
      };
    } catch (err) {
      return handleError(err, 'getServiceById');
    }
  },

  // ➕ Create new service (multipart)
  createService: async (formData) => {
    try {
      const res = await api.post('/services', formData, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      return res.data;
    } catch (err) {
      return handleError(err, 'createService');
    }
  },

  // ✏️ Update service by ID (multipart)
  updateService: async (id, formData) => {
    try {
      const res = await api.put(`/services/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      return res.data;
    } catch (err) {
      return handleError(err, 'updateService');
    }
  },

  // ❌ Delete service by ID
  deleteService: async (id) => {
    try {
      const res = await api.delete(`/services/${id}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`
        }
      });
      return res.data;
    } catch (err) {
      return handleError(err, 'deleteService');
    }
  },

  // 🔐 Login API
  login: async (email, password) => {
    try {
      const res = await api.post('/login', { email, password });
      return res.data;
    } catch (err) {
      return handleError(err, 'login');
    }
  }
};

export default ApiService;
