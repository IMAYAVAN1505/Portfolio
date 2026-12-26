import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeader from './SectionHeader';

const ExperienceSection = ({ experience = [] }) => {
  return (
    <section id="experience" className="section-padding">
      <SectionHeader
        badge="Career Journey"
        title="Work"
        highlight="Experience"
        subtitle="Building production systems, leading frontend architecture, and delivering scalable APIs."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Timeline Line */}
        <div className="hidden sm:block absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00D9FF] via-[#287BFF]/50 to-transparent" />

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <motion.div
              key={exp._id || `${exp.company}-${exp.role}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative sm:pl-16"
            >
              {/* Timeline Dot */}
              <div className="hidden sm:flex absolute left-2.5 top-7 w-7 h-7 rounded-full bg-[#06152B] border-2 border-[#00D9FF] items-center justify-center shadow-neon-sm">
                <span className="w-2 h-2 rounded-full bg-[#00D9FF]" />
              </div>

              <div className="glass-card-hover p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-display text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-[#00D9FF] font-semibold text-sm sm:text-base mt-1 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      {exp.company}
                      <span className="text-slate-400 font-normal">
                        • {exp.employmentType}
                      </span>
                    </p>
                  </div>

                  <div className="text-xs font-mono text-slate-300 space-y-1 sm:text-right">
                    <div className="flex items-center sm:justify-end gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#00D9FF]" />
                      <span>
                        {exp.startDate} — {exp.endDate}
                      </span>
                    </div>
                    {exp.location && (
                      <div className="flex items-center sm:justify-end gap-1.5 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#00D9FF]" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>

                {exp.responsibilities?.length > 0 && (
                  <ul className="space-y-2">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#06152B] border border-white/10 text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
