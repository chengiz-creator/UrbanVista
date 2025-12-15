import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import Logo from './Logo';
import BookAppointmentForm from './BookAppointmentForm';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAppointmentFormOpen, setIsAppointmentFormOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#0088cc] to-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-10 text-white text-sm">
            <div className="flex items-center space-x-6">
              <a href="tel:+917022970299" className="hover:text-gray-200 transition-colors">
                <Phone size={14} className="inline mr-1" /> +91 7022970299
              </a>
              <a href="mailto:info@urbanvistaa.com" className="hover:text-gray-200 transition-colors">
                <Mail size={14} className="inline mr-1" /> info@urbanvistaa.com
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="hover:text-gray-200 transition-colors">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="hover:text-gray-200 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="hover:text-gray-200 transition-colors">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-gradient-to-r from-[#0088cc] to-gray-800">
        <div className="container mx-auto px-4 py-4">
          <div className="bg-white rounded-lg shadow-lg">
            <div className="flex justify-between items-center px-6 py-4">
              <Link to="/" className="flex items-center">
                <Logo />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center">
                <ul className="flex space-x-8">
                  {navLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className={`font-medium text-gray-700 hover:text-primary-500 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-500 after:transform after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 ${
                          location.pathname === link.path ? 'text-primary-500 after:scale-x-100' : ''
                        }`}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <button 
                  className="ml-8 px-6 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition-all duration-300 transform hover:scale-105"
                  onClick={() => setIsAppointmentFormOpen(true)}
                >
                  Book Appointment
                </button>
              </nav>

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden text-gray-600"
                onClick={toggleMenu}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden bg-white transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out`}
      >
        <nav className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-8">
            <Logo />
            <button
              onClick={toggleMenu}
              className="p-2 text-gray-600 hover:text-primary-500 transition-colors"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <ul className="space-y-4">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="block text-gray-700 font-medium py-2 hover:text-primary-500 transition-colors"
                  onClick={toggleMenu}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-4">
            <button 
              className="w-full px-6 py-2 bg-primary-500 text-white rounded hover:bg-primary-600 transition-colors"
              onClick={() => setIsAppointmentFormOpen(true)}
            >
              Book Appointment
            </button>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <a href="tel:+917022970299" className="flex items-center">
                <Phone size={16} className="mr-2" /> +91 7022970299
              </a>
              <a href="mailto:info@urbanvistaa.com" className="flex items-center">
                <Mail size={16} className="mr-2" /> info@urbanvistaa.com
              </a>
            </div>
          </div>
        </nav>
      </div>

      {/* Appointment Form Modal */}
      {isAppointmentFormOpen && (
        <BookAppointmentForm onClose={() => setIsAppointmentFormOpen(false)} />
      )}
    </header>
  );
};

export default Header;