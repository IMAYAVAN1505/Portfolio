import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';

const TestimonialsSection = ({ testimonials = [] }) => {
  return (
    <section id="testimonials" className="section-padding">
      <SectionHeader
        badge="Social Proof"
        title="Client &"
        highlight="Team Testimonials"
        subtitle="Feedback from engineering leaders, founders, and product managers I have collaborated with."
      />

      <div className="grid md:grid-cols-3 gap-7">
        {testimonials.map((item, index) => (
          <motion.div
            key={item._id || item.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover p-6 sm:p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Quote className="w-8 h-8 text-[#00D9FF]/60" />
                <div className="flex items-center gap-1">
                  {Array.from({ length: item.rating || 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#00D9FF] text-[#00D9FF]"
                    />
                  ))}
                </div>
              </div>
              <p className="text-slate-200/95 text-sm sm:text-base leading-relaxed italic">
                &ldquo;{item.quote}&rdquo;
              </p>
            </div>

            <div className="flex items-center gap-3.5 pt-4 border-t border-white/10">
              {item.avatar?.url && (
                <img
                  src={item.avatar.url}
                  alt={item.name}
                  loading="lazy"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#00D9FF]/50"
                />
              )}
              <div>
                <h4 className="font-display font-bold text-white text-sm sm:text-base">
                  {item.name}
                </h4>
                <p className="text-xs text-slate-300">
                  {item.role},{' '}
                  <span className="text-[#00D9FF] font-medium">{item.company}</span>
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
