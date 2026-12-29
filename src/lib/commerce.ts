import { shippingRate } from '../data/products';
import type { Product, Shipping } from '../data/products';

export type Line = { product: Product; quantity: number };
export type Delivery = { city: string; method: Shipping | '' };
export type Order = { key: string; date: Date; lines: Line[]; delivery: Delivery; discountCode: boolean };
export const hasPrescription = (lines: Line[]) => lines.some(line => line.product.rx);
export function invoice(lines: Line[], delivery: Delivery) {
  const eligible = lines.filter(line => !line.product.rx);
  const subtotal = eligible.length && eligible.every(line => line.product.price !== undefined)
    ? eligible.reduce((sum, line) => sum + (line.product.price ?? 0) * line.quantity, 0) : undefined;
  const shipping = eligible.length ? shippingRate(delivery.city, delivery.method) : undefined;
  return { subtotal, shipping, total: subtotal !== undefined && shipping !== undefined ? subtotal + shipping : undefined };
}
