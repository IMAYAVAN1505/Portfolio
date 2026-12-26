import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

const TechStrip = ({ techStrip = [] }) => {
  if (!techStrip.length) return null;

  return (
    <section
      id="tech-strip"
      className="border-y border-white/10 bg-[#091C35]/50 backdrop-blur-md py-6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#00D9FF] mr-2">
            <Cpu className="w-4 h-4" />
            Core Stack
          </span>
          {techStrip.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="px-4 py-2 rounded-xl bg-[#06152B]/80 border border-white/10 hover:border-[#00D9FF]/45 transition-colors flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF]" />
              <span className="text-sm font-medium text-slate-200">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStrip;
