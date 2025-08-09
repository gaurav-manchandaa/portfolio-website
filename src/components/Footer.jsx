import { motion } from 'framer-motion';
import { Heart, Terminal } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-primary-600/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2 mb-4 md:mb-0"
            whileHover={{ scale: 1.05 }}
          >
            <Terminal className="h-6 w-6 text-primary-400" />
            <span className="text-lg font-code font-bold text-white">
              &lt;Gaurav/&gt;
            </span>
          </motion.div>

          {/* Copyright */}
          <div className="flex items-center space-x-2 text-gray-400">
            <span>&copy; {new Date().getFullYear()}</span>
            <span>Built with</span>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                color: ['#ef4444', '#f97316', '#ef4444']
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Heart size={16} fill="currentColor" />
            </motion.div>
            <span>by Gaurav Manchanda</span>
          </div>

          {/* Tech Stack */}
          <div className="flex items-center space-x-2 text-sm text-gray-500 mt-4 md:mt-0">
            <span>React</span>
            <span>•</span>
            <span>Tailwind</span>
            <span>•</span>
            <span>Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
