import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { DynamicIcon } from './IconMapper';

const SkillsSection = ({ skills = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ['All', ...unique];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="section-padding">
      <SectionHeader
        badge="Capabilities"
        title="Technical"
        highlight="Skills"
        subtitle="Proficient across the modern MERN stack, cloud media pipelines, and developer tooling."
      />

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-12">
        {categories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                active
                  ? 'bg-gradient-to-r from-[#00D9FF] to-[#287BFF] text-[#06152B] font-semibold shadow-neon-sm'
                  : 'bg-[#091C35] text-slate-300 border border-white/10 hover:border-[#00D9FF]/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Animated Skill Progress Bars */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredSkills.map((skill, index) => (
          <motion.div
            key={skill._id || skill.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.04 }}
            className="glass-card p-5 sm:p-6 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF]">
                  <DynamicIcon name={skill.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base">
                    {skill.name}
                  </h3>
                  <span className="text-xs font-mono text-slate-400">
                    {skill.category}
                  </span>
                </div>
              </div>
              <span className="font-mono text-sm font-bold text-[#00D9FF]">
                {skill.proficiency}%
              </span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-[#06152B] border border-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.proficiency}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-[#00D9FF] to-[#287BFF] shadow-neon-sm"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
