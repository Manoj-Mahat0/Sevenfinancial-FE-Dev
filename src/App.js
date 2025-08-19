import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Header from './components/Header';
import Footer from './components/Footer';
import About from './pages/About';
import Service from './pages/Services';
import BlogHomePage from './components/Blogs/BlogHomePage';
import BlogDetailPage from './components/Blogs/BlogDetailPage';
import ContactPage from './pages/ContactPage';
import EnquiryModal from './components/EnquiryModal';
import LoginPage from './components/LoginPage';
import AdminPage from './components/Admin/Admin';
import ProtectedRoute from './components/ProtectedRoute';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage';
// Add this import for the Telegram icon
import { FaTelegramPlane } from 'react-icons/fa';

function App() {
  return (
    <Router>
      <div className="bg-darkbg min-h-screen text-white">
        <Header />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Service />} />
          <Route path="/blog" element={<BlogHomePage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/enquiry" element={<EnquiryModal />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />


          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
        </Routes>

        {/* Floating Telegram Button */}
        <a
          href="https://t.me/+Fbp33PQHyDc0OTQ1" // <-- replace with your Telegram username or group link
          target="_blank"
          rel="noopener noreferrer"
          className="fixed z-50 bottom-8 right-8 bg-blue-500 hover:bg-blue-700 text-white rounded-full shadow-lg p-4 flex items-center justify-center transition-colors"
          style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.2)' }}
          aria-label="Contact us on Telegram"
        >
          <FaTelegramPlane className="w-7 h-7" />
        </a>

        <Footer />
      </div>
    </Router>
  );
}

export default App;