import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, FolderGit2 } from 'lucide-react';
import SectionHeader from './SectionHeader';

const ProjectsSection = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <section id="projects" className="section-padding">
      <SectionHeader
        badge="Portfolio"
        title="Recent"
        highlight="Projects"
        subtitle="Production-ready web applications engineered with clean architecture, responsive UI, and scalable APIs."
      />

      {/* Category Filter */}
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

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.article
            key={project._id || project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="glass-card-hover overflow-hidden flex flex-col group"
          >
            {/* Project Image */}
            <div className="relative h-56 sm:h-64 overflow-hidden bg-[#06152B]">
              <img
                src={project.image?.url}
                alt={project.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091C35] via-[#091C35]/20 to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#06152B]/85 backdrop-blur-md border border-[#00D9FF]/40 text-[#00D9FF]">
                {project.category}
              </span>
            </div>

            {/* Project Content */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#00D9FF] transition-colors">
                    {project.title}
                  </h3>
                  <FolderGit2 className="w-5 h-5 text-[#00D9FF] shrink-0 mt-1" />
                </div>
                <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
                  {project.description || project.summary}
                </p>
              </div>

              <div className="space-y-5">
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies?.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#06152B] border border-white/10 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline-neon !px-4 !py-2 text-xs flex-1 justify-center"
                    >
                      <Github className="w-4 h-4 text-[#00D9FF]" />
                      Source Code
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-neon !px-4 !py-2 text-xs flex-1 justify-center"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
