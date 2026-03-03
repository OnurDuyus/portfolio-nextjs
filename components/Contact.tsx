'use client';

/**
 * Contact Section — İletişim formu ve sosyal linkler.
 * Form gönderiminde doğrulama ve başarı/hata mesajı gösterilir.
 * Netlify Forms uyumlu action attribute hazır.
 */

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// ─── Form state tipi ──────────────────────────────────────────────────────────
interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmitState {
  status: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

// ─── Sosyal linkler ───────────────────────────────────────────────────────────
const contactLinks = [
  {
    label: 'Email',
    value: 'mail@example.com',
    href: 'mailto:mail@example.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/alexdemir',
    href: 'https://github.com/alexdemir',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/alexdemir',
    href: 'https://linkedin.com/in/alexdemir',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<FormState>>({});

  // ── Form doğrulama ──────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = 'Ad Soyad alanı zorunludur.';
    if (!form.email.trim()) {
      newErrors.email = 'Email adresi zorunludur.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Geçerli bir email adresi girin.';
    }
    if (!form.message.trim()) newErrors.message = 'Mesaj zorunludur.';
    if (form.message.trim().length < 10) newErrors.message = 'Mesaj en az 10 karakter olmalıdır.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Form gönderimi ──────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitState({ status: 'loading', message: '' });

    try {
      // Netlify Forms — action="/api/contact" veya Netlify endpoint
      // Gerçek kullanımda: fetch('/api/contact', { method: 'POST', body: formData })
      await new Promise((resolve) => setTimeout(resolve, 1500)); // simüle gecikme

      setSubmitState({
        status: 'success',
        message: 'Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağım. 🎉',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.',
      });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 relative overflow-hidden bg-dark-card/20"
    >
      {/* Arka plan dekorasyon */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-full max-w-2xl h-px
                    bg-gradient-to-r from-transparent via-accent/30 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/4 bottom-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        {/* ── Başlık ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold tracking-widest uppercase mb-3 block">
            Birlikte Çalışalım
          </span>
          <h2 id="contact-heading" className="section-title">
            İletişime Geç
          </h2>
          <p className="text-light-muted mt-4 max-w-xl mx-auto">
            Yeni bir proje mi planlıyorsunuz? Bir fikri hayata geçirmek mi istiyorsunuz?
            Mesaj gönderin, konuşalım!
          </p>
          <div className="w-16 h-1 bg-accent rounded-full mx-auto mt-4" aria-hidden="true" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start max-w-6xl mx-auto">
          {/* ── Sol panel: İletişim bilgileri ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold font-display text-light mb-3">
                Hızlı İletişim
              </h3>
              <p className="text-light-muted text-sm leading-relaxed">
                Freelance projeler, iş birlikleri veya sadece merhaba demek için
                aşağıdaki kanallardan ulaşabilirsiniz.
              </p>
            </div>

            {/* İletişim linkleri */}
            <div className="space-y-4" role="list" aria-label="İletişim kanalları">
              {contactLinks.map(({ label, value, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  role="listitem"
                  className="flex items-center gap-4 p-4 rounded-xl bg-dark-card border border-dark-border
                             hover:border-accent/30 transition-all duration-300 group
                             focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label={`${label}: ${value}`}
                >
                  <div
                    className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center
                               text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300 shrink-0"
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-xs text-light-subtle mb-0.5 font-medium">{label}</p>
                    <p className="text-sm text-light font-semibold group-hover:text-accent transition-colors duration-200">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Müsaitlik durumu */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-dark-card border border-green-500/20">
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse-slow shrink-0" aria-hidden="true" />
              <p className="text-sm text-light-muted">
                <span className="text-green-400 font-semibold">Müsait</span> — Yeni projelere açığım!
              </p>
            </div>
          </motion.div>

          {/* ── Sağ panel: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 sm:p-8">
              {/* Başarı / hata mesajı */}
              {submitState.status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl
                             flex items-start gap-3"
                  role="alert"
                >
                  <span className="text-green-400 text-lg shrink-0" aria-hidden="true">✓</span>
                  <p className="text-green-400 text-sm">{submitState.message}</p>
                </motion.div>
              )}

              {submitState.status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl
                             flex items-start gap-3"
                  role="alert"
                >
                  <span className="text-red-400 text-lg shrink-0" aria-hidden="true">✕</span>
                  <p className="text-red-400 text-sm">{submitState.message}</p>
                </motion.div>
              )}

              {/* Form */}
              <form
                onSubmit={handleSubmit}
                noValidate
                name="contact" // Netlify Forms için
                method="POST"
                data-netlify="true"
                aria-label="İletişim formu"
              >
                {/* Netlify için gizli alan */}
                <input type="hidden" name="form-name" value="contact" />

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  {/* Ad Soyad */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-light-muted mb-1.5">
                      Ad Soyad <span className="text-accent" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Adınız Soyadınız"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={`w-full px-4 py-3 bg-dark border rounded-xl text-light text-sm
                        placeholder:text-light-subtle/50 transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50
                        ${errors.name ? 'border-red-500/50' : 'border-dark-border hover:border-dark-muted'}`}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-xs text-red-400" role="alert">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-light-muted mb-1.5">
                      Email <span className="text-accent" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="mail@example.com"
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`w-full px-4 py-3 bg-dark border rounded-xl text-light text-sm
                        placeholder:text-light-subtle/50 transition-all duration-200
                        focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50
                        ${errors.email ? 'border-red-500/50' : 'border-dark-border hover:border-dark-muted'}`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-red-400" role="alert">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Konu */}
                <div className="mb-4">
                  <label htmlFor="subject" className="block text-sm font-medium text-light-muted mb-1.5">
                    Konu
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Proje hakkında, iş birliği..."
                    className="w-full px-4 py-3 bg-dark border border-dark-border rounded-xl text-light text-sm
                      placeholder:text-light-subtle/50 transition-all duration-200
                      hover:border-dark-muted focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50"
                  />
                </div>

                {/* Mesaj */}
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-light-muted mb-1.5">
                    Mesaj <span className="text-accent" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Projeniz veya iş birliği fikriniz hakkında bilgi verin..."
                    rows={5}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full px-4 py-3 bg-dark border rounded-xl text-light text-sm
                      placeholder:text-light-subtle/50 transition-all duration-200 resize-none
                      focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50
                      ${errors.message ? 'border-red-500/50' : 'border-dark-border hover:border-dark-muted'}`}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-400" role="alert">{errors.message}</p>
                  )}
                  <p className="mt-1.5 text-xs text-light-subtle text-right">
                    {form.message.length} karakter
                  </p>
                </div>

                {/* Gönder butonu */}
                <button
                  type="submit"
                  disabled={submitState.status === 'loading'}
                  className="btn-primary w-full justify-center text-base py-4 disabled:opacity-70
                             disabled:cursor-not-allowed disabled:hover:scale-100"
                  aria-label="Mesajı gönder"
                >
                  {submitState.status === 'loading' ? (
                    <>
                      <svg
                        className="animate-spin w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Gönderiliyor...
                    </>
                  ) : (
                    <>
                      Mesaj Gönder
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        className="w-4 h-4"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
