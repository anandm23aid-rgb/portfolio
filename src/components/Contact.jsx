import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';

const Contact = () => {
  const { isDark } = useTheme();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/^[^@]+@[^@]+\.[^@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('sending');

    // Simulate async submission
    await new Promise(r => setTimeout(r, 1800));
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  const contactInfo = [
    { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiMapPin, label: 'Location', value: personalInfo.location, href: null },
  ];

  const socials = [
    { icon: FiGithub, href: personalInfo.github, label: 'GitHub', color: isDark ? '#e2e8f0' : '#1a1a2e' },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn', color: '#0a66c2' },
    { icon: FiTwitter, href: personalInfo.twitter, label: 'Twitter', color: '#1da1f2' },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-purple-400 text-sm font-mono font-semibold tracking-widest uppercase mb-2">
            Get In Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Let&apos;s </span>
            <span className="text-gradient">Work Together</span>
          </h2>
          <p className={`mt-3 max-w-md mx-auto text-sm ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
            Have a project in mind? I&apos;d love to hear about it. Send me a message and let&apos;s build something amazing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 items-start">
          {/* Left sidebar - contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-2 space-y-5"
          >
            {/* Availability */}
            <div
              className={`p-5 rounded-2xl glass border ${isDark ? 'border-white/10' : 'border-gray-200'}`}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">Available for hire</span>
              </div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                I&apos;m currently open to new opportunities. Let&apos;s create something amazing together.
              </p>
            </div>

            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div
                key={label}
                className={`p-5 rounded-2xl glass border flex items-center gap-4 ${isDark ? 'border-white/10' : 'border-gray-200'}`}
              >
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Socials */}
            <div
              className={`p-5 rounded-2xl glass border ${isDark ? 'border-white/10' : 'border-gray-200'}`}
            >
              <p className={`text-xs mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-3 rounded-xl border transition-all duration-200 ${isDark ? 'border-white/10 hover:bg-white/5' : 'border-gray-200 hover:bg-gray-50'}`}
                    aria-label={label}
                  >
                    <Icon size={18} style={{ color }} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={`md:col-span-3 p-7 rounded-2xl glass border ${isDark ? 'border-white/10' : 'border-gray-200'}`}
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className={`text-xs font-semibold mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="John Doe"
                    className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/60 ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-gray-200 placeholder-gray-600'
                        : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                    } ${errors.name ? 'border-red-500/60' : ''}`}
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>
                {/* Email */}
                <div>
                  <label className={`text-xs font-semibold mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/60 ${
                      isDark
                        ? 'bg-white/5 border-white/10 text-gray-200 placeholder-gray-600'
                        : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                    } ${errors.email ? 'border-red-500/60' : ''}`}
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className={`text-xs font-semibold mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  placeholder="Project inquiry, collaboration..."
                  className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/60 ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-gray-200 placeholder-gray-600'
                      : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                  }`}
                />
              </div>

              {/* Message */}
              <div>
                <label className={`text-xs font-semibold mb-1.5 block ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Message *
                </label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  rows={5}
                  placeholder="Tell me about your project..."
                  style={{ resize: 'vertical' }}
                  className={`w-full px-4 py-3 rounded-xl text-sm border outline-none transition-all duration-200 focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500/60 ${
                    isDark
                      ? 'bg-white/5 border-white/10 text-gray-200 placeholder-gray-600'
                      : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400'
                  } ${errors.message ? 'border-red-500/60' : ''}`}
                />
                {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
              </div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                whileHover={status === 'idle' ? { scale: 1.02, boxShadow: '0 0 30px rgba(124,58,237,0.4)' } : {}}
                whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                className={`w-full py-3.5 px-6 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg ${
                  status === 'sent'
                    ? 'bg-green-500 text-white shadow-green-500/25'
                    : status === 'sending'
                    ? 'opacity-70 cursor-not-allowed bg-gradient-to-r from-purple-600 to-purple-500 text-white'
                    : 'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-cyan-500 text-white shadow-purple-500/25'
                }`}
              >
                {status === 'sending' && (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-4 h-4 border-2 border-white border-t-transparent rounded-full block"
                  />
                )}
                {status === 'idle' && <FiSend size={15} />}
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'sent' && '✓ Message Sent!'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
