'use client';
import { useEffect, useState } from 'react';

// Local cart count for the mockup. Swap for a Shopify cart (Storefront API cartCreate / cartLinesAdd) later.
const KEY = 'sl-cart';
const read = () => { try { return +localStorage.getItem(KEY) || 0; } catch { return 0; } };

export function CartCount() {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(read());
    const on = () => setN(read());
    window.addEventListener('sl-cart', on);
    return () => window.removeEventListener('sl-cart', on);
  }, []);
  return <>{n}</>;
}

export function AddToCart({ handle, sizes = [] }) {
  const one = sizes.length === 1;
  const [size, setSize] = useState(one ? sizes[0] : null);
  const [added, setAdded] = useState(0);
  const [nudge, setNudge] = useState(false);
  const add = () => {
    if (!size) { setNudge(true); return; }
    const n = read() + 1;
    try {
      localStorage.setItem(KEY, n);
      const lines = JSON.parse(localStorage.getItem(KEY + '-lines') || '[]');
      lines.push({ handle, size });
      localStorage.setItem(KEY + '-lines', JSON.stringify(lines));
    } catch {}
    window.dispatchEvent(new Event('sl-cart'));
    setAdded((a) => a + 1);
  };
  return (
    <>
      <div className="sizes" role="radiogroup" aria-label="Size">
        {sizes.map((s) => (
          <button key={s} type="button" role="radio" aria-checked={size === s}
            className={'size' + (size === s ? ' on' : '')}
            onClick={() => { setSize(s); setNudge(false); }}>{s}</button>
        ))}
      </div>
      {nudge && <div className="nudge">Pick a size first.</div>}
      <button className="btn" onClick={add}>
        {!size ? 'Select a size' : added ? `Added (${added})` : `Add to cart · ${size}`}
      </button>
    </>
  );
}
