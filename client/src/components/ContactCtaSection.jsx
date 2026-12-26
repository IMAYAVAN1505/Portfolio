import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const ContactCtaSection = ({ profile }) => {
  const cta = profile?.cta || {};

  return (
    <section id="cta" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14 bg-gradient-to-br from-[#091C35] via-[#0D274A] to-[#091C35] border border-[#00D9FF]/35 shadow-neon"
      >
        <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#00D9FF]/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#287BFF]/20 blur-[90px]" />

        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-mono uppercase tracking-wider text-[#00D9FF] bg-[#00D9FF]/10 border border-[#00D9FF]/30">
              {cta.badge || 'Let’s Collaborate'}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              {cta.title || 'Have a project in mind? Let’s build it together.'}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {cta.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-4 shrink-0">
            <a href="#contact" className="btn-neon">
              Start a Conversation
              <ArrowRight className="w-4 h-4" />
            </a>
            {profile?.resumeUrl && (
              <a href={profile.resumeUrl} download className="btn-outline-neon">
                <Download className="w-4 h-4 text-[#00D9FF]" />
                Resume
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactCtaSection;
