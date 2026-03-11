import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiAward, FiStar } from 'react-icons/fi';
import { experience } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const typeConfig = {
  work: {
    icon: FiBriefcase,
    color: '#7c3aed',
    label: 'Work',
    bgColor: 'rgba(124,58,237,0.12)',
  },
  cert: {
    icon: FiAward,
    color: '#06b6d4',
    label: 'Certificate',
    bgColor: 'rgba(6,182,212,0.12)',
  },
  achievement: {
    icon: FiStar,
    color: '#ec4899',
    label: 'Achievement',
    bgColor: 'rgba(236,72,153,0.12)',
  },
};

const TimelineItem = ({ item, index, isDark, inView }) => {
  const { icon: Icon, color, label, bgColor } = typeConfig[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative flex gap-6 ${index % 2 === 0 ? '' : 'flex-row-reverse md:text-right'} mb-10 last:mb-0`}
    >
      {/* Timeline icon */}
      <div className="flex-shrink-0 relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg border"
          style={{
            background: bgColor,
            borderColor: `${color}30`,
            boxShadow: `0 0 20px ${color}25`,
          }}
        >
          <Icon size={20} style={{ color }} />
        </div>
      </div>

      {/* Card */}
      <div
        className={`flex-1 p-5 rounded-2xl glass border card-hover ${
          isDark ? 'border-white/10' : 'border-gray-200'
        }`}
      >
        {/* Type badge */}
        <span
          className="inline-block px-2 py-0.5 rounded-md text-xs font-bold mb-2"
          style={{ background: bgColor, color }}
        >
          {label}
        </span>

        <h3 className={`text-base font-bold mb-0.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {item.title}
        </h3>
        <p
          className="text-sm font-semibold mb-1"
          style={{ color }}
        >
          {item.company}
        </p>
        <p className={`text-xs font-mono mb-2 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          {item.duration}
        </p>
        <p className={`text-sm leading-relaxed mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          {item.description}
        </p>

        {/* Skills */}
        <div className={`flex flex-wrap gap-1.5 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
          {item.skills.map(skill => (
            <span
              key={skill}
              className={`px-2 py-0.5 rounded text-xs font-mono border ${
                isDark ? 'border-white/10 bg-white/5 text-gray-400' : 'border-gray-200 bg-gray-50 text-gray-500'
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Experience = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section
      id="experience"
      className="section-padding relative"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            My Journey
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Experience & </span>
            <span className="text-gradient">Achievements</span>
          </h2>
        </motion.div>

        {/* Vertical timeline */}
        <div className="relative">
          {/* Center line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-0.5 md:left-1/2 md:-translate-x-px"
            style={{ background: 'linear-gradient(to bottom, rgba(124,58,237,0.6), rgba(124,58,237,0.05))' }}
          />

          <div className="space-y-8 ml-12 md:ml-0">
            {experience.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} isDark={isDark} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
