import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import './PreorderPopup.css';

// Site-wide "pre-orders are open" popup for the 2027 Kannada meme calendar,
// ported from the Sripada Studios site. The shop lives on sripadastudios.com,
// so both buttons link there (new tab, so visitors don't lose Nearby Studio).
// Shows once per browser session, 2 seconds after the first page load; closes only via the close button
// (or one of the buttons) — clicking outside or pressing Escape does nothing.
// Styled with plain CSS (PreorderPopup.css) so it doesn't depend on Tailwind utilities.

const DELAY_MS = 2000;
const HIDDEN_ON = ['/adminbs'];
const SHOP_URL = 'https://www.sripadastudios.com/calendar';

const product = {
  slug: '2027-kannada-meme-table-top-calendar',
  shortTitle: 'Kannada Meme Calendar',
  year: 2027,
  price: 199,
  mrp: 300,
  image: '/shop/table_top_calendar_2027.webp',
  imageAlt: '2027 Kannada Meme Calendar - Table Top Desk Calendar by Sripada Studios',
};

const PREORDER_URL = `${SHOP_URL}/${product.slug}/preorder`;

const SEEN_KEY = 'nearby-preorder-popup-2027';
let shownThisLoad = false; // fallback when sessionStorage is unavailable
const alreadyShown = () => {
  if (shownThisLoad) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};
const markShown = () => {
  shownThisLoad = true;
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* private mode etc. — in-memory flag still prevents repeats */
  }
};

export default function PreorderPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  const hidden = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (hidden || alreadyShown()) return;
    const t = setTimeout(() => {
      // Never stack a second copy, and only show once per browser session.
      if (alreadyShown() || document.querySelector('.po-dialog')) return;
      markShown();
      setOpen(true);
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, [hidden]);

  // Hard scroll lock while open; also block wheel/touch in case a smooth-scroll lib listens directly.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prev = { html: html.style.overflow, body: body.style.overflow };
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const block = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const opts = { capture: true, passive: false };
    window.addEventListener('wheel', block, opts);
    window.addEventListener('touchmove', block, opts);

    closeRef.current?.focus();

    return () => {
      html.style.overflow = prev.html;
      body.style.overflow = prev.body;
      window.removeEventListener('wheel', block, opts);
      window.removeEventListener('touchmove', block, opts);
    };
  }, [open]);

  if (hidden || !open || typeof document === 'undefined') return null;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const close = () => setOpen(false);

  return createPortal(
    <>
      <div className="po-overlay" aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="po-title"
        aria-describedby="po-desc"
        className="po-dialog"
      >
        <button ref={closeRef} type="button" aria-label="Close" onClick={close} className="po-close">
          <X size={16} strokeWidth={2.5} />
        </button>

        <div className="po-media">
          <img src={product.image} alt={product.imageAlt} width={900} height={1125} />
          <span className="po-badge">Pre-orders open</span>
        </div>

        <div className="po-body">
          <p className="po-eyebrow">Innomme · {product.year}</p>
          <h2 id="po-title" className="po-title">
            {product.year} {product.shortTitle} is here!
          </h2>
          <p id="po-desc" className="po-desc">
            12 of the most celebrated Kannada film memes, one for every month. Reserve yours today.
          </p>

          <div className="po-price">
            <span className="po-price-now">₹{product.price}</span>
            <span className="po-price-mrp">₹{product.mrp}</span>
            <span className="po-price-off">{discount}% OFF</span>
          </div>

          <div className="po-actions">
            <a href={PREORDER_URL} target="_blank" rel="noopener" onClick={close} className="po-btn po-btn-solid">
              Pre-order now
            </a>
            <a href={SHOP_URL} target="_blank" rel="noopener" onClick={close} className="po-btn po-btn-outline">
              View shop
            </a>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
