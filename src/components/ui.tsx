import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { pending } from '../data/products';
import { faNumber } from '../lib/catalog';

const icons = {
  leaf: 'M20 4C12 4 5 7 5 14a5 5 0 0 0 5 5c7 0 10-7 10-15ZM4 21l9-9',
  search: 'm21 21-5-5m3-5a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  user: 'M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  bag: 'M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  arrow: 'M20 12H4m7-7-7 7 7 7',
  drop: 'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Zm-3 13a3 3 0 0 0 3 3',
  heart: 'M20.8 5.8a5 5 0 0 0-7.1 0L12 7.5l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 22l8.8-9.1a5 5 0 0 0 0-7.1Z',
  cross: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  check: 'm5 12 4 4L19 6',
  hair: 'M5 18c0-8 5-13 14-13M9 20c0-7 4-11 11-12M13 20c0-5 3-8 7-9',
  sun: 'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2m11-5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  spark: 'M12 2l2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z',
  dots: 'M7 7h.01M17 6h.01M12 12h.01M6 17h.01M18 18h.01',
  shield: 'M12 22s7-4 7-11V5l-7-3-7 3v6c0 7 7 11 7 11Zm-3-10 2 2 4-4',
  return: 'M4 11h11a5 5 0 1 1 0 10h-3M9 6l-5 5 5 5',
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'm6 6 12 12M18 6 6 18',
  plus: 'M5 12h14m-7-7v14',
  minus: 'M5 12h14',
  book: 'M4 4h6a2 2 0 0 1 2 2v14a3 3 0 0 0-3-2H4V4Zm16 0h-6a2 2 0 0 0-2 2v14a3 3 0 0 1 3-2h5V4Z',
  info: 'M12 7h.01M12 11v6m10-5a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
};
export type IconName = keyof typeof icons;
export function Icon({ name, size = 21 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" className="shrink-0" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>;
}
export const frame = 'mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8';
const action = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-center text-sm/relaxed font-bold transition-colors duration-150';
export const primary = `${action} bg-brand text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:bg-sage disabled:text-muted`;
export const secondary = `${action} border border-control bg-paper text-brand hover:bg-sage disabled:cursor-not-allowed disabled:bg-sage disabled:text-muted`;
export const quiet = `${action} text-brand hover:bg-sage`;
export const iconButton = 'relative grid size-11 shrink-0 place-items-center rounded-xl text-brand transition-colors hover:bg-sage aria-pressed:bg-sage';
export const panel = 'rounded-2xl border border-line bg-paper p-4 sm:p-5';
export const field = 'min-h-11 min-w-0 w-full rounded-xl border border-control bg-paper px-3 text-sm/relaxed text-ink aria-invalid:border-danger aria-invalid:bg-danger-soft';
export const badge = 'inline-flex w-fit items-center rounded-full bg-sage px-2.5 py-0.5 text-xs/relaxed font-bold text-brand';
export const rxBadge = 'inline-flex w-fit items-center rounded-full bg-note-soft px-2.5 py-0.5 text-xs/relaxed font-bold text-note';
export function Price({ value }: { value?: number }) {
  return value === undefined ? <span className="font-medium text-muted">{pending}</span> : <bdi className="whitespace-nowrap tabular-nums">{faNumber(value)} تومان</bdi>;
}
export function Heading({ title, description, action: trailing, page = false }: { title: string; description?: string; action?: ReactNode; page?: boolean }) {
  const Tag = page ? 'h1' : 'h2';
  return <div className="mb-4 flex flex-wrap items-end justify-between gap-2 sm:mb-5">
    <div><Tag className={page ? 'text-2xl/relaxed font-bold sm:text-[28px]/relaxed' : 'text-lg/relaxed font-bold'}>{title}</Tag>{description && <p className="mt-0.5 text-sm/[1.8] text-muted">{description}</p>}</div>
    {trailing}
  </div>;
}
export type ListStatus = 'ready' | 'loading' | 'error';
export function ListState({ status = 'ready', empty, children, message = 'موردی برای نمایش نیست.', action: trailing }: { status?: ListStatus; empty: boolean; children: ReactNode; message?: string; action?: ReactNode }) {
  if (status === 'loading') return <div aria-busy="true" role="status" className="grid gap-3 sm:grid-cols-3"><span className="sr-only">در حال بارگذاری</span>{['a', 'b', 'c'].map(key => <div key={key} aria-hidden="true" className={`${panel} h-32 bg-sage motion-safe:animate-pulse`} />)}</div>;
  if (!empty && status === 'ready') return children;
  return <div role={status === 'error' ? 'alert' : undefined} className={`${panel} grid justify-items-center gap-3 py-8 text-center`}>
    <span className="grid size-11 place-items-center rounded-full bg-sage text-brand"><Icon name={status === 'error' ? 'info' : 'search'} /></span>
    <p className="text-sm text-muted">{status === 'error' ? 'نمایش فهرست ممکن نشد. دوباره تلاش کنید.' : message}</p>{trailing}
  </div>;
}
export function Input({ label, error, id, className, ...props }: ComponentPropsWithoutRef<'input'> & { label: string; error?: string; id: string }) {
  return <div className={`grid min-w-0 gap-1 ${className ?? ''}`}><label className="text-sm font-medium" htmlFor={id}>{label}</label>
    <input {...props} id={id} className={field} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
    {error && <p id={`${id}-error`} role="alert" className="text-sm text-danger">{error}</p>}
  </div>;
}
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json">{JSON.stringify(data).replaceAll('<', '\\u003c')}</script>;
}
