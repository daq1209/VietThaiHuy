import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Việt Thái Huy
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              className={`transition-colors hover:opacity-70 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Về chúng tôi
            </a>
            <a
              href="#projects"
              className={`transition-colors hover:opacity-70 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Dự án
            </a>
            <a
              href="#contact"
              className={`transition-colors hover:opacity-70 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Liên hệ
            </a>
          </div>

          {/* Contact */}
          <div className={`transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
            <a href="tel:0123456789" className="text-lg font-medium hover:opacity-70 transition-opacity">
              0123 456 789
            </a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}