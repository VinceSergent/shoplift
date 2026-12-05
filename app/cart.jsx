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

export function AddToCart() {
  const [added, setAdded] = useState(0);
  const add = () => {
    const n = read() + 1;
    try { localStorage.setItem(KEY, n); } catch {}
    window.dispatchEvent(new Event('sl-cart'));
    setAdded((a) => a + 1);
  };
  return <button className="btn" onClick={add}>{added ? `Added (${added})` : 'Add to cart'}</button>;
}
