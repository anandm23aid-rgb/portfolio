import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { FiDownload } from 'react-icons/fi';
import { stats, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const About = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };
  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };
  const rightVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
  };

  return (
    <section
      id="about"
      className="section-padding relative"
      style={{ background: isDark ? 'var(--bg-secondary)' : '#f0f0ff' }}
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            Who I Am
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>About </span>
            <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-14 items-center"
        >
          {/* Left - Avatar / Visual */}
          <motion.div variants={leftVariants} className="flex justify-center">
            <div className="relative">
              {/* Avatar placeholder */}
              <div
                className="w-72 h-72 sm:w-80 sm:h-80 rounded-2xl relative overflow-hidden pulse-glow"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))',
                  border: '1px solid rgba(124,58,237,0.3)',
                }}
              >
                {/* Stylised code block as avatar */}
                <div className="absolute inset-0 flex flex-col justify-center items-center p-6">
                  <div className="w-full font-mono text-xs space-y-2">
                    <p className="text-purple-400">{'const developer = {'}</p>
                    <p className="text-gray-400 pl-4">{'name: "'}<span className="text-cyan-400">ANAND M</span>{'",'}</p>
                    <p className="text-gray-400 pl-4">{'role: "'}<span className="text-pink-400">AI + Fullstack</span>{'",'}</p>
                    <p className="text-gray-400 pl-4">{'passion: "'}<span className="text-yellow-400">Building</span>{'",'}</p>
                    <p className="text-gray-400 pl-4">{'location: "'}<span className="text-green-400">India 🇮🇳</span>{'",'}</p>
                    <p className="text-gray-400 pl-4">{'available: '}<span className="text-green-400">true</span></p>
                    <p className="text-purple-400">{'}'}</p>
                  </div>
                </div>
              </div>

              {/* Decorative rings */}
              <div className="absolute -inset-4 rounded-3xl border border-purple-500/10 animate-pulse" />
              <div className="absolute -inset-8 rounded-3xl border border-purple-500/5" />

              {/* Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl glass border border-green-500/30 text-green-400 text-xs font-semibold flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Open to Work
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Text */}
          <motion.div variants={rightVariants} className="space-y-6">
            <h3 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Crafting Digital Experiences at the Intersection of{' '}
              <span className="text-gradient">AI & Engineering</span>
            </h3>

            <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              I&apos;m a passionate AI & Full Stack Developer with 3+ years of experience building
              intelligent, scalable web applications. My expertise spans from training custom ML
              models to deploying production-grade full-stack systems.
            </p>

            <p className={`leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              I combine deep technical knowledge with a strong eye for design, creating products
              that are both powerful and beautiful. When I&apos;m not coding, I&apos;m contributing
              to open-source projects and exploring the frontiers of generative AI.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className={`p-4 rounded-xl glass border card-hover ${
                    isDark ? 'border-white/10' : 'border-gray-200'
                  }`}
                >
                  <p className="text-2xl font-black text-gradient">
                    {inView && (
                      <CountUp end={stat.value} duration={2} delay={0.3} />
                    )}
                    {stat.suffix}
                  </p>
                  <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Download CV */}
            <motion.a
              href={personalInfo.resumeLink}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 shadow-lg shadow-purple-500/20"
            >
              <FiDownload size={16} />
              Download CV
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
