import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Download, Sparkles, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ profile, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06152B]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#287BFF] flex items-center justify-center shadow-neon-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-[#06152B]" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">
            {profile?.brandName || 'MyProfile'}
            <span className="text-[#00D9FF]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#00D9FF]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#287BFF]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {profile?.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download
              className="btn-outline-neon !px-4 !py-2 text-xs"
            >
              <Download className="w-4 h-4 text-[#00D9FF]" />
              Resume
            </a>
          )}
          <Link
            to="/admin"
            className="btn-outline-neon !px-3.5 !py-2 text-xs"
            title="Open Admin Dashboard"
          >
            <Settings className="w-4 h-4 text-[#00D9FF]" />
            Admin
          </Link>
          <a href="#contact" className="btn-neon !px-4 !py-2 text-xs">
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2.5 rounded-xl bg-[#091C35] border border-white/10 text-white hover:border-[#00D9FF]/50 transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#06152B]/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#00D9FF]/15 text-[#00D9FF] border border-[#00D9FF]/30'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                {profile?.resumeUrl && (
                  <a
                    href={profile.resumeUrl}
                    download
                    onClick={handleNavClick}
                    className="btn-outline-neon w-full justify-center"
                  >
                    <Download className="w-4 h-4 text-[#00D9FF]" />
                    Download Resume
                  </a>
                )}
                <Link
                  to="/admin"
                  onClick={handleNavClick}
                  className="btn-outline-neon w-full justify-center"
                >
                  <Settings className="w-4 h-4 text-[#00D9FF]" />
                  Admin Panel
                </Link>
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="btn-neon w-full justify-center"
                >
                  Hire Me
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
