import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Twitter,
  Globe,
  MapPin,
} from 'lucide-react';

const HeroSection = ({ profile }) => {
  const roles = profile?.roles?.length ? profile.roles : ['Full-Stack MERN Developer'];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  const socialItems = [
    { href: profile?.socialLinks?.github, icon: Github, label: 'GitHub' },
    { href: profile?.socialLinks?.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: profile?.socialLinks?.twitter, icon: Twitter, label: 'Twitter' },
    { href: profile?.socialLinks?.website, icon: Globe, label: 'Website' },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#00D9FF]/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#287BFF]/20 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#091C35]/90 border border-[#00D9FF]/30 text-xs font-mono text-[#00D9FF]">
              <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-ping" />
              <span>{profile?.availability || 'Available for Work'}</span>
            </div>

            <div className="space-y-3">
              <p className="text-slate-300 text-base sm:text-lg font-medium">
                Hello, I&apos;m{' '}
                <span className="text-white font-semibold">{profile?.fullName}</span>
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                {profile?.headline}
              </h1>
              <div className="h-8 flex items-center">
                <motion.p
                  key={roleIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-base sm:text-lg gradient-text font-semibold"
                >
                  &gt; {roles[roleIndex]}
                </motion.p>
              </div>
            </div>

            <p className="text-slate-300/90 text-base sm:text-lg max-w-2xl leading-relaxed">
              {profile?.heroSubtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#projects" className="btn-neon">
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>
              {profile?.resumeUrl && (
                <a href={profile.resumeUrl} download className="btn-outline-neon">
                  <Download className="w-4 h-4 text-[#00D9FF]" />
                  Download Resume
                </a>
              )}
              <a
                href="#contact"
                className="text-sm font-medium text-slate-300 hover:text-[#00D9FF] underline underline-offset-4 transition-colors px-2"
              >
                Let&apos;s Talk
              </a>
            </div>

            {/* Location & Socials */}
            <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-white/10">
              {profile?.location && (
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <MapPin className="w-4 h-4 text-[#00D9FF]" />
                  <span>{profile.location}</span>
                </div>
              )}
              <div className="flex items-center gap-3">
                {socialItems.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-[#091C35] border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D9FF] hover:border-[#00D9FF]/50 hover:shadow-neon-sm transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Glowing Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group">
              {/* Outer Neon Ring */}
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#00D9FF] via-[#287BFF] to-[#00D9FF] opacity-65 blur-xl group-hover:opacity-90 transition-opacity duration-500" />
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-1.5 bg-gradient-to-tr from-[#00D9FF] to-[#287BFF] shadow-neon">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#091C35] border-4 border-[#06152B]">
                  <img
                    src={profile?.profileImage?.url}
                    alt={profile?.fullName || 'Developer Portrait'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Floating Glass Badge */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2.5 rounded-2xl bg-[#091C35]/95 backdrop-blur-xl border border-[#00D9FF]/40 shadow-neon-sm flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-white">
                  MERN Stack Engineer
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
