// src/Header.js
import React, { useState } from 'react';
import EnquiryModal from './EnquiryModal'; // Import the EnquiryModal component

function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false); // State for the enquiry modal

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const openEnquiryModal = () => {
        setIsEnquiryModalOpen(true);
        setIsMobileMenuOpen(false); // Close mobile menu if open when modal opens
    };

    const closeEnquiryModal = () => {
        setIsEnquiryModalOpen(false);
    };

    return (
        <header className="bg-[#0A0F1C] text-white shadow-lg sticky top-0 z-50"> {/* Use direct color value */}
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">

                {/* Left: Logo - Navigates to home (standard practice) */}
                <div className="flex items-center space-x-2">
                    <a href="/" className="flex items-center">
                        <img
                            src="/seven-logo.png" // Ensure this path is correct relative to your public folder
                            alt="Seven Financials"
                            className="h-12 md:h-14 filter brightness-0 invert" // Ensures logo is white against dark bg
                        />
                    </a>
                </div>

                {/* Middle: Desktop Navigation */}
                <nav className="hidden md:flex space-x-8 text-white font-medium">
                    <a href="/about" className="hover:text-blue-400 transition-colors duration-300">About</a>
                    <a href="/blog" className="hover:text-blue-400 transition-colors duration-300">Blog</a>
                    <a href="/services" className="hover:text-blue-400 transition-colors duration-300">Services</a>
                    <a href="/contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
                </nav>

                {/* Right: CTA Button (visible on desktop) */}
                <button
                    onClick={openEnquiryModal} // Changed href to onClick
                    className="hidden md:block ml-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105 shadow-md"
                >
                    Get Started
                </button>

                {/* Hamburger Icon for Mobile */}
                <div className="md:hidden flex items-center">
                    <button onClick={toggleMobileMenu} className="text-white focus:outline-none relative z-50"> {/* z-index should be higher than menu but not too high to block modal */}
                        <svg
                            className="w-8 h-8 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            {isMobileMenuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                ></path>
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                ></path>
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className={`
                        md:hidden fixed inset-0 bg-[#0A0F1C] bg-opacity-95 flex flex-col items-center justify-center
                        transform transition-all duration-500 ease-in-out z-40
                        ${isMobileMenuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                    `}
                    onClick={toggleMobileMenu} // Click outside nav links to close
                >
                    {/* Inner div to prevent overlay click from closing when clicking on links */}
                    <nav className="flex flex-col items-center space-y-6 text-white font-semibold text-2xl" onClick={(e) => e.stopPropagation()}>
                        <a
                            href="/about"
                            className="block py-3 hover:text-blue-400 transition-colors duration-300 transform hover:scale-105"
                            onClick={toggleMobileMenu}
                        >
                            About
                        </a>

                        <a
                            href="/blog"
                            className="block py-3 hover:text-blue-400 transition-colors duration-300 transform hover:scale-105"
                            onClick={toggleMobileMenu}
                        >
                            Blog
                        </a>
                        <a
                            href="/services"
                            className="block py-3 hover:text-blue-400 transition-colors duration-300 transform hover:scale-105"
                            onClick={toggleMobileMenu}
                        >
                            Services
                        </a>

                        <a
                            href="/contact"
                            className="block py-3 hover:text-blue-400 transition-colors duration-300 transform hover:scale-105"
                            onClick={toggleMobileMenu}
                        >
                            Contact
                        </a>

                        <button // Changed from <a> to <button> for modal trigger
                            onClick={openEnquiryModal} // This will open the modal
                            className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105 shadow-lg text-xl"
                        >
                            Get Started
                        </button>
                    </nav>
                </div>
            )}

            {/* The Enquiry Modal component, controlled by Header's state */}
            <EnquiryModal isOpen={isEnquiryModalOpen} onClose={closeEnquiryModal} />
        </header>
    );
}

export default Header;