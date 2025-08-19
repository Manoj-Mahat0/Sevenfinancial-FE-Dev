import React, { useState, useEffect, useRef } from 'react';
import { IoCloseOutline } from 'react-icons/io5';

const EnquiryModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        contact: '',
        email: '',
        message: ''
    });

    const modalRef = useRef();

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const handleClickOutside = (event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('https://seven-k4i1.onrender.com/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    accept: 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    contact_number: formData.contact,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || 'Your enquiry has been submitted successfully!');
                setFormData({
                    name: '',
                    contact: '',
                    email: '',
                    message: ''
                });
                onClose();
            } else {
                alert(result.message || 'Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Enquiry submission error:', error);
            alert('Failed to submit enquiry. Please check your network and try again.');
        }
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm p-4 animate-fadeIn"
        >
            <div
                ref={modalRef}
                className="bg-[#1A2A4C] rounded-2xl shadow-2xl p-6 sm:p-8 lg:p-10 w-full max-w-md md:max-w-lg lg:max-w-xl relative"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-[#B0B0B0] hover:text-white transition-colors duration-200 text-3xl focus:outline-none"
                    aria-label="Close modal"
                >
                    <IoCloseOutline />
                </button>

                <h2 className="text-3xl sm:text-4xl font-bold font-['Montserrat'] text-[#F8F8F8] mb-6 text-center">
                    Make an Enquiry
                </h2>
                <p className="text-base text-[#B0B0B0] text-center mb-8">
                    We'd love to hear from you. Fill out the form below to get in touch.
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-[#E0E0E0] mb-2">
                            Your Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g., John Doe"
                            required
                            className="w-full px-4 py-3 bg-[#0A0F1C] border border-[#2563eb] rounded-lg text-[#E0E0E0] text-base
                                       focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label htmlFor="contact" className="block text-sm font-medium text-[#E0E0E0] mb-2">
                            Contact Number
                        </label>
                        <input
                            type="tel"
                            id="contact"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                            placeholder="e.g., +91 9876543210"
                            required
                            className="w-full px-4 py-3 bg-[#0A0F1C] border border-[#2563eb] rounded-lg text-[#E0E0E0] text-base
                                       focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[#E0E0E0] mb-2">
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g., you@example.com"
                            required
                            className="w-full px-4 py-3 bg-[#0A0F1C] border border-[#2563eb] rounded-lg text-[#E0E0E0] text-base
                                       focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all duration-300"
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-[#E0E0E0] mb-2">
                            Your Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows="4"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your needs..."
                            required
                            className="w-full px-4 py-3 bg-[#0A0F1C] border border-[#2563eb] rounded-lg text-[#E0E0E0] text-base resize-y
                                       focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:border-transparent transition-all duration-300"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-[#2563eb] to-[#3b82f6] text-white py-3 rounded-lg font-semibold text-lg
                                   hover:from-[#3b82f6] hover:to-[#2563eb] transition-all duration-300 shadow-lg hover:shadow-xl
                                   focus:outline-none focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 focus:ring-offset-[#1A2A4C]"
                    >
                        Send Enquiry
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EnquiryModal;
