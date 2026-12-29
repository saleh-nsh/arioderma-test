import { useRef } from 'react';
import type { FormEvent } from 'react';
import { pending, products } from '../data/products';
import { catalogUrl, Link, routes } from '../lib/navigation';
import { faNumber } from '../lib/catalog';
import { badge, frame, Icon, iconButton, quiet } from './ui';

const links = [['خانه', routes.home], ['خرید آزاد', routes.catalog], ['مجله', routes.magazine], ['دربارهٔ ما', '/درباره']] as const;
const columns = [
  { title: 'درباره', links: [['دربارهٔ آریودرما', '/درباره'], ['مجلهٔ آریودرما', routes.magazine]] },
  { title: 'مجوزها', links: [['پروانه و مسئول فنی', '/مجوزها'], ['شرایط استفاده', '/شرایط']] },
  { title: 'خدمات مشتری', links: [['بازگشت کالا', '/بازگشت'], ['حریم خصوصی', '/حریم-خصوصی']] },
  { title: 'تماس', links: [['اطلاعات تماس', '/تماس']], note: `تلفن و نشانی: ${pending}` },
] as const;
export function Header({ path, count, query, go }: { path: string; count: number; query: string; go: (url: string) => void }) {
  const drawer = useRef<HTMLDialogElement>(null);
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    go(catalogUrl({ جستجو: String(new FormData(event.currentTarget).get('search') ?? '').trim() }));
  }
  return <header className="sticky top-0 z-20 border-b border-line bg-paper lg:static">
    <div className={`${frame} flex flex-wrap items-center gap-x-2 gap-y-2 py-2 lg:gap-x-5`}>
      <button className={`${iconButton} lg:hidden`} type="button" onClick={() => drawer.current?.showModal()} aria-label="باز کردن منو" aria-haspopup="dialog"><Icon name="menu" /></button>
      <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl font-bold text-brand"><span className="grid size-9 place-items-center rounded-xl bg-brand text-white"><Icon name="leaf" size={20} /></span><span className="text-lg">آریودرما</span></Link>
      <nav aria-label="ناوبری اصلی" className="hidden grow items-center gap-1 lg:flex">{links.map(([label, url]) => <Link key={url} href={url} aria-current={path === url ? 'page' : undefined} className={`${quiet} aria-[current=page]:bg-sage`}>{label}</Link>)}</nav>
      <form key={query} role="search" onSubmit={search} className="order-last flex min-w-0 basis-full items-center rounded-xl border border-control bg-canvas pe-0.5 ps-2 lg:order-none lg:basis-56">
        <input className="min-h-11 min-w-0 flex-1 rounded-lg px-2 text-sm placeholder:text-muted focus-visible:outline-offset-0" name="search" type="search" aria-label="جست‌وجوی محصول" placeholder="جست‌وجوی محصول، مثلاً ضدآفتاب" defaultValue={query} maxLength={100} list="search-suggestions" autoComplete="off" />
        <datalist id="search-suggestions">{products.flatMap(item => [item.name, ...item.aliases]).map(term => <option key={term} value={term} />)}</datalist>
        <button className={iconButton} type="submit" aria-label="جست‌وجو"><Icon name="search" size={19} /></button>
      </form>
      <div className="ms-auto flex items-center gap-1">
        <Link href={routes.account} className={iconButton} aria-label="حساب کاربری" aria-current={path === routes.account ? 'page' : undefined}><Icon name="user" /></Link>
        <Link href={routes.cart} className={iconButton} aria-label={`سبد خرید، ${faNumber(count)} قلم`} aria-current={path === routes.cart ? 'page' : undefined}><Icon name="bag" />{count > 0 && <span aria-hidden="true" className="absolute end-0 top-0 rounded-full bg-brand px-1 text-xs leading-4 text-white">{faNumber(count)}</span>}</Link>
      </div>
    </div>
    <dialog ref={drawer} aria-labelledby="drawer-title" className="fixed inset-y-0 start-0 end-auto m-0 h-dvh max-h-none w-[min(90vw,22rem)] border-e border-line bg-paper p-4 text-ink backdrop:bg-ink/40" onClick={event => { if (event.target === event.currentTarget) drawer.current?.close(); }}>
      <div className="min-h-full">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-2"><h2 id="drawer-title" className="text-lg font-bold">منوی آریودرما</h2><button className={iconButton} onClick={() => drawer.current?.close()} aria-label="بستن منو" type="button"><Icon name="close" /></button></div>
        <nav className="grid gap-1" aria-label="منوی موبایل">{[...links, ['مشاوره با پزشک', routes.consult], ['پیگیری درمان', routes.followup]].map(([label, url]) => <Link href={url} key={url} aria-current={path === url ? 'page' : undefined} onClick={() => drawer.current?.close()} className={`${quiet} justify-start aria-[current=page]:bg-sage`}>{label}</Link>)}</nav>
      </div>
    </dialog>
  </header>;
}
export function Footer() {
  return <footer className="border-t border-line bg-paper">
    <div className={`${frame} grid grid-cols-2 gap-4 py-6 sm:grid-cols-4 sm:py-8`}>{columns.map(column => <section key={column.title}><h2 className="font-bold text-brand">{column.title}</h2><ul className="mt-1">{column.links.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-11 items-center rounded-md text-sm text-muted hover:underline">{label}</Link></li>)}</ul>{'note' in column && <p className="text-sm text-muted">{column.note}</p>}</section>)}</div>
    <div className="border-t border-line bg-sage"><div className={`${frame} flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-sm text-muted`}><p><span className={badge}>نسخهٔ نمایشی</span> خرید و پرداخت واقعی انجام نمی‌شود.</p><bdi dir="ltr">arioderma.ir</bdi></div></div>
  </footer>;
}
