import { notFound } from 'next/navigation';
import { products, getProduct } from '../../lib/products';
import { AddToCart } from '../cart';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ handle: p.handle }));
}
export async function generateMetadata({ params }) {
  const { handle } = await params;
  const p = getProduct(handle);
  return { title: p ? `${p.title} · Shoplift.shop` : 'Shoplift.shop' };
}

export default async function ProductPage({ params }) {
  const { handle } = await params;
  const p = getProduct(handle);
  if (!p) notFound();
  return (
    <main className="pdp">
      <img src={p.image} alt={p.alt} />
      <div className="info">
        <div><h1>{p.title}</h1><div className="muted">{p.price}</div></div>
        <div className="muted">{p.color}</div>
        <AddToCart handle={p.handle} sizes={p.sizes} />
        <p style={{ margin: 0, color: '#555' }}>{p.description}</p>
        <p style={{ margin: 0, color: '#999' }}>Mockup: price is a placeholder, checkout not connected yet.</p>
      </div>
    </main>
  );
}
