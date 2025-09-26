import type { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'product-1',
    name: 'Rose Garden Midi Dress',
    price: 128.0,
    category: 'Dresses',
    imageId: 'product-1',
    description:
      'A breathtaking midi dress with a delicate floral pattern. The flowing silhouette and soft fabric make it perfect for any spring or summer occasion. Features adjustable straps and a concealed side zipper.',
    reviews: [
      { id: 'r1', author: 'Sophie', rating: 5, comment: 'Absolutely stunning dress, I felt like a princess!' },
      { id: 'r2', author: 'Maria', rating: 4, comment: 'Beautiful fabric, but runs a little large.' },
    ],
  },
  {
    id: 'product-2',
    name: 'Classic Linen Blouse',
    price: 75.0,
    category: 'Tops',
    imageId: 'product-2',
    description:
      'An essential wardrobe staple, this crisp white linen blouse offers timeless style and breathability. Perfect for pairing with jeans or a tailored skirt. Features mother-of-pearl buttons.',
    reviews: [
      { id: 'r3', author: 'Emma', rating: 5, comment: 'The quality is amazing. A must-have.' },
    ],
  },
  {
    id: 'product-3',
    name: 'Artisan Leather Tote',
    price: 250.0,
    category: 'Accessories',
    imageId: 'product-3',
    description:
      'Handcrafted from genuine full-grain leather, this tote bag combines elegance and practicality. Spacious enough for your daily essentials, with an internal pocket for organization.',
    reviews: [
      { id: 'r4', author: 'Olivia', rating: 5, comment: 'My new favorite bag. It goes with everything.' },
      { id: 'r5', author: 'Chloe', rating: 5, comment: 'Gorgeous and so well-made.' },
    ],
  },
  {
    id: 'product-4',
    name: 'Suede Pointed Heels',
    price: 150.0,
    category: 'Shoes',
    imageId: 'product-4',
    description:
      'Elevate any outfit with these elegant pointed heels. Crafted from soft suede in a versatile neutral tone, they feature a comfortable padded insole and a sleek 3-inch heel.',
    reviews: [
      { id: 'r6', author: 'Isabella', rating: 4, comment: 'Very stylish, but a bit high for all-day wear.' },
    ],
  },
  {
    id: 'product-5',
    name: 'Midnight Blue A-Line Dress',
    price: 145.0,
    category: 'Dresses',
    imageId: 'product-5',
    description:
      'A sophisticated A-line dress in a deep navy blue. The structured fabric and tailored fit create a flattering silhouette, making it ideal for formal events or a day at the office.',
    reviews: [
      { id: 'r7', author: 'Amelia', rating: 5, comment: 'Perfect fit and very elegant.' },
    ],
  },
  {
    id: 'product-6',
    name: 'Cozy Cashmere Sweater',
    price: 190.0,
    category: 'Tops',
    imageId: 'product-6',
    description:
      'Indulge in the luxurious softness of our 100% cashmere sweater. This light grey pullover has a relaxed fit, ribbed cuffs, and a classic crew neckline for ultimate comfort and style.',
    reviews: [
      { id: 'r8', author: 'Ava', rating: 5, comment: 'So soft and warm, worth every penny.' },
    ],
  },
  {
    id: 'product-7',
    name: 'Minimalist Gold Hoops',
    price: 60.0,
    category: 'Accessories',
    imageId: 'product-7',
    description:
      'Delicate and lightweight, these minimalist gold hoops are the perfect everyday accessory. Plated in 18k gold, they offer a touch of understated elegance to any look.',
    reviews: [
      { id: 'r9', author: 'Mia', rating: 5, comment: 'I wear these every day, they are perfect.' },
    ],
  },
  {
    id: 'product-8',
    name: 'Chic Leather Ankle Boots',
    price: 180.0,
    category: 'Shoes',
    imageId: 'product-8',
    description:
      'A versatile and stylish addition to your shoe collection. These black leather ankle boots feature a comfortable block heel, an almond toe, and a side-zip closure for easy wear.',
    reviews: [
      { id: 'r10', author: 'Charlotte', rating: 5, comment: 'Super comfortable and they look great with jeans.' },
    ],
  },
  {
    id: 'product-9',
    name: 'Emerald Satin Slip Dress',
    price: 135.0,
    category: 'Dresses',
    imageId: 'product-9',
    description:
      'Make a statement in this luxurious satin slip dress. The rich emerald green hue and bias-cut design drape beautifully over the body. Features adjustable spaghetti straps for a custom fit.',
    reviews: [
      { id: 'r11', author: 'Scarlett', rating: 5, comment: 'The color is incredible! Received so many compliments.' },
    ],
  },
  {
    id: 'product-10',
    name: 'Floral Ruffle Blouse',
    price: 85.0,
    category: 'Tops',
    imageId: 'product-10',
    description:
      'A romantic and feminine blouse featuring a ditsy floral print and delicate ruffle details on the cuffs and collar. Made from a lightweight, breathable fabric.',
    reviews: [
      { id: 'r12', author: 'Grace', rating: 4, comment: 'Very pretty blouse, perfect for spring.' },
    ],
  },
  {
    id: 'product-11',
    name: 'Woven Summer Tote',
    price: 95.0,
    category: 'Accessories',
    imageId: 'product-11',
    description:
      'Your perfect companion for beach days and market trips. This spacious tote is hand-woven from natural straw and features sturdy leather handles and a cotton lining.',
    reviews: [
      { id: 'r13', author: 'Lily', rating: 5, comment: 'Love this bag for summer. It holds so much!' },
    ],
  },
  {
    id: 'product-12',
    name: 'Everyday Leather Sneakers',
    price: 110.0,
    category: 'Shoes',
    imageId: 'product-12',
    description:
      'Combine comfort and style with these classic white leather sneakers. The minimalist design and cushioned sole make them perfect for all-day wear, from running errands to casual Fridays.',
    reviews: [
      { id: 'r14', author: 'Zoe', rating: 5, comment: 'So comfy and they look very chic.' },
      { id: 'r15', author: 'Hannah', rating: 5, comment: 'My new go-to sneakers.' },
    ],
  },
];
