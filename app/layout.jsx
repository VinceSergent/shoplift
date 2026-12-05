import './globals.css';
import Link from 'next/link';
import Paper from './Paper';
import { CartCount } from './cart';

export const metadata = {
  title: 'Shoplift.shop',
  description: 'Shoplift.shop streetwear'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=VT323&family=JetBrains+Mono:wght@400;800&family=Anton&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Paper />
        <header>
          <Link href="/" className="logo" aria-label="Shoplift.shop home">
            SHOP<span className="lift">LIFT</span>.shop
          </Link>
          <nav>
            <a href="#info">Info</a>
            <Link href="/receipt">Cart (<CartCount />)</Link>
          </nav>
        </header>
        {children}
        <footer id="info">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }} className="tag">
            <a href="#info">Shipping</a>
            <a href="#info">Contact</a>
            <a href="#info">Instagram</a>
          </div>
          <span className="tag">© 2026 Shoplift.shop</span>
        </footer>
      </body>
    </html>
  );
}
