import { products } from '../data/products';
import type { Product } from '../data/products';

export const digits = (value: string) => value.replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) - (digit >= '۰' ? 1776 : 1632)));
export const faNumber = (value: number) => value.toLocaleString('fa-IR-u-nu-arabext');
export const faDate = new Intl.DateTimeFormat('fa-IR-u-ca-persian-nu-arabext', { dateStyle: 'medium' });
export const normalize = (value: string) => digits(value).toLowerCase().replaceAll('ي', 'ی').replaceAll('ك', 'ک').replace(/[\u064b-\u065f]/g, '').replace(/[\s\u200c\u200d-]+/g, ' ').trim();

function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 0; i < a.length; i++) {
    const next = [i + 1];
    for (let j = 0; j < b.length; j++) next.push(Math.min(row[j + 1] + 1, next[j] + 1, row[j] + Number(a[i] !== b[j])));
    row = next;
  }
  return row[b.length];
}
export function catalog(params: URLSearchParams): Product[] {
  const get = (key: string) => params.get(key) || '';
  const words = normalize(get('جستجو').slice(0, 100)).split(' ').filter(Boolean);
  const max = digits(get('سقف-قیمت'));
  const cap = /^\d+$/.test(max) ? Number(max) : undefined;
  const selected = products.filter(item => {
    const text = normalize([item.name, item.category, item.active, ...item.aliases].join(' '));
    const tokens = text.split(' ');
    return words.every(word => text.includes(word) || (word.length >= 3 && tokens.some(token => distance(word, token) <= (word.length > 6 ? 2 : 1)))) &&
      (!get('دسته') || item.category === get('دسته')) &&
      (!get('دغدغه') || item.concerns?.some(value => value === get('دغدغه'))) &&
      (!get('پوست') || item.skin?.includes(get('پوست'))) &&
      (!get('منشأ') || item.origin === get('منشأ')) &&
      (!get('نسخه') || item.rx === (get('نسخه') === 'نیازمند نسخه')) &&
      (!get('موجودی') || (get('موجودی') === 'نیازمند تأیید' ? item.stock === undefined : item.stock === (get('موجودی') === 'موجود'))) &&
      (cap === undefined || (item.price !== undefined && item.price <= cap));
  });
  if (get('ترتیب') === 'قیمت') selected.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (get('ترتیب') === 'نام') selected.sort((a, b) => a.name.localeCompare(b.name, 'fa'));
  return selected;
}
