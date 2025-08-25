"use client";

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer style={{ 
      padding: '2rem 0', 
      textAlign: 'center', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      position: 'relative',
      zIndex: 1
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <p style={{ 
          color: 'rgba(255,255,255,0.9)', 
          fontSize: '0.875rem',
          textShadow: '0 1px 2px rgba(0,0,0,0.3)'
        }}>
          © {currentYear} Royal Mahal — All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
