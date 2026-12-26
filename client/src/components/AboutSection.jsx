import { motion } from 'framer-motion';
import { Download, CheckCircle2, Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';

const AboutSection = ({ profile }) => {
  return (
    <section id="about" className="section-padding">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Bio & Highlights */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-6"
        >
          <SectionHeader
            align="left"
            badge="About Me"
            title="Engineering Clean Code &"
            highlight="Thoughtful Interfaces"
          />

          <p className="text-slate-200 text-base sm:text-lg leading-relaxed -mt-8">
            {profile?.bio}
          </p>

          {profile?.aboutExtended && (
            <p className="text-slate-300/85 text-sm sm:text-base leading-relaxed">
              {profile.aboutExtended}
            </p>
          )}

          <div className="flex flex-wrap gap-4 pt-2">
            {profile?.resumeUrl && (
              <a href={profile.resumeUrl} download className="btn-neon">
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            )}
            <a href="#contact" className="btn-outline-neon">
              <Mail className="w-4 h-4 text-[#00D9FF]" />
              Get in Touch
            </a>
          </div>
        </motion.div>

        {/* Right Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="glass-card p-6 sm:p-8 space-y-5 border-[#00D9FF]/25">
            <h3 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#00D9FF]" />
              Quick Snapshot
            </h3>
            <div className="space-y-4">
              {profile?.aboutHighlights?.map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl bg-[#06152B]/80 border border-white/10"
                >
                  <p className="text-xs font-mono uppercase tracking-wider text-[#00D9FF] mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
