import { createContext, useContext, useEffect, useState } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { site } from '../data/content';

export const routes = {
  home: '/', catalog: '/محصولات', cart: '/سبد', checkout: '/پرداخت',
  account: '/حساب', magazine: '/مجله', consult: '/مشاوره', followup: '/پیگیری',
};
export const productUrl = (slug: string) => `/محصول/${slug}`;
export const articleUrl = (slug: string) => `${routes.magazine}/${slug}`;
export const catalogUrl = (filters: Record<string, string> = {}) => {
  const params = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  return `${routes.catalog}${params.size ? `?${params}` : ''}`;
};
const current = () => {
  let path = window.location.pathname;
  try { path = decodeURIComponent(path); } catch { /* malformed paths fall through */ }
  return { path: path.replace(/\/+$/, '') || '/', query: window.location.search };
};
export function useLocation() {
  const [location, setLocation] = useState(current);
  useEffect(() => {
    const pop = () => setLocation(current());
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);
  const go = (url: string, replace = false) => {
    const next = new URL(url, window.location.origin);
    if (next.href === window.location.href) return;
    if (replace) window.history.replaceState(null, '', url);
    else window.history.pushState(null, '', url);
    setLocation(current());
  };
  return { ...location, go };
}
export const Navigation = createContext<(url: string) => void>(() => {});
export function Link({ href, onClick, ...props }: ComponentPropsWithoutRef<'a'> & { href: string }) {
  const go = useContext(Navigation);
  return <a {...props} href={href} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || props.target || !href.startsWith('/')) return;
    event.preventDefault();
    go(href);
  }} />;
}
const previewNoindex = document.querySelector<HTMLMetaElement>('meta[name="robots"]')?.content.includes('noindex') ?? false;
export function useMetadata(path: string, title: string, description: string, noindex: boolean) {
  useEffect(() => {
    const name = path === '/' ? 'آریودرما | مراقبت پوست و سلامت' : `${title} | آریودرما`;
    const canonical = new URL(path, site).href;
    document.title = name;
    for (const [type, key, value] of [
      ['name', 'description', description], ['name', 'robots', noindex || previewNoindex ? 'noindex, nofollow' : 'index, follow'],
      ['property', 'og:title', name], ['property', 'og:description', description], ['property', 'og:url', canonical],
      ['property', 'og:site_name', 'آریودرما'], ['property', 'og:type', 'website'], ['property', 'og:locale', 'fa_IR'],
    ]) {
      let meta = document.head.querySelector<HTMLMetaElement>(`meta[${type}="${key}"]`);
      if (!meta) { meta = document.createElement('meta'); meta.setAttribute(type, key); document.head.append(meta); }
      meta.content = value;
    }
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.append(link); }
    link.href = canonical;
  }, [path, title, description, noindex]);
}
