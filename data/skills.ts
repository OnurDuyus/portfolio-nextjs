/**
 * Yetenekler verisi — Skills section'ında kullanılır.
 * Her yetenek için ikon, isim, kategori ve yüzde bilgisi içerir.
 */

export interface Skill {
  id: number;
  name: string;
  icon: string; // SVG path veya emoji
  category: 'frontend' | 'styling' | 'tooling' | 'backend';
  level: number; // 0-100 arası yeterlilik yüzdesi
  color: string; // Kart vurgu rengi
}

export const skills: Skill[] = [
  // ─── Frontend ────────────────────────────────────────────────────────────────
  {
    id: 1,
    name: 'HTML5',
    icon: '🌐',
    category: 'frontend',
    level: 95,
    color: '#e34c26',
  },
  {
    id: 2,
    name: 'CSS3',
    icon: '🎨',
    category: 'frontend',
    level: 92,
    color: '#264de4',
  },
  {
    id: 3,
    name: 'JavaScript',
    icon: '⚡',
    category: 'frontend',
    level: 90,
    color: '#f7df1e',
  },
  {
    id: 4,
    name: 'TypeScript',
    icon: '🔷',
    category: 'frontend',
    level: 85,
    color: '#3178c6',
  },
  {
    id: 5,
    name: 'React',
    icon: '⚛️',
    category: 'frontend',
    level: 88,
    color: '#61dafb',
  },
  {
    id: 6,
    name: 'Next.js',
    icon: '▲',
    category: 'frontend',
    level: 82,
    color: '#ffffff',
  },
  // ─── Styling ─────────────────────────────────────────────────────────────────
  {
    id: 7,
    name: 'Tailwind CSS',
    icon: '💨',
    category: 'styling',
    level: 90,
    color: '#38bdf8',
  },
  {
    id: 8,
    name: 'Framer Motion',
    icon: '🎬',
    category: 'styling',
    level: 75,
    color: '#ff0055',
  },
  // ─── Tooling ─────────────────────────────────────────────────────────────────
  {
    id: 9,
    name: 'Git & GitHub',
    icon: '🐙',
    category: 'tooling',
    level: 88,
    color: '#f05032',
  },
  {
    id: 10,
    name: 'Figma',
    icon: '🖌️',
    category: 'tooling',
    level: 78,
    color: '#f24e1e',
  },
  {
    id: 11,
    name: 'VS Code',
    icon: '💻',
    category: 'tooling',
    level: 95,
    color: '#007acc',
  },
  {
    id: 12,
    name: 'Vercel',
    icon: '🚀',
    category: 'tooling',
    level: 85,
    color: '#ffffff',
  },
];

// Kategori etiketleri
export const categoryLabels: Record<Skill['category'], string> = {
  frontend: 'Frontend',
  styling: 'Styling & UI',
  tooling: 'Araçlar',
  backend: 'Backend',
};
