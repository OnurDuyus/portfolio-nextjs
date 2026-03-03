'use client';

/**
 * Projects Section — Proje kartları grid'i ve detay modalı.
 * Hover'da kart yükselir, tıklandığında modal açılır.
 * Framer Motion ile scroll animasyonu uygulanır.
 */

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { projects } from '@/data/projects';
import type { Project } from '@/data/projects';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const displayedProjects =
    filter === 'featured' ? projects.filter((p) => p.featured) : projects;

  return (
    <>
      <section
        id="projects"
        ref={ref}
        aria-labelledby="projects-heading"
        className="py-24 md:py-32 relative overflow-hidden"
      >
        {/* Arka plan dekorasyon */}
        <div
          className="absolute right-0 bottom-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="section-container relative z-10">
          {/* ── Başlık ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-accent text-sm font-semibold tracking-widest uppercase mb-3 block">
              Portföyüm
            </span>
            <h2 id="projects-heading" className="section-title">
              Projelerim
            </h2>
            <p className="text-light-muted mt-4 max-w-xl mx-auto">
              Geliştirdiğim bazı öne çıkan projeler. Her birine tıklayarak detayları görebilirsiniz.
            </p>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4" aria-hidden="true" />
          </motion.div>

          {/* Filtre butonları */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-center gap-3 mb-12"
            role="group"
            aria-label="Proje filtresi"
          >
            {(['all', 'featured'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200
                  focus:outline-none focus:ring-2 focus:ring-accent
                  ${
                    filter === f
                      ? 'bg-accent text-white shadow-lg shadow-accent/30'
                      : 'bg-dark-card border border-dark-border text-light-muted hover:border-accent/50 hover:text-light'
                  }`}
                aria-pressed={filter === f}
              >
                {f === 'all' ? `Tümü (${projects.length})` : `Öne Çıkan (${projects.filter((p) => p.featured).length})`}
              </button>
            ))}
          </motion.div>

          {/* ── Proje kartları grid ── */}
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            role="list"
            aria-label="Proje listesi"
          >
            {displayedProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isInView={isInView}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </motion.div>

          {/* GitHub linki */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-center mt-12"
          >
            <a
              href="https://github.com/kullanici"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex"
              aria-label="GitHub'da tüm projeleri gör"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub'da Daha Fazlasını Gör
            </a>
          </motion.div>
        </div>
      </section>

      {/* Proje detay modalı */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}

// ─── Proje Kartı Bileşeni ─────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  isInView,
  onClick,
}: {
  project: Project;
  index: number;
  isInView: boolean;
  onClick: () => void;
}) {
  return (
    <motion.article
      role="listitem"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-dark-card border border-dark-border rounded-2xl overflow-hidden
                 cursor-pointer transition-all duration-300 hover:-translate-y-2
                 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/10"
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      tabIndex={0}
      aria-label={`${project.title} projesini görüntüle`}
    >
      {/* Proje görseli */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} proje görseli`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div
          className="absolute inset-0 bg-dark/80 opacity-0 group-hover:opacity-100
                     transition-opacity duration-300 flex items-center justify-center gap-3"
          aria-hidden="true"
        >
          <span
            className="px-4 py-2 bg-accent text-white text-sm font-semibold rounded-full
                       transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
          >
            Detayları Gör
          </span>
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 right-3">
            <span className="px-2.5 py-1 bg-accent text-white text-xs font-bold rounded-full shadow-lg">
              ⭐ Öne Çıkan
            </span>
          </div>
        )}

        {/* Kategori badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 bg-dark/80 backdrop-blur-sm text-light-muted text-xs rounded-full border border-dark-border">
            {project.category}
          </span>
        </div>
      </div>

      {/* Kart içeriği */}
      <div className="p-5">
        <h3 className="text-base sm:text-lg font-bold font-display text-light mb-2 group-hover:text-accent transition-colors duration-200">
          {project.title}
        </h3>
        <p className="text-light-muted text-sm leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech stack etiketleri */}
        <div className="flex flex-wrap gap-1.5 mb-4" aria-label="Teknolojiler">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 bg-dark border border-dark-border rounded-md text-light-subtle text-xs"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2 py-0.5 bg-dark border border-dark-border rounded-md text-light-subtle text-xs">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>

        {/* Linkler */}
        <div className="flex gap-2 mt-auto" onClick={(e) => e.stopPropagation()}>
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg
                       bg-accent/10 border border-accent/20 text-accent text-xs font-semibold
                       hover:bg-accent hover:text-white transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label={`${project.title} canlı demo`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="w-3.5 h-3.5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
            Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg
                       bg-dark border border-dark-border text-light-muted text-xs font-semibold
                       hover:border-accent/50 hover:text-light transition-all duration-200
                       focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label={`${project.title} GitHub kodu`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5"
              aria-hidden="true"
            >
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
