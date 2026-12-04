import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '65vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '160px 24px 96px',
        backgroundColor: '#020617',
        color: '#ffffff',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-urbanist), sans-serif',
          fontSize: '0.85rem',
          fontWeight: 700,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#5773ff',
          marginBottom: '16px',
        }}
      >
        404 — Page Not Found
      </p>
      <h1
        style={{
          fontFamily: 'var(--font-urbanist), sans-serif',
          fontSize: 'clamp(2.4rem, 5vw, 4rem)',
          fontWeight: 600,
          letterSpacing: '-0.03em',
          marginBottom: '18px',
        }}
      >
        This fold doesn&apos;t exist.
      </h1>
      <p
        style={{
          maxWidth: '480px',
          fontSize: '1.05rem',
          lineHeight: 1.6,
          color: 'rgba(255, 255, 255, 0.72)',
          marginBottom: '32px',
        }}
      >
        The page you&apos;re looking for may have moved or never existed. Return home or explore our
        latest work.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '14px 32px',
          borderRadius: '9999px',
          background: 'linear-gradient(135deg, #5773ff 0%, #3b52ff 100%)',
          color: '#ffffff',
          fontFamily: 'var(--font-urbanist), sans-serif',
          fontSize: '0.96rem',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}
