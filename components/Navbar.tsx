import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronRight } from 'lucide-react';
import { NavLink } from '../types';
import { Link, useLocation } from 'react-router-dom';

const navLinks: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-md py-3' : 'bg-transparent py-6'
      } ${!scrolled && location.pathname !== '/' ? 'bg-primary-900' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className={`p-2 rounded-lg ${scrolled || location.pathname !== '/' ? 'bg-primary-600 text-white' : 'bg-white text-primary-900'} transition-colors`}>
              <Globe className="h-6 w-6" />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-bold font-serif leading-none ${scrolled || location.pathname !== '/' ? 'text-primary-900' : 'text-white'}`}>
                BALAJI
              </span>
              <span className={`text-[10px] tracking-widest uppercase ${scrolled || location.pathname !== '/' ? 'text-slate-500' : 'text-slate-300'}`}>
                Communication & Services
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-accent-500 ${
                  scrolled || location.pathname !== '/' ? 'text-slate-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all shadow-lg hover:shadow-xl ${
                scrolled || location.pathname !== '/'
                  ? 'bg-primary-600 text-white hover:bg-primary-700'
                  : 'bg-white text-primary-900 hover:bg-slate-100'
              }`}
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                scrolled || location.pathname !== '/' ? 'text-slate-800' : 'text-white'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100">
          <div className="px-4 py-6 space-y-4 flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-lg font-medium text-slate-800 hover:text-primary-600 flex justify-between items-center border-b border-slate-50 pb-2"
              >
                {link.label}
                <ChevronRight className="h-4 w-4 text-slate-300" />
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-4 w-full bg-primary-600 text-white py-3 rounded-lg text-center font-semibold"
            >
              Start a Project
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;