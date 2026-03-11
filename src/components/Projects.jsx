import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiTag } from 'react-icons/fi';
import { projects } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const categoryColors = {
  'AI / ML': 'from-pink-500 to-orange-500',
  'Full Stack': 'from-purple-500 to-cyan-500',
};
const categoryBg = {
  'AI / ML': 'rgba(236,72,153,0.12)',
  'Full Stack': 'rgba(124,58,237,0.12)',
};

const ProjectCard = ({ project, index, isDark }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative group rounded-2xl overflow-hidden border transition-all duration-400 card-hover ${
        isDark ? 'border-white/10 bg-[#16161f]' : 'border-gray-200 bg-white'
      }`}
    >
      {/* Top gradient bar */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${categoryColors[project.category] || 'from-purple-500 to-cyan-500'}`}
      />

      {/* Image placeholder */}
      <div
        className="h-44 relative overflow-hidden"
        style={{ background: categoryBg[project.category] || 'rgba(124,58,237,0.1)' }}
      >
        {/* Animated code lines as placeholder */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 opacity-30 font-mono text-xs leading-6">
          <span className="text-purple-400">{'// ' + project.title}</span>
          {project.tech.slice(0, 3).map((t, i) => (
            <span key={i} className={isDark ? 'text-gray-400' : 'text-gray-500'}>
              {'import { '}<span className="text-cyan-400">{t}</span>{' }'}
            </span>
          ))}
        </div>

        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 flex items-center justify-center gap-4"
          style={{ background: 'rgba(0,0,0,0.7)' }}
        >
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={e => e.stopPropagation()}
            className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur text-white text-sm font-semibold flex items-center gap-2 border border-white/20 hover:bg-white/20 transition-all"
          >
            <FiGithub size={14} /> GitHub
          </motion.a>
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={e => e.stopPropagation()}
            className="px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 text-white transition-all"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
          >
            <FiExternalLink size={14} /> Live Demo
          </motion.a>
        </motion.div>

        {project.featured && (
          <span className="absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-pink-500">
            Featured
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
            {project.title}
          </h3>
          <div className="flex gap-2 ml-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={`p-1.5 rounded-lg transition-colors ${isDark ? 'text-gray-500 hover:text-purple-400' : 'text-gray-400 hover:text-purple-600'}`}
            >
              <FiGithub size={15} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className={`p-1.5 rounded-lg transition-colors ${isDark ? 'text-gray-500 hover:text-cyan-400' : 'text-gray-400 hover:text-cyan-600'}`}
            >
              <FiExternalLink size={15} />
            </a>
          </div>
        </div>

        <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map(t => (
            <span
              key={t}
              className={`px-2 py-0.5 rounded-md text-xs font-mono border ${
                isDark
                  ? 'border-white/10 bg-white/5 text-gray-400'
                  : 'border-gray-200 bg-gray-50 text-gray-500'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'AI / ML', 'Full Stack'];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section
      id="projects"
      className="section-padding relative"
      style={{ background: isDark ? 'var(--bg-secondary)' : '#f0f0ff' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            My Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Featured </span>
            <span className="text-gradient">Projects</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
            A curated selection of projects across AI/ML and full-stack development.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-3 justify-center mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`flex items-center gap-1.5 px-5 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                filter === cat
                  ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white border-transparent shadow-lg shadow-purple-500/20'
                  : isDark
                  ? 'border-white/10 text-gray-400 hover:border-purple-500/30 hover:text-purple-300'
                  : 'border-gray-200 text-gray-600 hover:border-purple-300'
              }`}
            >
              <FiTag size={12} />
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} isDark={isDark} />
            ))}
          </AnimatePresence>
        </div>

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href={`https://github.com/anandm`}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl border text-sm font-semibold transition-all duration-200 hover:bg-purple-500/10 hover:border-purple-500/40 ${
              isDark ? 'border-white/10 text-gray-400' : 'border-gray-300 text-gray-600'
            }`}
          >
            <FiGithub size={16} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
