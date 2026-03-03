/**
 * Preview sayfası — Hero tasarımının temiz, 16:9 ekran görüntüsü için.
 * Hiçbir link, iletişim bilgisi veya dış yönlendirme içermez.
 * /preview adresini tam ekran (1920×1080) açıp screenshot alabilirsiniz.
 */

export default function PreviewPage() {
  return (
    <div
      className="relative w-full overflow-hidden bg-[#0a0a0a]"
      style={{ minHeight: '100vh', fontFamily: "'Inter', 'Poppins', sans-serif" }}
    >
      {/* ── Arka plan: Grid pattern ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,122,61,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,122,61,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* ── Arka plan: Radial glow merkez ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(255,122,61,0.13) 0%, transparent 70%)',
        }}
      />

      {/* ── Arka plan: Sol alt blur ── */}
      <div
        className="absolute"
        style={{
          bottom: '10%',
          left: '8%',
          width: 420,
          height: 420,
          background: 'rgba(255,122,61,0.07)',
          borderRadius: '50%',
          filter: 'blur(80px)',
        }}
      />

      {/* ── Arka plan: Sağ üst blur ── */}
      <div
        className="absolute"
        style={{
          top: '8%',
          right: '10%',
          width: 320,
          height: 320,
          background: 'rgba(255,122,61,0.06)',
          borderRadius: '50%',
          filter: 'blur(60px)',
        }}
      />

      {/* ── İçerik ── */}
      <div
        className="relative flex flex-col items-center justify-center text-center"
        style={{ minHeight: '100vh', padding: '0 5%' }}
      >
        {/* Üst rozet */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 20px',
            background: 'rgba(255,122,61,0.1)',
            border: '1px solid rgba(255,122,61,0.25)',
            borderRadius: 999,
            marginBottom: 36,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              background: '#ff7a3d',
              borderRadius: '50%',
              display: 'block',
            }}
          />
          <span
            style={{
              color: '#ff7a3d',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Frontend Developer
          </span>
        </div>

        {/* Ana başlık */}
        <h1
          style={{
            margin: 0,
            lineHeight: 1.05,
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        >
          <span
            style={{
              display: 'block',
              fontSize: 'clamp(42px, 7vw, 96px)',
              color: '#ffffff',
              marginBottom: 8,
            }}
          >
            Merhaba, ben
          </span>
          <span
            style={{
              display: 'block',
              fontSize: 'clamp(48px, 8.5vw, 112px)',
              background: 'linear-gradient(135deg, #ff7a3d 0%, #ff9a6c 60%, #ffb899 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Alex Demir
          </span>
        </h1>

        {/* Ayraç çizgisi */}
        <div
          style={{
            width: 64,
            height: 3,
            background: 'linear-gradient(90deg, #ff7a3d, transparent)',
            borderRadius: 999,
            margin: '28px auto',
          }}
        />

        {/* Alt unvan */}
        <p
          style={{
            margin: 0,
            fontSize: 'clamp(20px, 2.8vw, 36px)',
            fontWeight: 500,
            color: '#a0a0a0',
            fontFamily: "'Poppins', sans-serif",
            letterSpacing: '0.01em',
          }}
        >
          Frontend Developer{' '}
          <span style={{ color: '#ff7a3d', fontWeight: 700 }}>&</span>{' '}
          UI Enthusiast
        </p>
      </div>
    </div>
  );
}
