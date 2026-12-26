import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { DynamicIcon } from './IconMapper';

const ServicesSection = ({ services = [] }) => {
  return (
    <section id="services" className="section-padding">
      <SectionHeader
        badge="What I Do"
        title="Specialized"
        highlight="Services"
        subtitle="Comprehensive engineering services covering frontend polish, backend resilience, and cloud media workflows."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover p-6 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#00D9FF]/20 to-[#287BFF]/20 border border-[#00D9FF]/35 flex items-center justify-center text-[#00D9FF] shadow-neon-sm">
                <DynamicIcon name={service.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {service.title}
              </h3>
              <p className="text-sm text-slate-300/85 leading-relaxed">
                {service.description}
              </p>
            </div>

            {service.tags?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[#06152B] text-[#00D9FF]/90 border border-[#00D9FF]/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
