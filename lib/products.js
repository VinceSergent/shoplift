// Product data for the mockup. When Shopify is connected, replace these with
// Storefront API queries (products, variants, prices) and keep the same shape.
export const products = [
  {
    handle: 'ronin',
    title: 'Ronin skully',
    color: 'Red',
    size: 'One size',
    price: '$45', // placeholder
    image: '/ronin-beanie.webp',
    alt: 'Ronin sublimated skully in red, chrome dragon print with Shoplift.us script',
    description: 'All-over sublimated skully with the chrome Ronin dragon and script logo.'
  }
];
export const getProduct = (handle) => products.find((p) => p.handle === handle);
