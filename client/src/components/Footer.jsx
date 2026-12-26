import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Globe, Sparkles } from 'lucide-react';

const Footer = ({ profile }) => {
  const year = new Date().getFullYear();

  const socialItems = [
    { href: profile?.socialLinks?.github, icon: Github, label: 'GitHub' },
    { href: profile?.socialLinks?.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: profile?.socialLinks?.twitter, icon: Twitter, label: 'Twitter' },
    { href: profile?.socialLinks?.website, icon: Globe, label: 'Website' },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-white/10 bg-[#051022]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#287BFF] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#06152B]" />
            </div>
            <div>
              <span className="font-display font-bold text-lg text-white">
                {profile?.brandName || 'MyProfile'}
                <span className="text-[#00D9FF]">.</span>
              </span>
              <p className="text-xs text-slate-400">
                Built with MongoDB, Express, React & Node.js
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-300">
            <a href="#projects" className="hover:text-[#00D9FF] transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-[#00D9FF] transition-colors">
              Services
            </a>
            <a href="#about" className="hover:text-[#00D9FF] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#00D9FF] transition-colors">
              Skills
            </a>
            <a href="#contact" className="hover:text-[#00D9FF] transition-colors">
              Contact
            </a>
            <Link to="/admin" className="text-[#00D9FF] hover:underline transition-colors">
              Admin
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {socialItems.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl bg-[#091C35] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D9FF] hover:border-[#00D9FF]/50 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
          &copy; {year} {profile?.fullName || 'MyProfile'}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
