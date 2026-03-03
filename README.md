# 🚀 Kişisel Portfolyo Sitesi

Modern, hızlı ve erişilebilir bir kişisel portfolyo web sitesi.  
**Next.js 14 App Router** + **TypeScript** + **TailwindCSS** + **Framer Motion** ile geliştirilmiştir.

![Preview](https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=630&fit=crop)

---

## ✨ Özellikler

- 🌙 **Dark Tema** — Koyu arka plan, beyaz tipografi, turuncu (#ff7a3d) vurgu rengi  
- 📱 **Mobil Öncelikli** — Tüm breakpoint'lerde tam responsive  
- ⚡ **Yüksek Performans** — Next.js Image optimizasyonu, SSG, font optimizasyonu  
- 🎬 **Animasyonlar** — Framer Motion ile smooth scroll animasyonları  
- ♿ **Erişilebilir** — ARIA etiketleri, semantic HTML, keyboard navigasyon  
- 🔍 **SEO Ready** — Meta tags, Open Graph, Twitter Card, sitemap desteği  
- 📝 **İletişim Formu** — Netlify Forms uyumlu, istemci taraflı doğrulama  

---

## 📁 Proje Yapısı

```
portfolio_site/
├── app/
│   ├── globals.css          # Global Tailwind stilleri
│   ├── layout.tsx           # Root layout, SEO meta tags
│   └── page.tsx             # Ana sayfa (section birleşimi)
├── components/
│   ├── Navbar.tsx           # Sticky navbar + hamburger menu
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # Hakkımda section
│   ├── Skills.tsx           # Yetenekler grid
│   ├── Projects.tsx         # Projeler kartları
│   ├── ProjectModal.tsx     # Proje detay modal
│   ├── Contact.tsx          # İletişim formu
│   └── Footer.tsx           # Footer
├── data/
│   ├── skills.ts            # Yetenek verileri
│   └── projects.ts          # Proje verileri
├── public/
│   ├── favicon.ico
│   ├── og-image.png         # Open Graph görseli (1200x630)
│   └── site.webmanifest
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── .eslintrc.json
└── .prettierrc
```

---

## 🛠 Kurulum ve Çalıştırma

### Gereksinimler

- Node.js 18.x veya üzeri
- npm, yarn veya pnpm

### Adımlar

```bash
# 1. Repoyu klonla (veya doğrudan çalıştır)
cd portfolio_site

# 2. Bağımlılıkları yükle
npm install

# 3. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcında `http://localhost:3000` adresini aç.

---

## 📜 Script'ler

| Komut | Açıklama |
|-------|----------|
| `npm run dev` | Geliştirme sunucusunu başlatır (hot reload) |
| `npm run build` | Production için derler |
| `npm run start` | Production build'i çalıştırır |
| `npm run lint` | ESLint kontrolü yapar |
| `npm run format` | Prettier ile tüm dosyaları formatlar |

---

## 🚀 Vercel'e Deploy

### Yöntem 1: Vercel CLI

```bash
# Vercel CLI yükle
npm i -g vercel

# Deploy et
vercel
```

### Yöntem 2: GitHub + Vercel Dashboard

1. Projeyi GitHub'a push'la
2. [vercel.com](https://vercel.com) adresine git
3. **"Add New Project"** → GitHub repoyu seç
4. Framework **Next.js** olarak otomatik algılanır
5. **"Deploy"** butonuna tıkla ✅

### Ortam Değişkenleri (Opsiyonel)

Vercel Dashboard → Settings → Environment Variables:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

---

## 🎨 Kişiselleştirme

### İçerik Değiştirme

| Dosya | Değiştirilecek Yer |
|-------|-------------------|
| `app/layout.tsx` | Site başlığı, açıklama, meta bilgileri |
| `components/Hero.tsx` | İsim, unvan, açıklama, sosyal linkler |
| `components/About.tsx` | Biyografi, istatistikler, uzmanlık |
| `data/skills.ts` | Yetenek listesi ve yüzdeleri |
| `data/projects.ts` | Proje listesi, görseller, linkler |
| `components/Contact.tsx` | Email adresi, sosyal linkler |
| `components/Footer.tsx` | Footer linkler, sosyal medya |

### Renk Değiştirme

`tailwind.config.ts` dosyasında `accent` rengini güncelle:

```ts
colors: {
  accent: {
    DEFAULT: '#ff7a3d', // ← istediğin rengi buraya yaz
    hover: '#ff6020',
    light: '#ff9a6c',
  },
}
```

---

## 📦 Kullanılan Teknolojiler

- **[Next.js 14](https://nextjs.org)** — React framework, App Router
- **[TypeScript](https://typescriptlang.org)** — Tip güvenliği
- **[TailwindCSS](https://tailwindcss.com)** — Utility-first CSS
- **[Framer Motion](https://framer.com/motion)** — Animasyonlar
- **[next/image](https://nextjs.org/docs/app/api-reference/components/image)** — Görsel optimizasyonu
- **[ESLint](https://eslint.org)** + **[Prettier](https://prettier.io)** — Kod kalitesi

---

## 📄 Lisans

MIT © Alex Demir
