import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const { isDark } = useTheme();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient noise-overlay"
    >
      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="orb-1 absolute w-96 h-96 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
            top: '10%',
            left: '-5%',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="orb-2 absolute w-72 h-72 rounded-full opacity-15"
          style={{
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
            top: '20%',
            right: '5%',
            filter: 'blur(30px)',
          }}
        />
        <div
          className="orb-3 absolute w-64 h-64 rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, #ec4899 0%, transparent 70%)',
            bottom: '20%',
            left: '30%',
            filter: 'blur(35px)',
          }}
        />

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        {/* Availability badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <span
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border ${
              isDark
                ? 'border-purple-500/30 bg-purple-500/10 text-purple-300'
                : 'border-purple-400/40 bg-purple-50 text-purple-700'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl sm:text-7xl md:text-8xl font-black mb-4 tracking-tight"
        >
          <span className={isDark ? 'text-white' : 'text-gray-900'}>
            Hi, I&apos;m{' '}
          </span>
          <span className="animated-gradient-text">{personalInfo.name}</span>
        </motion.h1>

        {/* Title */}
        <motion.div variants={itemVariants} className="mb-6">
          <p className="text-xl sm:text-2xl md:text-3xl font-semibold font-mono text-gradient">
            {personalInfo.title}
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className={`text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link to="projects" smooth duration={600} offset={-80}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(124,58,237,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 shadow-xl shadow-purple-500/25 cursor-pointer"
            >
              View Projects →
            </motion.button>
          </Link>

          <Link to="contact" smooth duration={600} offset={-80}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`px-8 py-4 rounded-xl font-semibold border-2 border-purple-500/40 cursor-pointer transition-all duration-300 hover:border-purple-400 hover:bg-purple-500/10 ${
                isDark ? 'text-gray-200' : 'text-gray-800'
              }`}
            >
              Contact Me
            </motion.button>
          </Link>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-5 mb-16"
        >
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
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3 rounded-xl border transition-all duration-200 ${
                isDark
                  ? 'border-white/10 text-gray-400 hover:text-purple-400 hover:border-purple-500/40 hover:bg-purple-500/10'
                  : 'border-gray-200 text-gray-500 hover:text-purple-600 hover:border-purple-300 hover:bg-purple-50'
              }`}
              aria-label={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>

        {/* Tech row */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-2 mb-16">
          {['React', 'Python', 'TensorFlow', 'LangChain', 'Node.js', 'AWS'].map(tech => (
            <span
              key={tech}
              className={`px-3 py-1 rounded-full text-xs font-mono border ${
                isDark
                  ? 'border-white/10 bg-white/5 text-gray-400'
                  : 'border-gray-200 bg-gray-50 text-gray-500'
              }`}
            >
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="text-purple-400 opacity-60"
          >
            <FiArrowDown size={22} />
          </motion.div>
          <span className={`text-xs font-mono ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
