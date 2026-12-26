import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { DynamicIcon } from './IconMapper';

const ProcessSection = ({ processSteps = [] }) => {
  return (
    <section id="process" className="section-padding">
      <SectionHeader
        badge="Workflow"
        title="My"
        highlight="Process"
        subtitle="A structured, transparent engineering workflow that turns concepts into reliable production software."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {processSteps.map((step, index) => (
          <motion.div
            key={step.stepNumber}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover p-6 relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-11 h-11 rounded-xl bg-[#00D9FF]/15 border border-[#00D9FF]/35 flex items-center justify-center text-[#00D9FF]">
                <DynamicIcon name={step.icon} className="w-5 h-5" />
              </div>
              <span className="font-mono text-2xl font-bold text-[#00D9FF]/35">
                {step.stepNumber}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-white mb-2.5">
              {step.title}
            </h3>
            <p className="text-sm text-slate-300/85 leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
