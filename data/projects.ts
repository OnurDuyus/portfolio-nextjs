/**
 * Proje verisi — Projects section'ında kullanılır.
 * Her proje için görsel, başlık, açıklama, teknolojiler ve linkler içerir.
 */

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string; // public/images/ içindeki dosya adı veya harici URL
  techStack: string[];
  demoUrl: string;
  githubUrl: string;
  featured: boolean;
  category: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Ticaret Platformu',
    description: 'Tam kapsamlı modern e-ticaret uygulaması. Ürün yönetimi, sepet ve ödeme sistemi.',
    longDescription:
      'Next.js App Router ile geliştirilmiş, Stripe ödeme entegrasyonu bulunan modern bir e-ticaret platformu. Server Components ve streaming ile optimize edilmiş performans, Prisma ORM ile güçlü veri yönetimi.',
    image: 'https://picsum.photos/seed/ecommerce/600/400',
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'TailwindCSS'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/kullanici/ecommerce',
    featured: true,
    category: 'Fullstack',
  },
  {
    id: 2,
    title: 'AI Görsel Editörü',
    description: 'Yapay zeka destekli, tarayıcı tabanlı görsel düzenleme aracı.',
    longDescription:
      'OpenAI DALL-E ve Canvas API kullanılarak geliştirilmiş, gerçek zamanlı AI görsel oluşturma ve düzenleme uygulaması. React ile sezgisel bir kullanıcı arayüzü, WebGL ile hızlı render işlemleri.',
    image: 'https://picsum.photos/seed/ai-editor/600/400',
    techStack: ['React', 'TypeScript', 'OpenAI API', 'Canvas API', 'Framer Motion'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/kullanici/ai-editor',
    featured: true,
    category: 'Frontend',
  },
  {
    id: 3,
    title: 'Proje Yönetim Uygulaması',
    description: 'Drag & drop destekli, takım bazlı görev ve proje yönetim aracı.',
    longDescription:
      'Trello benzeri, sürükle-bırak destekli proje yönetim uygulaması. Real-time güncellemeler için WebSocket entegrasyonu, kapsamlı kullanıcı rolleri ve izin sistemi.',
    image: 'https://picsum.photos/seed/taskmanager/600/400',
    techStack: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'PostgreSQL'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/kullanici/task-manager',
    featured: true,
    category: 'Fullstack',
  },
  {
    id: 4,
    title: 'Hava Durumu Dashboard',
    description: 'Konuma göre gerçek zamanlı hava durumu verileri ve güzel görselleştirmeler.',
    longDescription:
      'OpenWeatherMap API entegrasyonu ile gerçek zamanlı hava durumu bilgisi sunan, 7 günlük tahmin, sıcaklık grafikleri ve animasyonlu hava ikon sistemi bulunan interaktif dashboard.',
    image: 'https://picsum.photos/seed/weather/600/400',
    techStack: ['Next.js', 'TypeScript', 'Chart.js', 'TailwindCSS', 'SWR'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/kullanici/weather-app',
    featured: false,
    category: 'Frontend',
  },
  {
    id: 5,
    title: 'Blog & CMS Sistemi',
    description: 'Markdown destekli, SEO optimize edilmiş kişisel blog platformu.',
    longDescription:
      'MDX ile zengin içerik desteği, syntax highlighting, dark/light tema, RSS feed ve full-text arama özellikleri bulunan modern blog platformu.',
    image: 'https://picsum.photos/seed/blog-cms/600/400',
    techStack: ['Next.js', 'MDX', 'TypeScript', 'TailwindCSS', 'Vercel'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/kullanici/blog',
    featured: false,
    category: 'Frontend',
  },
];
