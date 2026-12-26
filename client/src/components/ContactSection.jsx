import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { submitContactForm } from '../services/api';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ContactSection = ({ profile }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // honeypot field for spam protection
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const formStartedAt = useRef(Date.now());

  const validate = () => {
    const nextErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.subject.trim().length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', text: '' });

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await submitContactForm({
        ...formData,
        formStartedAt: formStartedAt.current,
      });

      setStatus({
        type: 'success',
        text: response.message || 'Your message has been sent successfully!',
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
      });
      formStartedAt.current = Date.now();
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors) {
        setErrors(apiErrors);
      }
      setStatus({
        type: 'error',
        text:
          err.response?.data?.message ||
          'Something went wrong while sending your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <SectionHeader
        badge="Contact"
        title="Get In"
        highlight="Touch"
        subtitle="Have a question, project proposal, or role in mind? Send a message directly to my inbox."
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 glass-card p-6 sm:p-8 space-y-6"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              Contact Information
            </h3>
            <p className="text-slate-300/85 text-sm mt-2 leading-relaxed">
              I typically respond within 24 hours. All messages submitted here are
              validated and stored securely in MongoDB.
            </p>
          </div>

          <div className="space-y-4">
            {profile?.email && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#06152B]/80 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/15 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-white hover:text-[#00D9FF] transition-colors"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
            )}

            {profile?.phone && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#06152B]/80 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/15 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">Phone</p>
                  <p className="text-sm font-medium text-white">{profile.phone}</p>
                </div>
              </div>
            )}

            {profile?.location && (
              <div className="flex items-center gap-4 p-4 rounded-xl bg-[#06152B]/80 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#00D9FF]/15 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-slate-400">Location</p>
                  <p className="text-sm font-medium text-white">{profile.location}</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-5"
        >
          {/* Honeypot field hidden from real users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-2">
                Your Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-[#06152B] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00D9FF] transition-colors"
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-2">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#06152B] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00D9FF] transition-colors"
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-2">
              Subject *
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Project Inquiry / Full-Stack Role"
              className="w-full px-4 py-3 rounded-xl bg-[#06152B] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00D9FF] transition-colors"
            />
            {errors.subject && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project, timeline, or opportunity..."
              className="w-full px-4 py-3 rounded-xl bg-[#06152B] border border-white/10 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00D9FF] transition-colors resize-none"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
            )}
          </div>

          {status.text && (
            <div
              className={`p-4 rounded-xl flex items-start gap-3 text-sm ${
                status.type === 'success'
                  ? 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-300'
                  : 'bg-rose-500/15 border border-rose-500/35 text-rose-300'
              }`}
            >
              {status.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <span>{status.text}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-neon w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
