'use client';

/**
 * About Section — Kişisel biyografi ve uzmanlık alanları.
 * Scroll ile görünür alana girince Framer Motion animasyonu tetiklenir.
 */

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

// ─── Uzmanlık maddeleri ───────────────────────────────────────────────────────
const expertiseItems = [
  {
    icon: '⚛️',
    title: 'React & Next.js',
    description: 'Modern React ekosistemi ile SPA, SSR ve SSG mimarileri geliştiriyorum.',
  },
  {
    icon: '🎨',
    title: 'UI/UX Tasarım',
    description: 'Figma ile prototip oluşturup kullanıcı odaklı, estetik arayüzler tasarlıyorum.',
  },
  {
    icon: '⚡',
    title: 'Performans & SEO',
    description: 'Core Web Vitals optimizasyonu, SEO best practices ve erişilebilirlik standartları.',
  },
];

// ─── İstatistikler ────────────────────────────────────────────────────────────
const stats = [
  { value: '3+', label: 'Yıl Deneyim' },
  { value: '25+', label: 'Tamamlanan Proje' },
  { value: '10+', label: 'Mutlu Müşteri' },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className="py-24 md:py-32 relative overflow-hidden"
    >
      {/* Arka plan dekorasyon */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96
                    bg-accent/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* ── Başlık ── */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase mb-3 block">
              Tanışalım
            </span>
            <h2 id="about-heading" className="section-title">
              Hakkımda
            </h2>
            <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4" aria-hidden="true" />
          </motion.div>

          {/* ── Ana içerik ── */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Görsel tarafı */}
            <motion.div variants={itemVariants} className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Arka plan dekorasyon kutusu */}
                <div
                  className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-transparent
                               rounded-3xl blur-xl"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-4 -right-4 w-full h-full border-2 border-accent/30
                               rounded-2xl"
                  aria-hidden="true"
                />
                {/* Profil görseli */}
                <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden border border-dark-border">
                  <Image
                    src="https://picsum.photos/id/1005/400/500"
                    alt="Alex Demir - Frontend Developer"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 288px, 320px"
                    priority
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Yüzen badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  className="absolute -top-4 -left-6 glass border border-dark-border rounded-xl
                             px-4 py-2 flex items-center gap-2 shadow-xl"
                >
                  <span className="text-lg" aria-hidden="true">☕</span>
                  <div>
                    <p className="text-xs text-light-subtle">Bu gece</p>
                    <p className="text-sm font-semibold text-light">Kod yazıyorum</p>
                  </div>
                </motion.div>

                {/* Yüzen deneyim badge */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut', delay: 1.5 }}
                  className="absolute -bottom-6 -right-6 glass border border-dark-border rounded-xl
                             px-4 py-3 text-center shadow-xl"
                >
                  <p className="text-2xl font-bold text-gradient font-display">3+</p>
                  <p className="text-xs text-light-subtle">Yıl Deneyim</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Metin tarafı */}
            <motion.div variants={itemVariants} className="space-y-6">
              {/* Biyografi */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-light font-display">
                  Merhaba! 👋 Ben Alex Demir
                </h3>
                <p className="text-light-muted leading-relaxed">
                  İstanbul merkezli bir{' '}
                  <strong className="text-light">Frontend Developer</strong>'ım.
                  3+ yıldır kullanıcı deneyimini ön plana alan, performanslı ve erişilebilir
                  web uygulamaları geliştiriyorum.
                </p>
                <p className="text-light-muted leading-relaxed">
                  Temiz kod yazmayı, component tabanlı mimarileri ve modern web standartlarını
                  benimsiyorum. Bir ürünün hem <strong className="text-light">işlevsel</strong> hem
                  de <strong className="text-light">estetik</strong> olmasının eşit derecede önemli
                  olduğuna inanıyorum.
                </p>
                <p className="text-light-muted leading-relaxed">
                  Boş zamanlarımda açık kaynak projelere katkıda bulunuyor, teknoloji blogları
                  okuyor ve kahve içerek yeni şeyler öğreniyorum. ☕
                </p>
              </div>

              {/* İstatistikler */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-dark-border">
                {stats.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-gradient font-display">
                      {value}
                    </p>
                    <p className="text-xs sm:text-sm text-light-subtle mt-1">{label}</p>
                  </div>
                ))}
              </div>

              {/* Uzmanlık maddeleri */}
              <div className="space-y-3">
                {expertiseItems.map(({ icon, title, description }) => (
                  <div
                    key={title}
                    className="flex gap-4 p-4 rounded-xl bg-dark-card border border-dark-border
                               hover:border-accent/30 transition-colors duration-300 group"
                  >
                    <span
                      className="text-2xl shrink-0 group-hover:scale-110 transition-transform duration-200"
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <div>
                      <h4 className="font-semibold text-light text-sm mb-1">{title}</h4>
                      <p className="text-light-subtle text-xs leading-relaxed">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
