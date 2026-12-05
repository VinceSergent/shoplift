import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="center">
      <div className="card">
        <h1>You got caught</h1>
        <p className="muted" style={{ margin: '0 0 18px' }}>This page doesn&apos;t exist, or it already got lifted.</p>
        <Link href="/" className="btn" style={{ display: 'grid', placeItems: 'center', color: '#fff' }}>Back to the shop</Link>
      </div>
    </main>
  );
}
