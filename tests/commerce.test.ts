import { describe, expect, it } from 'vitest';
import { products, shippingRate } from '../src/data/products';
import { hasPrescription, invoice } from '../src/lib/commerce';

const free = products.find(item => item.slug === 'کرم-مرطوب‌کننده')!;
const rx = products.find(item => item.rx)!;

describe('invoice', () => {
  it('computes subtotal, shipping and total', () => {
    const result = invoice([{ product: free, quantity: 2 }], { city: 'تهران', method: 'پیک' });
    expect(result.subtotal).toBe(770000);
    expect(result.shipping).toBe(49000);
    expect(result.total).toBe(819000);
  });
  it('applies capped demo discount and free shipping over threshold', () => {
    const result = invoice([{ product: free, quantity: 5 }], { city: 'مشهد', method: 'پست' }, true);
    expect(result.discount).toBe(192500);
    expect(result.shipping).toBe(0);
  });
  it('excludes prescription items from totals and flags them', () => {
    const lines = [{ product: free, quantity: 1 }, { product: rx, quantity: 1 }];
    expect(hasPrescription(lines)).toBe(true);
    expect(invoice(lines, { city: 'تهران', method: 'حضوری' }).subtotal).toBe(free.price);
  });
});

describe('shippingRate', () => {
  it('courier only inside Tehran, pickup is free', () => {
    expect(shippingRate('مشهد', 'پیک')).toBeUndefined();
    expect(shippingRate('تهران', 'حضوری')).toBe(0);
    expect(shippingRate('', 'پست')).toBeUndefined();
  });
});

import { catalog, digits, normalize } from '../src/lib/catalog';

describe('catalog search', () => {
  it('normalizes Persian/Arabic characters and digits', () => {
    expect(normalize('كِرم ۵۰')).toBe('کرم 50');
    expect(digits('۰۹۱۲')).toBe('0912');
  });
  it('finds products by synonym and concern', () => {
    expect(catalog(new URLSearchParams({ 'جستجو': 'آبرسان' })).length).toBeGreaterThan(0);
    expect(catalog(new URLSearchParams({ 'دغدغه': 'لک' })).every(item => item.concerns?.includes('لک'))).toBe(true);
  });
});
