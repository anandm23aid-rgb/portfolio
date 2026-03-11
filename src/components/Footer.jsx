import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { Link } from 'react-scroll';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

const Footer = () => {
  const { isDark } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{
        background: isDark ? '#0a0a0f' : '#f8f8ff',
        borderColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)',
      }}
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-40" />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <span className="text-2xl font-black font-mono animated-gradient-text">
              {'<AM />'}
            </span>
            <p className={`mt-3 text-sm leading-relaxed max-w-xs ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
              AI Developer & Full Stack Developer crafting intelligent, scalable digital experiences.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
                { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
                { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={label}
                  className={`p-2.5 rounded-lg border transition-all duration-200 ${
                    isDark
                      ? 'border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40'
                      : 'border-gray-200 text-gray-500 hover:text-purple-600 hover:border-purple-300'
                  }`}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.id}>
                  <Link
                    to={link.id}
                    smooth
                    duration={500}
                    offset={-80}
                    className={`text-sm cursor-pointer transition-colors duration-200 hover:text-purple-400 ${
                      isDark ? 'text-gray-500' : 'text-gray-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Status */}
          <div>
            <h4 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Status
            </h4>
            <div
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border mb-4 ${
                isDark ? 'border-green-500/20 bg-green-500/5' : 'border-green-400/30 bg-green-50'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-xs font-semibold">Available for hire</span>
            </div>
            <p className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
              Based in India 🇮🇳
            </p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
              {personalInfo.email}
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)' }}
        >
          <p className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
            © {year} ANAND M. All rights reserved.
          </p>
          <p className={`text-xs flex items-center gap-1 ${isDark ? 'text-gray-600' : 'text-gray-500'}`}>
            Crafted with{' '}
            <FiHeart size={11} className="text-pink-500" />
            {' '}using React, Tailwind &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
