import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[rgb(17,17,19)]/95 backdrop-blur-md border-b border-[rgb(63,63,63)]' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-2xl font-bold text-white hover:text-[rgb(218,255,1)] transition-colors duration-200"
            >
              Growth<span className="text-[rgb(218,255,1)]">Wave</span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-[rgb(161,161,170)] hover:text-white transition-colors duration-200 font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-[rgb(161,161,170)] hover:text-white transition-colors duration-200 font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-[rgb(161,161,170)] hover:text-white transition-colors duration-200 font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('work')} className="text-[rgb(161,161,170)] hover:text-white transition-colors duration-200 font-medium">
              Work
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-[rgb(161,161,170)] hover:text-white transition-colors duration-200 font-medium">
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-8 py-3 rounded-xl font-semibold hover:bg-[rgb(166,190,21)] transition-all duration-200 hover:-translate-y-0.5"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[rgb(26,28,30)] border-t border-[rgb(63,63,63)] py-6 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-[rgb(161,161,170)] hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-[rgb(161,161,170)] hover:text-white transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-[rgb(161,161,170)] hover:text-white transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('work')} className="block w-full text-left px-4 py-2 text-[rgb(161,161,170)] hover:text-white transition-colors">
              Work
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 text-[rgb(161,161,170)] hover:text-white transition-colors">
              Contact
            </button>
            <div className="px-4 pt-2">
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-6 py-3 rounded-xl font-semibold"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
