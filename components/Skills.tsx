'use client';

/**
 * Skills Section — Yetenek kartları grid'i.
 * Her kart için ikon, isim, kategori ve progress bar içerir.
 * Scroll'da görünür alana girince stagger animasyonu tetiklenir.
 */

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills, categoryLabels } from '@/data/skills';
import type { Skill } from '@/data/skills';

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const [activeCategory, setActiveCategory] = useState<Skill['category'] | 'all'>('all');

  // Kategorilere göre filtrele
  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  // Mevcut kategorileri çıkar
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className="py-24 md:py-32 relative bg-dark-card/30"
    >
      {/* Arka plan dekorasyon */}
      <div
        className="absolute left-0 top-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none"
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
            Yeteneklerim
          </span>
          <h2 id="skills-heading" className="section-title">
            Teknoloji Stackim
          </h2>
          <p className="text-light-muted mt-4 max-w-xl mx-auto">
            Projelerimde düzenli olarak kullandığım teknolojiler ve araçlar.
          </p>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4" aria-hidden="true" />
        </motion.div>

        {/* ── Kategori filtre butonları ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
          role="group"
          aria-label="Kategori filtresi"
        >
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-accent
              ${
                activeCategory === 'all'
                  ? 'bg-accent text-white shadow-lg shadow-accent/30'
                  : 'bg-dark-card border border-dark-border text-light-muted hover:border-accent/50 hover:text-light'
              }`}
            aria-pressed={activeCategory === 'all'}
          >
            Tümü ({skills.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                focus:outline-none focus:ring-2 focus:ring-accent
                ${
                  activeCategory === cat
                    ? 'bg-accent text-white shadow-lg shadow-accent/30'
                    : 'bg-dark-card border border-dark-border text-light-muted hover:border-accent/50 hover:text-light'
                }`}
              aria-pressed={activeCategory === cat}
            >
              {categoryLabels[cat]} ({skills.filter((s) => s.category === cat).length})
            </button>
          ))}
        </motion.div>

        {/* ── Yetenek kartları grid ── */}
        <motion.div
          key={activeCategory} // Filtre değişince yeniden animate et
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          role="list"
          aria-label="Yetenek listesi"
        >
          {filteredSkills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} variants={cardVariants} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Yetenek Kartı Bileşeni ───────────────────────────────────────────────────
function SkillCard({
  skill,
  variants,
}: {
  skill: Skill;
  variants: Parameters<typeof motion.div>[0]['variants'];
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={variants}
      role="listitem"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col items-center p-4 rounded-2xl bg-dark-card border border-dark-border
                 cursor-default transition-all duration-300 hover:border-accent/40 hover:-translate-y-1
                 hover:shadow-xl hover:shadow-accent/10"
      aria-label={`${skill.name} - %${skill.level} yeterlilik`}
    >
      {/* İkon */}
      <span
        className="text-3xl mb-3 transition-transform duration-300 group-hover:scale-110"
        aria-hidden="true"
      >
        {skill.icon}
      </span>

      {/* İsim */}
      <span className="text-xs sm:text-sm font-semibold text-light text-center leading-tight">
        {skill.name}
      </span>

      {/* Progress bar */}
      <div className="w-full mt-3" aria-hidden="true">
        <div className="h-1 bg-dark-border rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: skill.color === '#ffffff' ? '#ff7a3d' : skill.color }}
            initial={{ width: 0 }}
            animate={{ width: isHovered ? `${skill.level}%` : '30%' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="text-xs text-light-subtle text-center mt-1"
        >
          %{skill.level}
        </motion.p>
      </div>

      {/* Hover glow efekti */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${skill.color === '#ffffff' ? 'rgba(255,122,61,0.08)' : `${skill.color}12`} 0%, transparent 70%)`,
        }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
