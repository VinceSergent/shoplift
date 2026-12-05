// Product data for the mockup. When Shopify is connected, replace these with
// Storefront API queries (products, variants, prices) and keep the same shape.
// `spot` places each shot on the scattered home layout (desktop only).
export const products = [
  {
    handle: 'ronin',
    title: 'Ronin skully (red)',
    color: 'Red',
    size: 'One size',
    sizes: ['OS'],
    price: '$45', // placeholder
    image: '/ronin-beanie.webp',
    alt: 'Ronin sublimated skully in red, chrome dragon print with Shoplift.us script',
    description: 'All-over sublimated skully with the chrome Ronin dragon and script logo.',
    spot: { width: '44%', marginTop: '0px', marginLeft: '4%' }
  },
  {
    handle: 'ronin-blue',
    title: 'Ronin skully (blue)',
    color: 'Blue',
    size: 'One size',
    sizes: ['OS'],
    price: '$45', // placeholder
    image: '/ronin-beanie-blue.webp',
    alt: 'Ronin sublimated skully in blue, chrome dragon print with Shoplift.us script',
    description: 'All-over sublimated skully with the chrome Ronin dragon and script logo.',
    spot: { width: '34%', marginTop: '220px', marginLeft: '10%' }
  },
  {
    handle: 'waffle-thermal',
    title: 'Waffle knit thermal',
    color: 'White',
    size: 'S–XL',
    sizes: ['S', 'M', 'L', 'XL'], // placeholder run
    price: '$65', // placeholder
    image: '/thermal-waffle.webp',
    alt: 'White waffle knit thermal long sleeve with halftone floral print and scattered shoplift.shop text',
    description: 'Heavy waffle knit long sleeve with a halftone floral print and scattered shoplift.shop type.',
    spot: { width: '40%', marginTop: '0px', marginLeft: '0%' }
  },
];
export const getProduct = (handle) => products.find((p) => p.handle === handle);
