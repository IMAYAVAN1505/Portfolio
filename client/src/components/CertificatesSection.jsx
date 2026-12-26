import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import SectionHeader from './SectionHeader';

const CertificatesSection = ({ certificates = [] }) => {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certificates" className="section-padding">
      <SectionHeader
        badge="Credentials"
        title="Verified"
        highlight="Certificates"
        subtitle="Industry-recognized certifications validating database, frontend, and cloud engineering skills."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert._id || cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover overflow-hidden flex flex-col group"
          >
            {/* Certificate Image */}
            <div
              onClick={() => setPreviewCert(cert)}
              className="relative h-48 overflow-hidden bg-[#06152B] cursor-pointer"
            >
              <img
                src={cert.image?.url}
                alt={cert.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#06152B]/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#091C35]/90 border border-[#00D9FF]/50 text-xs font-semibold text-white shadow-neon-sm">
                  <Eye className="w-4 h-4 text-[#00D9FF]" />
                  Preview Certificate
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-[#00D9FF]">
                  <span>{cert.issuer}</span>
                  <span>{cert.issueDate}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {cert.title}
                </h3>
                {cert.credentialId && (
                  <p className="text-xs font-mono text-slate-400">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>

              <div className="space-y-4">
                {cert.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#06152B] border border-white/10 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="btn-outline-neon !px-3.5 !py-2 text-xs flex-1 justify-center"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#00D9FF]" />
                    Preview
                  </button>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-neon !px-3.5 !py-2 text-xs flex-1 justify-center"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Verify
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-50 bg-[#06152B]/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card max-w-3xl w-full overflow-hidden border-[#00D9FF]/40 shadow-neon"
            >
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Award className="w-5 h-5 text-[#00D9FF]" />
                  <div>
                    <h4 className="font-display font-bold text-white text-base sm:text-lg">
                      {previewCert.title}
                    </h4>
                    <p className="text-xs font-mono text-slate-300">
                      {previewCert.issuer} • {previewCert.issueDate}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 rounded-lg bg-[#06152B] border border-white/10 text-slate-300 hover:text-white hover:border-[#00D9FF]/50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 bg-[#06152B]">
                <img
                  src={previewCert.image?.url}
                  alt={previewCert.title}
                  className="w-full max-h-[70vh] object-contain rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CertificatesSection;
