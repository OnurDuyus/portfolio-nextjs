/**
 * Ana Sayfa — Tüm section'ları bir araya getirir.
 * Tek sayfa (one-page) yapısını oluşturur.
 */
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      {/* Sabit üst navigasyon */}
      <Navbar />

      {/* Ana içerik — erişilebilirlik için id */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Hakkımda Section */}
        <About />

        {/* 3. Yetenekler Section */}
        <Skills />

        {/* 4. Projeler Section */}
        <Projects />

        {/* 5. İletişim Section */}
        <Contact />
      </main>

      {/* Alt bilgi */}
      <Footer />
    </>
  );
}
