import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import {
  FaPhone, FaEnvelope, FaMapMarkerAlt,
  FaInstagram, FaTwitter, FaFacebookF,
  FaWhatsapp, FaLinkedinIn, FaRocket
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IoSparklesOutline } from "react-icons/io5";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true, easing: 'ease-out-quart', delay: 100 });
    AOS.refresh();
  }, []);

  const [formData, setFormData] = useState({
    name: '', email: '', subject: '', message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://seven-k4i1.onrender.com/message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message || 'Your message has been received!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        alert(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting message:', error);
      alert('Failed to send message. Please check your internet connection and try again.');
    }
  };

  const email = " support@sevenfinancials.in";
  const phone = "7484950909";
  const address = "bankmore Dhanbad  Jharkhand,826001";

  const socials = [
    { name: "Instagram", icon: <FaInstagram />, url: "https://www.instagram.com/seven_finanacials/", color: "bg-gradient-to-tr from-pink-500 to-yellow-500" },
    { name: "Twitter", icon: <FaXTwitter />, url: "https://x.com/FinancialsSeven", color: "bg-blue-400" },
    { name: "Facebook", icon: <FaFacebookF />, url: "https://facebook.com/yourpage", color: "bg-blue-700" },
    { name: "WhatsApp", icon: <FaWhatsapp />, url: "https://wa.me/yournumber", color: "bg-green-500" },
    { name: "LinkedIn", icon: <FaLinkedinIn />, url: "https://linkedin.com/company/yourcompany", color: "bg-blue-800" },
  ];

  return (
    <div className="bg-[#0A0F1C] text-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-cover bg-blend-darken bg-center relative border-b-4 border-blue-600"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1518770660616-ee2d4fba73b2?auto=format&fit=crop&q=80&w=2070')` }}>
        <div className="max-w-7xl mx-auto px-6 py-32 flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="max-w-xl space-y-6" data-aos="fade-right">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">Let's Connect and Build Your Future</h1>
            <p className="text-lg text-gray-300">We're dedicated to providing exceptional financial guidance. Reach out to us, and let's start a conversation about your goals.</p>
            <button onClick={() => document.getElementById('contact-main').scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-3 px-6 py-4 rounded-xl text-lg bg-gradient-to-tr from-blue-600 to-blue-400 hover:scale-105 shadow-lg transition">
              <FaRocket /> Get Started
            </button>
          </div>
          <div className="relative h-80 w-80 flex items-center justify-center" data-aos="zoom-in">
            <div className="absolute w-72 h-72 rounded-full bg-blue-400 opacity-30 blur-3xl animate-pulse"></div>
            <IoSparklesOutline className="text-white text-6xl animate-pulse" />
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section id="contact-main" className="py-24 bg-[#0A0F1C]">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          {/* Info */}
          <div className="bg-[#1A2A4C] p-10 rounded-2xl shadow-xl" data-aos="fade-right">
            <h2 className="text-3xl font-semibold mb-4">Reach Out Directly</h2>
            <p className="text-gray-400 mb-8">Connect with us using our primary contact details. We're here to help you.</p>
            {[{ icon: <FaEnvelope />, label: "Email Us", value: email, href: `mailto:${email}` },
              { icon: <FaPhone />, label: "Call Us", value: phone, href: `tel:${phone}` },
              { icon: <FaMapMarkerAlt />, label: "Our Location", value: address, href: null }]
              .map((item, i) => (
                <div key={i} className="flex items-start gap-5 p-5 mb-5 rounded-lg bg-white/10 hover:bg-white/20 transition">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-400 w-14 h-14 flex items-center justify-center rounded-full text-xl text-white shadow-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{item.label}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-blue-400 hover:underline">{item.value}</a>
                    ) : (
                      <p className="text-gray-300">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
          </div>

          {/* Form */}
          <div className="bg-[#1A2A4C] p-10 rounded-2xl shadow-xl" data-aos="fade-left">
            <h2 className="text-3xl font-semibold mb-4">Send Us a Message</h2>
            <p className="text-gray-400 mb-8">Fill out the form below, and we'll get back to you as soon as possible.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              {[{ id: "name", type: "text", label: "Name", placeholder: "Your Full Name" },
                { id: "email", type: "email", label: "Email", placeholder: "your.email@example.com" },
                { id: "subject", type: "text", label: "Subject", placeholder: "Regarding..." }]
                .map(({ id, type, label, placeholder }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-sm font-medium mb-1">{label}</label>
                    <input
                      type={type}
                      id={id}
                      name={id}
                      value={formData[id]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      required
                      className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Type your message here..."
                  required
                  className="w-full p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
              <button type="submit" className="w-full mt-4 py-3 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 hover:scale-105 transition text-lg font-semibold">
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="bg-[#1A2A4C] py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4" data-aos="fade-up">Our Social Presence</h2>
          <p className="text-gray-400 mb-10" data-aos="fade-up" data-aos-delay="100">Stay updated and join our community across various platforms.</p>
          <div className="flex flex-wrap justify-center gap-6">
            {socials.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-32 h-32 rounded-xl text-white flex flex-col items-center justify-center shadow-lg hover:scale-105 transition transform hover:shadow-2xl ${link.color}`}
                data-aos="zoom-in"
                data-aos-delay={200 + i * 100}
              >
                <div className="text-4xl mb-2">{link.icon}</div>
                <span className="text-sm font-medium">{link.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
