'use client';
import { useEffect, useRef } from 'react';

// Receipt paper that feeds out of a printer slot behind every page.
export default function Paper() {
  const roll = useRef(null);
  useEffect(() => {
    let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pick = (a) => a[Math.floor(r() * a.length)];
    const p = (n, w) => String(n).padStart(w || 2, '0');
    const heads = [['"JetBrains Mono",monospace', 40, 800, '.06em'], ['VT323,monospace', 64, 400, '.04em'], ['Anton,sans-serif', 58, 400, '.02em'], ['"Helvetica Neue",Helvetica,Arial,sans-serif', 52, 700, '-.02em'], ['"JetBrains Mono",monospace', 26, 800, '.5em']];
    const extras = [['BAG FEE', '0.00'], ['RECEIPT PAPER', '0.00'], ['LOSS PREVENTION', 'VOID'], ['SECURITY TAG', 'REMOVED'], ['EXIT DOOR', 'OPEN']];
    const dash = '-'.repeat(90);
    const row = (a, b, cls) => `<div class="row${cls ? ' ' + cls : ''}"><span>${a}</span><span>${b}</span></div>`;
    let html = '';
    for (let i = 0; i < 5; i++) {
      const h = pick(heads), q = 1 + Math.floor(r() * 3);
      let items = row(q + ' x RONIN SKULLY / ' + pick(['RED', 'BLUE']), (45 * q).toFixed(2));
      const e = pick(extras); items += row(e[0], e[1]);
      if (r() < 0.5) { const e2 = pick(extras); if (e2 !== e) items += row(e2[0], e2[1]); }
      const smear = r() < 0.3 ? ' style="text-shadow:3px 0 3px rgba(0,0,0,.35)"' : '';
      html += `<div class="rc"${smear}>
<div class="head" style="font-family:${h[0]};font-size:${h[1]}px;font-weight:${h[2]};letter-spacing:${h[3]}">SHOPLIFT.SHOP</div>
<div class="c" style="margin-top:10px">STORE #0003 · OPEN 24 HRS<br>AISLE 4 · NO QUESTIONS ASKED</div>
<div style="margin-top:14px">${row('12/' + p(1 + Math.floor(r() * 28)) + '/26', p(Math.floor(r() * 5)) + ':' + p(Math.floor(r() * 60)) + ':' + p(Math.floor(r() * 60)) + ' AM')}</div>
${row('REG ' + p(1 + Math.floor(r() * 6)) + ' · CASHIER: NOBODY', '#' + p(Math.floor(r() * 99999), 5))}
<div class="dash">${dash}</div>${items}<div class="dash">${dash}</div>
${row('SUBTOTAL', (45 * q).toFixed(2))}${row('5 FINGER DISCOUNT', '-100%')}${row('TAX', '0.00')}${row('TOTAL', '$0.00', 'big')}
<div style="margin-top:6px">${row('PAID: CASH', '0.00')}</div>${row('CHANGE', '0.00')}
<div class="bar"></div><div class="c" style="letter-spacing:.3em">0${p(Math.floor(r() * 999999999), 9)}7</div>
<div class="c" style="margin-top:14px;font-weight:800">THANK YOU FOR SHOPLIFTING</div>
<div class="c">NO RECEIPT · NO RETURN · COME AGAIN</div>
<div class="dash" style="margin-top:30px;letter-spacing:.2em">✂ ${'- '.repeat(48)}</div></div>`;
    }
    const el = roll.current;
    el.innerHTML = html + html;
    const tune = () => {
      const steps = Math.max(40, Math.round(el.scrollHeight / 2 / 22.5));
      el.style.setProperty('--steps', steps);
      el.style.setProperty('--dur', (steps * 0.3).toFixed(1) + 's');
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(tune);
  }, []);
  return (
    <>
      <svg className="grain" aria-hidden="true">
        <filter id="gr">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#gr)" />
      </svg>
      <div className="paper" aria-hidden="true">
        <div className="slot" />
        <div className="strip"><div className="roll" ref={roll} /></div>
      </div>
    </>
  );
}
