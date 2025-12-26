
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Github, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { NAV_ITEMS, BRAND } from '../constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <span className="font-bold text-xl tracking-tighter">MSP</span>
            </div>
            <span className={`font-lexend font-bold text-xl tracking-tight ${scrolled ? 'text-gray-900' : 'text-gray-900'}`}>
              IT Solutions
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === item.path ? 'text-blue-600' : 'text-gray-600'}`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all transform hover:scale-105">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-blue-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden bg-white absolute w-full transition-all duration-300 shadow-xl ${isOpen ? 'top-full opacity-100 visible' : '-top-[500px] opacity-0 invisible'}`}>
        <div className="px-4 py-6 space-y-4">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-gray-800 hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block bg-blue-600 text-white text-center py-3 rounded-lg font-bold"
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <span className="font-bold text-xl tracking-tighter">MSP</span>
              </div>
              <span className="font-lexend font-bold text-xl">IT Solutions</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Empowering businesses through cutting-edge technology and tailored software solutions. Founded by {BRAND.owner}.
            </p>
            <div className="flex space-x-4">
              <a href={BRAND.social.github} className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
              <a href={BRAND.social.linkedin} className="text-gray-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href={BRAND.social.twitter} className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {NAV_ITEMS.map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-blue-400 transition-colors flex items-center group">
                    <ChevronRight size={14} className="mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4 text-gray-400">
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Web Development</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Mobile App Dev</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Software Integration</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Cloud Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              {/* Address */}
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-blue-500 mt-1 shrink-0" />
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    BRAND.address
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500"
                >
                  {BRAND.address}
                </a>
              </li>

              {/* Phone (Call) */}
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-blue-500 shrink-0" />
                <a
                  href={`tel:${BRAND.phone}`}
                  className="hover:text-blue-500"
                >
                  {BRAND.phone}
                </a>
              </li>

              {/* Email */}
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-blue-500 shrink-0" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-blue-500"
                >
                  {BRAND.email}
                </a>
              </li>

              {/* WhatsApp (Optional extra row) */}
              <li className="flex items-center space-x-3">
                <i className="bi bi-whatsapp text-green-500 text-lg shrink-0"></i>
                <a
                  href={`https://wa.me/${BRAND.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-500"
                >
                  WhatsApp Chat
                </a>
              </li>
            </ul>

          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} MSP IT Solutions. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built by {BRAND.owner}</p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </div>
  );
};
