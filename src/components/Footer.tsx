import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/umeyirbgcgl',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/umeyirbagcioglu',
      icon: Linkedin,
    },
    {
      name: 'Email',
      url: 'mailto:umeyirbagcioglu@gmail.com',
      icon: Mail,
    },
  ];

  return (
    <footer className="dark:bg-primary-dark/50 bg-white/80 border-t dark:border-white/10 border-gray-200 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-orange to-orange-400 rounded-lg flex items-center justify-center">
                <span className="text-white font-mono font-bold">UB</span>
              </div>
              <span className="text-lg font-bold dark:text-white text-gray-900">
                Umeyir<span className="text-primary-orange">.</span>
              </span>
            </div>
            <p className="dark:text-gray-300 text-gray-600 text-sm max-w-xs">
              Junior Software Developer learning web development, AI basics, and IoT fundamentals.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="dark:text-white text-gray-900 font-semibold">Quick Links</h3>
            <div className="flex flex-col space-y-2">
              <a href="/projects" className="dark:text-gray-300 text-gray-600 hover:text-primary-orange transition-colors text-sm">
                Projects
              </a>
              <a href="/blog" className="dark:text-gray-300 text-gray-600 hover:text-primary-orange transition-colors text-sm">
                Blog
              </a>
              <a href="/about" className="dark:text-gray-300 text-gray-600 hover:text-primary-orange transition-colors text-sm">
                About
              </a>
              <a href="/contact" className="dark:text-gray-300 text-gray-600 hover:text-primary-orange transition-colors text-sm">
                Contact
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="dark:text-white text-gray-900 font-semibold">Connect</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-lg dark:bg-white/5 dark:hover:bg-white/10 bg-gray-200 hover:bg-gray-300 transition-colors duration-300 group"
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5 dark:text-gray-300 text-gray-600 group-hover:text-primary-orange transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t dark:border-white/10 border-gray-200 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="dark:text-gray-400 text-gray-500 text-sm flex items-center">
            © {currentYear} Umeyir Bağcıoğlu. Made with{' '}
            <Heart className="w-4 h-4 text-red-500 mx-1" fill="currentColor" />
            and lots of coffee.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="dark:text-gray-400 text-gray-500 text-xs">Built with React & TailwindCSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
