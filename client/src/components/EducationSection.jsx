import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import SectionHeader from './SectionHeader';

const EducationSection = ({ education = [] }) => {
  return (
    <section id="education" className="section-padding">
      <SectionHeader
        badge="Academic Background"
        title="Education &"
        highlight="Foundations"
        subtitle="Strong computer science fundamentals paired with continuous full-stack specialization."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {education.map((edu, index) => (
          <motion.div
            key={edu._id || edu.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="glass-card-hover p-6 sm:p-8 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/15 border border-[#00D9FF]/35 flex items-center justify-center text-[#00D9FF] shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                {edu.gpa && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#00D9FF]/10 border border-[#00D9FF]/35 text-[#00D9FF]">
                    <Award className="w-3.5 h-3.5" />
                    {edu.gpa}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {edu.degree}
                </h3>
                <p className="text-[#00D9FF] font-medium text-sm sm:text-base mt-1">
                  {edu.institution}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-xs text-slate-300 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#00D9FF]" />
                  {edu.startYear} — {edu.endYear}
                </span>
                {edu.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#00D9FF]" />
                    {edu.location}
                  </span>
                )}
              </div>

              {edu.description && (
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  {edu.description}
                </p>
              )}
            </div>

            {edu.highlights?.length > 0 && (
              <ul className="space-y-2 pt-4 border-t border-white/10">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;
