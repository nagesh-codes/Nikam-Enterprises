import {
  LayoutGrid,
  Laptop,
  Smartphone,
  Headphones,
  Watch,
  Camera,
  Monitor,
  Gamepad2,
  Tablet,
} from 'lucide-react';

export const CATEGORY_NAV_ITEMS = [
  { name: 'All Products', slug: 'all', path: '/products', icon: LayoutGrid },
  { name: 'Laptops', slug: 'laptops', path: '/products?category=laptops', icon: Laptop },
  { name: 'Smartphones', slug: 'smartphones', path: '/products?category=smartphones', icon: Smartphone },
  { name: 'Audio', slug: 'audio', path: '/products?category=audio', icon: Headphones },
  { name: 'Smartwatches', slug: 'smartwatches', path: '/products?category=smartwatches', icon: Watch },
  { name: 'Cameras', slug: 'cameras', path: '/products?category=cameras', icon: Camera },
  { name: 'TV & Monitors', slug: 'tv-monitors', path: '/products?category=tv-monitors', icon: Monitor },
  { name: 'Gaming', slug: 'gaming', path: '/products?category=gaming', icon: Gamepad2 },
  { name: 'Tablets', slug: 'tablets-accessories', path: '/products?category=tablets-accessories', icon: Tablet },
];

export function getCategoryIcon(slug) {
  const match = CATEGORY_NAV_ITEMS.find((item) => item.slug === slug);
  return match ? match.icon : LayoutGrid;
}
