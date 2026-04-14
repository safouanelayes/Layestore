const {
  calculateDiscount,
  calculateDiscountPercentage,
  getDisplayedPrice,
  hasDiscount,
  calculateCartTotal,
  calculateCartSavings,
} = require('../src/pricing');

// ── Product fixtures (mirror the data in Saf.2.0) ──────────────────────────

const products = [
  { id: 1, name: 'فستان أطفال', oldPrice: 1500, newPrice: 500,  category: 'أطفال' },
  { id: 2, name: 'قميص رجالي',  oldPrice: 3000, newPrice: 1800, category: 'رجال'  },
  { id: 3, name: 'حقيبة نسائية', oldPrice: 2500, newPrice: 1200, category: 'نساء'  },
  { id: 4, name: 'جاكيت شتوي',  oldPrice: 4000, newPrice: 2500, category: 'شتاء'  },
];

// ── calculateDiscount ───────────────────────────────────────────────────────

describe('calculateDiscount', () => {
  it('should return the correct savings for each store product', () => {
    expect(calculateDiscount(1500, 500)).toBe(1000);
    expect(calculateDiscount(3000, 1800)).toBe(1200);
    expect(calculateDiscount(2500, 1200)).toBe(1300);
    expect(calculateDiscount(4000, 2500)).toBe(1500);
  });

  it('should return 0 when old and new prices are the same (no discount)', () => {
    expect(calculateDiscount(1000, 1000)).toBe(0);
  });

  it('should return a negative value when newPrice exceeds oldPrice (price increase)', () => {
    expect(calculateDiscount(500, 800)).toBe(-300);
  });

  it('should handle zero prices', () => {
    expect(calculateDiscount(0, 0)).toBe(0);
    expect(calculateDiscount(1000, 0)).toBe(1000);
    expect(calculateDiscount(0, 500)).toBe(-500);
  });

  it('should handle decimal prices', () => {
    expect(calculateDiscount(99.99, 49.99)).toBeCloseTo(50.0);
  });
});

// ── calculateDiscountPercentage ─────────────────────────────────────────────

describe('calculateDiscountPercentage', () => {
  it('should return correct percentage for فستان أطفال (1500 → 500 = 66.67%)', () => {
    expect(calculateDiscountPercentage(1500, 500)).toBeCloseTo(66.67, 1);
  });

  it('should return correct percentage for قميص رجالي (3000 → 1800 = 40%)', () => {
    expect(calculateDiscountPercentage(3000, 1800)).toBe(40);
  });

  it('should return correct percentage for حقيبة نسائية (2500 → 1200 = 52%)', () => {
    expect(calculateDiscountPercentage(2500, 1200)).toBe(52);
  });

  it('should return correct percentage for جاكيت شتوي (4000 → 2500 = 37.5%)', () => {
    expect(calculateDiscountPercentage(4000, 2500)).toBe(37.5);
  });

  it('should return 0% when prices are equal (no discount)', () => {
    expect(calculateDiscountPercentage(1000, 1000)).toBe(0);
  });

  it('should return 100% when newPrice is 0 (free)', () => {
    expect(calculateDiscountPercentage(2000, 0)).toBe(100);
  });

  it('should return 0 when oldPrice is 0 (avoid division by zero)', () => {
    expect(calculateDiscountPercentage(0, 0)).toBe(0);
    expect(calculateDiscountPercentage(0, 500)).toBe(0);
  });

  it('should return a negative percentage for a price increase', () => {
    expect(calculateDiscountPercentage(500, 800)).toBeCloseTo(-60, 0);
  });
});

// ── getDisplayedPrice ───────────────────────────────────────────────────────

describe('getDisplayedPrice', () => {
  it('should always return the newPrice as the displayed price', () => {
    products.forEach((product) => {
      expect(getDisplayedPrice(product)).toBe(product.newPrice);
    });
  });

  it('should return newPrice even when there is no discount', () => {
    const product = { oldPrice: 1000, newPrice: 1000 };
    expect(getDisplayedPrice(product)).toBe(1000);
  });

  it('should return 0 when newPrice is 0', () => {
    const product = { oldPrice: 500, newPrice: 0 };
    expect(getDisplayedPrice(product)).toBe(0);
  });
});

// ── hasDiscount ─────────────────────────────────────────────────────────────

describe('hasDiscount', () => {
  it('should return true for all store products (all are discounted)', () => {
    products.forEach((product) => {
      expect(hasDiscount(product)).toBe(true);
    });
  });

  it('should return false when oldPrice equals newPrice', () => {
    expect(hasDiscount({ oldPrice: 1000, newPrice: 1000 })).toBe(false);
  });

  it('should return false when newPrice exceeds oldPrice', () => {
    expect(hasDiscount({ oldPrice: 500, newPrice: 800 })).toBe(false);
  });
});

// ── calculateCartTotal ──────────────────────────────────────────────────────

describe('calculateCartTotal', () => {
  it('should return 0 for an empty cart', () => {
    expect(calculateCartTotal([])).toBe(0);
  });

  it('should return the newPrice for a single item', () => {
    expect(calculateCartTotal([products[0]])).toBe(500);
  });

  it('should sum newPrices for multiple items', () => {
    // 500 + 1800 + 1200 + 2500 = 6000
    expect(calculateCartTotal(products)).toBe(6000);
  });

  it('should handle duplicate items in the cart', () => {
    const cart = [products[0], products[0], products[1]];
    // 500 + 500 + 1800 = 2800
    expect(calculateCartTotal(cart)).toBe(2800);
  });

  it('should use newPrice, not oldPrice, for the total', () => {
    const total = calculateCartTotal(products);
    const oldPriceTotal = products.reduce((s, p) => s + p.oldPrice, 0);
    expect(total).toBeLessThan(oldPriceTotal);
  });
});

// ── calculateCartSavings ────────────────────────────────────────────────────

describe('calculateCartSavings', () => {
  it('should return 0 for an empty cart', () => {
    expect(calculateCartSavings([])).toBe(0);
  });

  it('should return the savings for a single item', () => {
    // 1500 - 500 = 1000
    expect(calculateCartSavings([products[0]])).toBe(1000);
  });

  it('should return total savings across all products', () => {
    // (1500-500) + (3000-1800) + (2500-1200) + (4000-2500) = 1000+1200+1300+1500 = 5000
    expect(calculateCartSavings(products)).toBe(5000);
  });

  it('should equal oldPriceTotal minus cartTotal', () => {
    const savings = calculateCartSavings(products);
    const oldPriceTotal = products.reduce((s, p) => s + p.oldPrice, 0);
    const newPriceTotal = calculateCartTotal(products);
    expect(savings).toBe(oldPriceTotal - newPriceTotal);
  });
});

// ── Integration: discount applied to displayed price ────────────────────────

describe('discount applied to displayed price (integration)', () => {
  it('displayed price should equal oldPrice minus discount for every product', () => {
    products.forEach((product) => {
      const discount = calculateDiscount(product.oldPrice, product.newPrice);
      const displayed = getDisplayedPrice(product);
      expect(displayed).toBe(product.oldPrice - discount);
    });
  });

  it('cart total should reflect discounted prices, not original prices', () => {
    const cartTotal = calculateCartTotal(products);
    const totalSavings = calculateCartSavings(products);
    const originalTotal = products.reduce((s, p) => s + p.oldPrice, 0);
    expect(cartTotal + totalSavings).toBe(originalTotal);
  });

  it('discount percentage and absolute discount should be consistent', () => {
    products.forEach((product) => {
      const absDiscount = calculateDiscount(product.oldPrice, product.newPrice);
      const pctDiscount = calculateDiscountPercentage(product.oldPrice, product.newPrice);
      expect(absDiscount).toBeCloseTo((pctDiscount / 100) * product.oldPrice);
    });
  });
});
