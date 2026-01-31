import { ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-white overflow-hidden">
      {/* Animated Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-peach-400 to-orange-500 animate-border-gradient" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="flex items-center gap-1 text-sm text-gray-custom">
            <span>&copy; {currentYear} Rohit Kumar.</span>
            <span className="hidden sm:inline">All rights reserved.</span>
          </div>

          {/* Credit */}
          <div className="flex items-center gap-1 text-sm text-gray-custom">
            <span>Designed with</span>
            <Heart size={14} className="text-orange-500 fill-orange-500 animate-pulse" />
            <span>by Rohit Kumar</span>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm text-gray-custom hover:text-orange-500 transition-colors duration-300"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 ease-expo-out">
              <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
