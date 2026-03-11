import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiFastapi, SiPostgresql, SiMongodb,
  SiTensorflow, SiPytorch, SiOpenai,
  SiGit, SiDocker, SiLinux
} from 'react-icons/si';
import { FaCode, FaServer, FaBrain, FaTools } from 'react-icons/fa';
import { skills } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const iconMap = {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiPython, SiFastapi, SiPostgresql, SiMongodb,
  SiTensorflow, SiPytorch, SiOpenai,
  SiGit, SiDocker, SiLinux,
  SiScikitlearn: FaBrain, SiHuggingface: FaBrain, SiAmazon: FaServer,
};

const categoryIcons = {
  Frontend: FaCode,
  Backend: FaServer,
  'AI / ML': FaBrain,
  Tools: FaTools,
};

const categoryColors = {
  Frontend: { from: '#7c3aed', to: '#a855f7' },
  Backend: { from: '#0891b2', to: '#06b6d4' },
  'AI / ML': { from: '#ec4899', to: '#f97316' },
  Tools: { from: '#10b981', to: '#06b6d4' },
};

const SkillBar = ({ name, level, icon, inView, delay, isDark }) => {
  const IconComp = iconMap[icon] || FaCode;

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <IconComp size={14} className="text-purple-400" />
          <span className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {name}
          </span>
        </div>
        <span className="text-xs font-mono text-purple-400">{level}%</span>
      </div>
      <div
        className="w-full h-2 rounded-full overflow-hidden"
        style={{ background: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)' }}
      >
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const categories = Object.keys(skills);
  const [activeTab, setActiveTab] = useState(categories[0]);

  const activeColor = categoryColors[activeTab];

  return (
    <section
      id="skills"
      className="section-padding relative"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            What I Know
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Technical </span>
            <span className="text-gradient">Skills</span>
          </h2>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {categories.map(cat => {
            const CatIcon = categoryIcons[cat];
            const isActive = cat === activeTab;
            const cc = categoryColors[cat];
            return (
              <motion.button
                key={cat}
                onClick={() => setActiveTab(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border ${
                  isActive
                    ? 'border-transparent text-white'
                    : isDark
                    ? 'border-white/10 text-gray-400 hover:border-purple-500/30'
                    : 'border-gray-200 text-gray-600 hover:border-purple-300'
                }`}
                style={
                  isActive
                    ? { background: `linear-gradient(135deg, ${cc.from}, ${cc.to})`, boxShadow: `0 4px 20px ${cc.from}40` }
                    : {}
                }
              >
                <CatIcon size={14} />
                {cat}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {/* Left: Skill bars */}
          <div
            className={`p-6 sm:p-8 rounded-2xl glass border ${isDark ? 'border-white/10' : 'border-gray-200'}`}
          >
            <div className="flex items-center gap-3 mb-6">
              {React.createElement(categoryIcons[activeTab], {
                size: 20,
                style: { color: activeColor.from },
              })}
              <h3
                className="font-bold text-lg"
                style={{ background: `linear-gradient(135deg, ${activeColor.from}, ${activeColor.to})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                {activeTab}
              </h3>
            </div>
            {skills[activeTab].map((skill, i) => (
              <SkillBar key={skill.name} {...skill} inView={inView} delay={0.3 + i * 0.1} isDark={isDark} />
            ))}
          </div>

          {/* Right: Skill Icon Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 content-start">
            {skills[activeTab].map((skill, i) => {
              const IconComp = iconMap[skill.icon] || FaCode;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className={`p-4 rounded-xl glass border text-center cursor-default card-hover ${
                    isDark ? 'border-white/10' : 'border-gray-200'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center mx-auto mb-2"
                    style={{ background: `linear-gradient(135deg, ${activeColor.from}20, ${activeColor.to}20)` }}
                  >
                    <IconComp size={22} style={{ color: activeColor.from }} />
                  </div>
                  <p className={`text-xs font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    {skill.name}
                  </p>
                  <div
                    className="mt-1 text-xs font-mono font-bold"
                    style={{ color: activeColor.from }}
                  >
                    {skill.level}%
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
