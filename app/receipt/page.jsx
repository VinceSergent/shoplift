import Link from 'next/link';

export const metadata = { title: 'Receipt · Shoplift.shop' };

export default function Receipt() {
  return (
    <main className="center">
      <div className="card">
        <h1>You got away with it</h1>
        <div className="muted">Sample order confirmation for the mockup.</div>
        <div className="slip">
          <div style={{ textAlign: 'center', fontWeight: 800 }}>SHOPLIFT.SHOP · STORE #0003</div>
          <div style={{ textAlign: 'center' }}>ORDER #SL-000117</div>
          <div>----------------------------</div>
          <div className="row"><span>1x RONIN SKULLY / RED</span><span>$45.00</span></div>
          <div className="row"><span>SHIPPING</span><span>$6.00</span></div>
          <div>----------------------------</div>
          <div className="row" style={{ fontWeight: 800 }}><span>TOTAL</span><span>$51.00</span></div>
          <div style={{ textAlign: 'center', marginTop: 10, fontWeight: 800 }}>THANK YOU FOR SHOPLIFTING</div>
        </div>
        <Link href="/" className="btn" style={{ display: 'grid', placeItems: 'center', color: '#fff' }}>Keep shopping</Link>
      </div>
    </main>
  );
}
