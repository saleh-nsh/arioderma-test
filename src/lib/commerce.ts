import { demoDiscount, freeShippingThreshold, shippingRate } from '../data/products';
import type { Product, Shipping } from '../data/products';

export type Line = { product: Product; quantity: number };
export type Delivery = { city: string; method: Shipping | '' };
export type Order = {
  key: string; tracking: string; date: Date; lines: Line[]; delivery: Delivery;
  discountCode: boolean; total?: number; status: 'ثبت آزمایشی';
};
export const hasPrescription = (lines: Line[]) => lines.some(line => line.product.rx);
export function invoice(lines: Line[], delivery: Delivery, discountCode = false) {
  const eligible = lines.filter(line => !line.product.rx);
  const subtotal = eligible.length && eligible.every(line => line.product.price !== undefined)
    ? eligible.reduce((sum, line) => sum + (line.product.price ?? 0) * line.quantity, 0) : undefined;
  const discount = discountCode && subtotal !== undefined
    ? Math.min(Math.round(subtotal * demoDiscount.percent / 100), demoDiscount.cap) : 0;
  const baseShipping = eligible.length ? shippingRate(delivery.city, delivery.method) : undefined;
  const shipping = baseShipping !== undefined && subtotal !== undefined && subtotal - discount >= freeShippingThreshold && delivery.method !== 'حضوری'
    ? 0 : baseShipping;
  return {
    subtotal, discount, shipping,
    total: subtotal !== undefined && shipping !== undefined ? subtotal - discount + shipping : undefined,
  };
}
export function trackingCode() {
  return `AR-${Math.floor(100000 + Math.random() * 900000)}`;
}
