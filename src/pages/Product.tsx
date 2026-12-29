import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { site } from '../data/content';
import { pending, productFaq, products } from '../data/products';
import type { Product } from '../data/products';
import { catalogUrl, Link, productUrl } from '../lib/navigation';
import { Pack } from '../components/Pack';
import { ProductCards } from '../components/ProductCards';
import type { Add } from '../components/ProductCards';
import { badge, Heading, Icon, iconButton, JsonLd, panel, Price, primary, quiet, rxBadge, secondary } from '../components/ui';

const tabs = ['مشخصات', 'ترکیبات و مادهٔ مؤثره', 'اندیکاسیون', 'روش مصرف', 'عوارض و تداخل', 'منع مصرف', 'نگهداری', 'پرسش‌های متداول'] as const;
export function ProductPage({ item, add, favorite, toggleFavorite }: { item: Product; add: Add; favorite: boolean; toggleFavorite: () => void }) {
  const [back, setBack] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [shared, setShared] = useState(false);
  const [tab, setTab] = useState(0);
  const detail = tabs[tab];
  const related = products.filter(product => product.category === item.category && product.slug !== item.slug);
  function tabKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const next = event.key === 'ArrowLeft' ? (tab + 1) % tabs.length :
      event.key === 'ArrowRight' ? (tab + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : undefined;
    if (next === undefined) return;
    event.preventDefault(); setTab(next); document.getElementById(`product-tab-${next}`)?.focus();
  }
  return <div className="space-y-6">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Product', name: item.name, category: item.category, description: 'نمونهٔ نمایشی کاتالوگ آریودرما', url: new URL(productUrl(item.slug), site).href }} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: productFaq.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) }} />
    <nav aria-label="مسیر صفحه" className="flex flex-wrap items-center gap-1 text-sm text-muted"><Link href="/" className="inline-flex min-h-11 items-center rounded-md hover:underline">خانه</Link><span aria-hidden="true">/</span><Link href={catalogUrl({ دسته: item.category })} className="inline-flex min-h-11 items-center rounded-md hover:underline">{item.category}</Link><span aria-hidden="true">/</span><span aria-current="page" className="font-bold text-ink">{item.name}</span></nav>
    <Heading page title={item.name} action={<Link className={quiet} href={catalogUrl({ دسته: item.category })}>بازگشت به کاتالوگ <Icon name="arrow" size={16} /></Link>} />
    <div className="grid gap-4 md:grid-cols-[1fr_1.1fr]">
      <div className={`${panel} grid gap-3`}><figure className="grid min-h-54 place-items-center rounded-xl bg-sage p-3"><div className="h-48 max-w-full w-44"><Pack kind={item.kind} color={item.color} back={back} /></div><figcaption className="text-sm text-muted">تصویر نمایشی · نمای {back ? 'پشت' : 'رو'}</figcaption></figure>
        <div className="flex flex-wrap gap-2">{['نمای رو', 'نمای پشت'].map((label, index) => <button key={label} className={`${secondary} aria-pressed:bg-sage`} aria-pressed={back === Boolean(index)} onClick={() => setBack(Boolean(index))}>{label}</button>)}</div>
      </div>
      <div className={`${panel} space-y-4`}><div className="flex items-center justify-between"><span className={item.rx ? rxBadge : badge}>{item.type}</span><button type="button" className={iconButton} aria-label={favorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'} aria-pressed={favorite} onClick={toggleFavorite}><Icon name="heart" /></button></div>
        <dl className="grid gap-2 text-sm">{([['دسته', item.category], ['مادهٔ مؤثره', item.active ?? pending], ['حجم', item.volume ?? pending], ['موجودی', item.stock === undefined ? pending : item.stock ? 'موجود' : 'ناموجود']] as const).map(([key, value]) => <div key={key} className="flex flex-wrap justify-between gap-x-4"><dt className="text-muted">{key}</dt><dd>{value}</dd></div>)}</dl>
        <div className="border-t border-line pt-3"><p className="font-bold">قیمت: <Price value={item.price} /></p><p className="text-sm text-muted">تخفیف: {item.previousPrice !== undefined && item.price !== undefined && item.previousPrice > item.price ? <Price value={item.previousPrice - item.price} /> : pending}</p></div>
        {item.rx && <p className="text-sm text-note">این قلم فقط برای نمایش فرایند بررسی به سبد اضافه می‌شود و قابل پرداخت یا ارسال نیست.</p>}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="تعداد">
            <button type="button" className={iconButton} aria-label="کاهش تعداد" onClick={() => setQuantity(current => Math.max(1, current - 1))}><Icon name="minus" size={17} /></button>
            <bdi className="min-w-6 text-center" aria-live="polite">{quantity.toLocaleString('fa-IR')}</bdi>
            <button type="button" className={iconButton} aria-label="افزایش تعداد" onClick={() => setQuantity(current => Math.min(99, current + 1))}><Icon name="plus" size={17} /></button>
          </div>
          <button className={primary} disabled={item.stock === false} type="button" onClick={() => { for (let index = 0; index < quantity; index += 1) add(item); }}><Icon name="bag" size={18} />{item.stock === false ? 'ناموجود' : item.rx ? 'افزودن برای بررسی' : 'افزودن به سبد'}</button>
          <button type="button" className={secondary} onClick={async () => { const url = window.location.href; if (navigator.share) { try { await navigator.share({ title: item.name, url }); } catch { /* user cancelled */ } } else { await navigator.clipboard.writeText(url); setShared(true); } }}>{shared ? 'لینک کپی شد' : 'اشتراک‌گذاری'}</button>
        </div>
        {item.stock === false && <p className="text-sm text-muted">این محصول فعلاً ناموجود است؛ در نسخهٔ واقعی امکان «خبرم کن» فعال می‌شود.</p>}
      </div>
    </div>
    <section className={panel}>
      <div role="tablist" aria-label="اطلاعات محصول" className="flex flex-wrap gap-1 border-b border-line pb-3">{tabs.map((name, index) => <button type="button" role="tab" aria-selected={index === tab} aria-controls="product-panel" id={`product-tab-${index}`} tabIndex={index === tab ? 0 : -1} key={name} onClick={() => setTab(index)} onKeyDown={tabKeys} className={`${quiet} aria-selected:bg-sage`}>{name}</button>)}</div>
      <div id="product-panel" role="tabpanel" aria-labelledby={`product-tab-${tab}`} tabIndex={0} className="mt-4 rounded-md text-sm">
        {detail === 'پرسش‌های متداول' ? productFaq.map(faq => <details key={faq.question} className="border-b border-line last:border-0"><summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 py-2 font-bold"><Icon name="plus" size={16} />{faq.question}</summary><p className="pb-3 text-muted">{faq.answer}</p></details>) :
          detail === 'مشخصات' ? <p>نوع: {item.type} · حجم: {item.volume ?? pending}</p> :
          detail === 'ترکیبات و مادهٔ مؤثره' ? <p>ترکیبات: {item.details?.ترکیبات ?? pending} · مادهٔ مؤثره: {item.active ?? pending}</p> :
          <p>{detail}: {item.details?.[detail] ?? pending}</p>}
      </div>
    </section>
    <section className={panel}><Heading title="اصالت و سری ساخت" /><p className="text-sm text-muted">اصالت کالا: {item.details?.اصالت ?? pending} · سری ساخت: {item.details?.['سری ساخت'] ?? pending}</p></section>
    {related.length > 0 && <section><Heading title="محصولات مرتبط" /><ProductCards items={related} add={add} /></section>}
  </div>;
}
