# shoplift.shop

Site mockup for Shoplift.shop, built with Next.js and deployed on Vercel.

- `app/page.jsx`: home (the product shot on the rolling receipt background)
- `app/ronin/page.jsx`: Ronin skully product page
- `app/receipt/page.jsx`: order confirmation
- `app/not-found.jsx`: "You got caught" 404
- `app/Paper.jsx`: the receipt paper printing out behind every page
- `lib/products.js`: product data (placeholder)

## Shopify later

The plan is a headless setup: this site stays on Vercel, and Shopify supplies products, cart and checkout through the Storefront API.
Swap `lib/products.js` for Storefront API queries and `app/cart.jsx` for a Shopify cart, then send checkout to Shopify's `checkoutUrl`.
