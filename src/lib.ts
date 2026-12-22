import type { ImageMetadata } from 'astro';
import products from './data/products.json';
const imgs = import.meta.glob<{ default: ImageMetadata }>('./assets/products/*.{jpg,jpeg,webp}', { eager: true });
export const image = (file: string) => {
  const m = imgs[`./assets/products/${file}`];
  if (!m) throw new Error(`missing image ${file}`);
  return m.default;
};
export const byCategory = (slug: string) => products.filter(p => p.category === slug);
export const byId = (id: string) => products.find(p => p.id === id)!;

// "…, Size S – XL." -> { text: "…", size: "S – XL" }
export const spec = (desc: string) => {
  const m = desc.match(/^(.*?)[\s,.]*\bSize\s+(.+?)[\s.]*$/i);
  return m ? { text: m[1].trim(), size: m[2].trim() } : { text: desc.replace(/[\s.]+$/, ''), size: null };
};
export const EMAIL = 'sales@dynamicsafety.co.in';
export const enquire = (art: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: Art No. ${art}`)}`;
