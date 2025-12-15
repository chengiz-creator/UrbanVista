import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import Logo from "../components/Logo";

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <Logo />
            </div>
            <p className="text-gray-300 mb-6">
              UrbanVistaa is a premium real estate company offering exceptional investment opportunities in India's most promising locations. With 25+ years of experience, we are your trusted partner in real estate investment.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary-500 transition-colors duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary-500 transition-colors duration-300">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary-500 transition-colors duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-secondary-500 transition-colors duration-300">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3">Quick Links
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/properties" className="text-gray-300 hover:text-white transition-colors duration-200">Properties</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-300 hover:text-white transition-colors duration-200">Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3">Contact Info
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
            </h3>
            <ul className="space-y-4">
              <li className="flex">
                <MapPin className="mr-3 text-secondary-500 flex-shrink-0 mt-1" size={18} />
                <p className="text-gray-300">
                59/A, 59/A 1 St Main 5 Th Cross Mysuru, Near, Opposite Annex Non Vegetarian, Opposite Devi Hotel, Saraswathipuram-570009 (Near, Opposite Hanumanthu New Hotel Devi Annex Non Vegetarian, Opposite Devi Hotel)
                </p>
              </li>
              <li className="flex">
                <Phone className="mr-3 text-secondary-500 flex-shrink-0" size={18} />
                <p className="text-gray-300">+91 7022970299</p>
              </li>
              <li className="flex">
                <Mail className="mr-3 text-secondary-500 flex-shrink-0" size={18} />
                <p className="text-gray-300">info@urbanvistaa.com</p>
              </li>
              <li className="flex">
                <Clock className="mr-3 text-secondary-500 flex-shrink-0" size={18} />
                <p className="text-gray-300">
                  Mon - Sat: 9:00 AM - 7:00 PM <br />
                  Sunday: 10:00 AM - 2:00 PM
                </p>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 relative pb-3">Newsletter
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-secondary-500"></span>
            </h3>
            <p className="text-gray-300 mb-4">
              Subscribe to our newsletter for the latest updates, exclusive offers, and investment insights.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your Email Address"
                className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary-500"
                required
              />
              <button
                type="submit"
                className="w-full bg-secondary-500 text-white py-3 px-4 rounded-md font-medium hover:bg-secondary-600 transition duration-300"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} UrbanVistaa. All Rights Reserved.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 text-sm">Technology Partner</span>
              <a 
                href="https://codinker.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary-500 font-bold text-lg relative group"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-secondary-500 via-primary-500 to-secondary-500 bg-size-200 animate-gradient-x">
                  CODINKER
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-secondary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </a>
            </div>
            <div>
              <Logo />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;