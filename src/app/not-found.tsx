import Link from 'next/link'

export default function RootNotFound() {
  return (
    <div
      style={{
        margin: 0,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
        color: '#1a1a2e',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
      }}
    >
      <div>
        <p style={{ letterSpacing: '0.16em', fontSize: 14, color: '#3083ef', fontWeight: 500 }}>
          404
        </p>
        <h1 style={{ fontSize: 40, margin: '12px 0' }}>Page not found</h1>
        <Link href="/" style={{ color: '#0872fc', textDecoration: 'underline' }}>
          Go home
        </Link>
      </div>
    </div>
  )
}
