import Link from 'next/link';
import { products } from '../lib/products';

export default function Home() {
  return (
    <main className="scatter">
      {products.map((p) => (
        <Link key={p.handle} href={`/${p.handle}`} className="shot" style={{ '--w': p.spot.width, '--mt': p.spot.marginTop, '--ml': p.spot.marginLeft }}>
          <img src={p.image} alt={p.alt} />
          <span className="tag" style={{ textAlign: 'center' }}>
            {p.title}<br /><span className="muted">{p.price}</span>
          </span>
        </Link>
      ))}
    </main>
  );
}
