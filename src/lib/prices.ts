// Realistic Indian Rupee (INR) pricing map for Vemula Foods products by size
export interface ProductPrice {
  basePrice: number; // for 1kg
  sizes: { [size: string]: number };
}

export const PRODUCT_PRICES: { [slug: string]: ProductPrice } = {
  'premium-basmati-rice': {
    basePrice: 99,
    sizes: { '1kg': 99, '5kg': 449, '10kg': 849, '25kg': 1999 }
  },
  'classic-sona-masoori': {
    basePrice: 69,
    sizes: { '1kg': 69, '5kg': 329, '10kg': 629, '25kg': 1499 }
  },
  'unpolished-toor-dal': {
    basePrice: 149,
    sizes: { '1kg': 149, '5kg': 699, '10kg': 1349, '25kg': 3199 }
  },
  'organic-moong-dal': {
    basePrice: 139,
    sizes: { '1kg': 139, '5kg': 649, '10kg': 1249, '25kg': 2999 }
  },
  'whole-jowar-grain': {
    basePrice: 79,
    sizes: { '1kg': 79, '5kg': 369, '10kg': 699, '25kg': 1599 }
  },
  'whole-ragi-grain': {
    basePrice: 69,
    sizes: { '1kg': 69, '5kg': 329, '10kg': 629, '25kg': 1499 }
  },
  'atta': {
    basePrice: 59,
    sizes: { '1kg': 59, '5kg': 269, '10kg': 499, '25kg': 1199 }
  }
};

export function getProductPrice(slug: string, size: string): number {
  const cleanSlug = slug.toLowerCase();
  const priceConfig = PRODUCT_PRICES[cleanSlug];
  
  if (!priceConfig) {
    // Default fallback values
    const sizeVal = size.toLowerCase();
    if (sizeVal.includes('25kg')) return 1299;
    if (sizeVal.includes('10kg')) return 549;
    if (sizeVal.includes('5kg')) return 299;
    return 79; // fallback for 1kg
  }

  // Exact match for size
  const cleanSize = size.replace(/\s+/g, '').toLowerCase();
  for (const s in priceConfig.sizes) {
    if (s.toLowerCase() === cleanSize) {
      return priceConfig.sizes[s];
    }
  }

  // Size match fallback parsing
  if (cleanSize.includes('25')) return priceConfig.sizes['25kg'] || priceConfig.basePrice * 22;
  if (cleanSize.includes('10')) return priceConfig.sizes['10kg'] || priceConfig.basePrice * 9;
  if (cleanSize.includes('5')) return priceConfig.sizes['5kg'] || priceConfig.basePrice * 4.6;
  return priceConfig.basePrice;
}
