import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { DynamicIcon } from './IconMapper';

const AchievementsSection = ({ achievements = [] }) => {
  return (
    <section id="achievements" className="section-padding">
      <SectionHeader
        badge="Milestones"
        title="Key"
        highlight="Achievements"
        subtitle="Recognition from hackathons, open-source communities, and production engineering teams."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((item, index) => (
          <motion.div
            key={item._id || item.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover p-6 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#287BFF]/20 border border-[#00D9FF]/35 flex items-center justify-center text-[#00D9FF]">
                  <DynamicIcon name={item.icon} className="w-5 h-5" />
                </div>
                {item.metric && (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF]">
                    {item.metric}
                  </span>
                )}
              </div>

              <div>
                <p className="text-xs font-mono text-slate-400 mb-1">
                  {item.organization} • {item.date}
                </p>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-sm text-slate-300/85 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-white/10">
              <span className="text-xs font-mono uppercase tracking-wider text-[#00D9FF]/90">
                {item.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;
