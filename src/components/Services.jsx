import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCode, FaRobot, FaPalette } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';
import { services } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const iconComponents = { FaCode, FaRobot, FaPalette };

const serviceColors = {
  purple: {
    icon: '#a855f7',
    bg: 'rgba(168,85,247,0.1)',
    border: 'rgba(168,85,247,0.3)',
    glow: 'rgba(168,85,247,0.2)',
    gradient: 'linear-gradient(135deg, #7c3aed, #a855f7)',
  },
  cyan: {
    icon: '#06b6d4',
    bg: 'rgba(6,182,212,0.1)',
    border: 'rgba(6,182,212,0.3)',
    glow: 'rgba(6,182,212,0.2)',
    gradient: 'linear-gradient(135deg, #0891b2, #06b6d4)',
  },
  pink: {
    icon: '#ec4899',
    bg: 'rgba(236,72,153,0.1)',
    border: 'rgba(236,72,153,0.3)',
    glow: 'rgba(236,72,153,0.2)',
    gradient: 'linear-gradient(135deg, #db2777, #ec4899)',
  },
};

const Services = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      id="services"
      className="section-padding relative"
      style={{ background: isDark ? 'var(--bg-secondary)' : '#f0f0ff' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            What I Offer
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>My </span>
            <span className="text-gradient">Services</span>
          </h2>
          <p className={`mt-4 max-w-lg mx-auto text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
            From idea to deployment — I deliver end-to-end solutions tailored to your needs.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const IconComp = iconComponents[service.icon] || FaCode;
            const c = serviceColors[service.color];

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`relative rounded-2xl p-7 border overflow-hidden transition-all duration-300 ${
                  isDark ? 'border-white/10 bg-[#16161f]' : 'border-gray-200 bg-white'
                }`}
                style={{
                  boxShadow: `0 0 40px ${c.glow}`,
                }}
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: c.gradient }}
                />

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 border"
                  style={{ background: c.bg, borderColor: c.border }}
                >
                  <IconComp size={26} style={{ color: c.icon }} />
                </div>

                <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {service.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2">
                      <FiCheckCircle size={14} style={{ color: c.icon, flexShrink: 0 }} />
                      <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-6 w-full py-2.5 rounded-xl text-sm font-semibold border transition-all duration-200 hover:bg-opacity-20"
                  style={{
                    color: c.icon,
                    borderColor: c.border,
                    background: c.bg,
                  }}
                >
                  Get Started →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
