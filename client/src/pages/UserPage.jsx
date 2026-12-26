import { useState, useEffect, useCallback } from 'react';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import { fetchPortfolioData } from '../services/api';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import TechStrip from '../components/TechStrip';
import ProjectsSection from '../components/ProjectsSection';
import ServicesSection from '../components/ServicesSection';
import StatsSection from '../components/StatsSection';
import ProcessSection from '../components/ProcessSection';
import AboutSection from '../components/AboutSection';
import EducationSection from '../components/EducationSection';
import SkillsSection from '../components/SkillsSection';
import ExperienceSection from '../components/ExperienceSection';
import CertificatesSection from '../components/CertificatesSection';
import AchievementsSection from '../components/AchievementsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import ContactCtaSection from '../components/ContactCtaSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

const TRACKED_SECTIONS = [
  'hero',
  'projects',
  'services',
  'about',
  'skills',
  'experience',
  'certificates',
  'contact',
];

const UserPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('hero');

  const loadPortfolio = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const portfolioData = await fetchPortfolioData();
      setData(portfolioData);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load portfolio data from the server. Please ensure the backend and MongoDB are running.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPortfolio();
  }, [loadPortfolio]);

  useEffect(() => {
    if (!data) return undefined;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'hero';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#06152B] flex flex-col items-center justify-center gap-4 px-4">
        <div className="w-14 h-14 rounded-2xl bg-[#091C35] border border-[#00D9FF]/40 flex items-center justify-center shadow-neon">
          <Loader2 className="w-7 h-7 text-[#00D9FF] animate-spin" />
        </div>
        <p className="font-mono text-sm text-slate-300">
          Loading portfolio from MongoDB...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#06152B] flex items-center justify-center px-4">
        <div className="glass-card max-w-md w-full p-8 text-center space-y-5 border-rose-500/30">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-xl font-bold text-white">
              Connection Error
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">{error}</p>
          </div>
          <button type="button" onClick={loadPortfolio} className="btn-neon w-full justify-center">
            <RefreshCw className="w-4 h-4" />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#06152B] text-white">
      <Navbar profile={data.profile} activeSection={activeSection} />

      <main>
        <HeroSection profile={data.profile} />
        <TechStrip techStrip={data.profile?.techStrip} />
        <ProjectsSection projects={data.projects} />
        <ServicesSection services={data.profile?.services} />
        <StatsSection stats={data.profile?.stats} />
        <ProcessSection processSteps={data.profile?.processSteps} />
        <AboutSection profile={data.profile} />
        <EducationSection education={data.education} />
        <SkillsSection skills={data.skills} />
        <ExperienceSection experience={data.experience} />
        <CertificatesSection certificates={data.certificates} />
        <AchievementsSection achievements={data.achievements} />
        <TestimonialsSection testimonials={data.testimonials} />
        <FaqSection faqs={data.profile?.faqs} />
        <ContactCtaSection profile={data.profile} />
        <ContactSection profile={data.profile} />
      </main>

      <Footer profile={data.profile} />
      <BackToTop />
    </div>
  );
};

export default UserPage;
