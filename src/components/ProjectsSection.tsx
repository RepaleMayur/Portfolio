import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { ArrowUpRight, Layers, Cpu, Terminal } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { ProjectCoverVisual } from './ProjectCoverVisual';

interface ProjectsSectionProps {
  onViewAllProjects?: () => void;
}

type FilterType = 'ALL' | 'FULL-STACK' | 'AI & AUTOMATION';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onViewAllProjects }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('ALL');

  // Featured 4 curated case studies
  const allFeatured = CASE_STUDIES.filter(p => p.featured);

  // Filter based on active selection
  const filteredProjects = allFeatured.filter(proj => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'FULL-STACK') return proj.filterCategory === 'FULL-STACK / BACKEND';
    if (activeFilter === 'AI & AUTOMATION') return proj.filterCategory === 'AI & AUTOMATION';
    return true;
  });

  const fullStackCount = allFeatured.filter(p => p.filterCategory === 'FULL-STACK / BACKEND').length;
  const aiCount = allFeatured.filter(p => p.filterCategory === 'AI & AUTOMATION').length;

  return (
    <section
      id="projects"
      className="bg-[#09090B] text-[#D7E2EA] relative z-10 pt-24 pb-28 px-6 sm:px-10 md:px-16 section-deferred"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Header with Category Filtering Tabs */}
        <FadeIn delay={0.05} y={15} className="mb-14 sm:mb-20">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-b border-white/10 pb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-purple-400 font-bold block mb-1">
                CURATED WORK
              </span>
              <h2 className="font-mono text-xl sm:text-2xl uppercase tracking-wider text-white font-black">
                SELECTED CASE STUDIES
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap font-mono text-[10px] sm:text-xs">
              <button
                onClick={() => setActiveFilter('ALL')}
                className={`px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeFilter === 'ALL'
                    ? 'border-purple-500/50 bg-white/10 text-white font-bold'
                    : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80'
                }`}
              >
                ALL ({allFeatured.length})
              </button>

              <button
                onClick={() => setActiveFilter('FULL-STACK')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeFilter === 'FULL-STACK'
                    ? 'border-purple-500/50 bg-white/10 text-white font-bold'
                    : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80'
                }`}
              >
                <Layers className="w-3 h-3 text-purple-400" />
                <span>FULL-STACK ({fullStackCount})</span>
              </button>

              <button
                onClick={() => setActiveFilter('AI & AUTOMATION')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                  activeFilter === 'AI & AUTOMATION'
                    ? 'border-purple-500/50 bg-white/10 text-white font-bold'
                    : 'border-white/10 bg-white/[0.02] text-white/50 hover:text-white/80'
                }`}
              >
                <Cpu className="w-3 h-3 text-sky-400" />
                <span>AI & AUTOMATION ({aiCount})</span>
              </button>
            </div>
          </div>
        </FadeIn>

        {/* Editorial Architectural Case Studies */}
        <div className="space-y-24 sm:space-y-32 md:space-y-36">
          {filteredProjects.map((proj: CaseStudy) => (
            <FadeIn key={proj.id} delay={0.05} y={15}>
              <article className="group relative flex flex-col space-y-6">

                {/* Project Header Row: Number, Title, Category & Action */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 pb-2 border-b border-white/5">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs sm:text-sm text-purple-400 font-bold">
                        {proj.number}
                      </span>
                      <h3 className="font-black text-2xl sm:text-4xl md:text-5xl uppercase tracking-tight text-white group-hover:text-purple-300 transition-colors duration-200">
                        {proj.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] sm:text-xs text-white/50 uppercase tracking-widest block mt-1">
                      {proj.subtitle} · {proj.category}
                    </span>
                  </div>

                  <a
                    href={proj.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-white/80 hover:text-white font-mono text-[11px] uppercase tracking-wider transition-all duration-200 cursor-pointer active:scale-95"
                  >
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-purple-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>

                {/* Architectural Visual Container */}
                <div
                  className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0C0E14] shadow-2xl transition-all duration-500 group-hover:border-purple-500/40 w-full h-[240px] sm:h-[320px] md:h-[370px]"
                >
                  {/* Top Floating Badge */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-[#09090B]/80 backdrop-blur-md border border-white/10 font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/70 font-semibold">
                      ARCHITECTURAL SCHEMATIC
                    </span>
                  </div>

                  {/* Visual Render Component */}
                  <div className="w-full h-full group-hover:scale-[1.01] transition-transform duration-500">
                    <ProjectCoverVisual
                      projectId={proj.id}
                      projectNumber={proj.number}
                      projectTitle={proj.title}
                    />
                  </div>
                </div>

                {/* Structured Engineering Specifications Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 font-mono text-xs sm:text-sm">
                  
                  {/* Left Column (6 cols): Problem & Architecture Solution */}
                  <div className="md:col-span-6 space-y-2">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block">
                      SYSTEM ARCHITECTURE & SCOPE
                    </span>
                    <p className="font-sans text-sm sm:text-base text-white/90 leading-relaxed font-light">
                      {proj.description}
                    </p>
                  </div>

                  {/* Middle Column (3 cols): Key Engineering Deliverables */}
                  <div className="md:col-span-3 space-y-2">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block">
                      ENGINEERING DELIVERABLES
                    </span>
                    <ul className="space-y-1.5 text-[11px] sm:text-xs text-white/80">
                      {proj.built?.map((item, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-1.5">
                          <span className="text-purple-400 font-bold mt-0.5">◆</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Column (3 cols): Production Tech Stack */}
                  <div className="md:col-span-3 space-y-2">
                    <span className="text-[10px] text-white/40 uppercase tracking-widest font-bold block">
                      PRODUCTION STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {proj.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded border border-white/10 bg-white/[0.04] text-white/70 font-mono text-[10px] uppercase tracking-wider"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

              </article>
            </FadeIn>
          ))}
        </div>

        {/* View All Projects CTA */}
        <FadeIn delay={0.05} y={15} className="mt-24 pt-16 border-t border-white/10 text-center">
          <div className="flex flex-col items-center space-y-4">
            <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
              EXPLORE THE COMPLETE ARCHIVE
            </span>
            <button
              onClick={() => {
                if (onViewAllProjects) {
                  onViewAllProjects();
                } else {
                  window.location.hash = '#all-projects';
                }
              }}
              className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-widest text-white hover:text-purple-300 px-8 sm:px-12 py-4 rounded-full border border-white/20 hover:border-purple-500/50 bg-white/5 hover:bg-purple-950/30 transition-all duration-300 shadow-xl hover:scale-[1.02] cursor-pointer active:scale-95"
            >
              <Terminal className="w-4 h-4 text-purple-400" />
              <span className="font-bold">VIEW ALL 13 PROJECTS ↗</span>
            </button>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};
