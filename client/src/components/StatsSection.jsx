import { motion } from 'framer-motion';
import { DynamicIcon } from './IconMapper';

const StatsSection = ({ stats = [] }) => {
  if (!stats.length) return null;

  return (
    <section id="statistics" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="glass-card p-6 sm:p-10 bg-gradient-to-r from-[#091C35]/95 via-[#0B2344]/90 to-[#091C35]/95 border-[#00D9FF]/25">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col items-center text-center space-y-2"
            >
              <div className="w-11 h-11 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF] mb-1">
                <DynamicIcon name={stat.icon} className="w-5 h-5" />
              </div>
              <div className="font-display text-3xl sm:text-4xl font-extrabold gradient-text">
                {stat.value}
                {stat.suffix}
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
