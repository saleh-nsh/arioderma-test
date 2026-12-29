import { useState } from 'react';
import type { FormEvent } from 'react';
import { demoDiscount, freeShippingThreshold, shippingMethods } from '../data/products';
import type { Product, Shipping } from '../data/products';
import { digits, faDate, faNumber } from '../lib/catalog';
import { hasPrescription, invoice } from '../lib/commerce';
import type { Delivery, Line, Order } from '../lib/commerce';
import { Link, productUrl, routes } from '../lib/navigation';
import { Pack } from '../components/Pack';
import { field, Heading, Icon, iconButton, Input, ListState, panel, Price, primary, quiet, rxBadge, secondary } from '../components/ui';

const fields = [['name', 'نام گیرنده'], ['phone', 'شمارهٔ موبایل'], ['province', 'استان'], ['city', 'شهر'], ['postal', 'کد پستی'], ['address', 'نشانی نمونه']] as const;
type DeliveryProps = { delivery: Delivery; setDelivery: (value: Delivery) => void };
function ShippingInputs({ delivery, setDelivery, errors, includeCity = true }: DeliveryProps & { errors?: Record<string, string>; includeCity?: boolean }) {
  return <div className="grid gap-3 sm:grid-cols-2">
    {includeCity && <Input id="shipping-city" name="city" label="شهر تحویل" value={delivery.city} onChange={event => setDelivery({ ...delivery, city: event.target.value })} />}
    <div className="grid gap-1 text-sm"><label htmlFor="shipping-method">روش تحویل</label><select id="shipping-method" name="method" className={field} value={delivery.method} aria-invalid={Boolean(errors?.method)} aria-describedby={errors?.method ? 'shipping-method-error' : undefined} onChange={event => setDelivery({ ...delivery, method: event.target.value as Shipping | '' })}><option value="">انتخاب کنید</option>{shippingMethods.map(method => <option key={method}>{method}</option>)}</select>{errors?.method && <p id="shipping-method-error" role="alert" className="text-danger">{errors.method}</p>}</div>
  </div>;
}
function Receipt({ lines, delivery, discountCode }: { lines: Line[]; delivery: Delivery; discountCode: boolean }) {
  const totals = invoice(lines, delivery, discountCode);
  const blocked = hasPrescription(lines);
  return <section className={`${panel} space-y-2 text-sm`}><Heading title="خلاصهٔ فاکتور" />
    {lines.map(({ product, quantity }) => <div key={product.slug} className="flex flex-wrap justify-between gap-x-3"><span>{product.name} × <bdi>{faNumber(quantity)}</bdi></span>{product.rx ? <span className={rxBadge}>در انتظار تأیید پزشک</span> : <Price value={product.price === undefined ? undefined : quantity * product.price} />}</div>)}
    <div className="flex flex-wrap justify-between gap-x-3 border-t border-line pt-2"><span>جمع اقلام آزاد</span><Price value={totals.subtotal} /></div>
    <div className="flex flex-wrap justify-between gap-x-3"><span>ارسال{delivery.method ? ` · ${delivery.method}` : ''}{delivery.city.trim() ? ` · ${delivery.city.trim()}` : ''}</span>{totals.shipping === 0 ? <span className="font-bold text-brand">رایگان</span> : <Price value={totals.shipping} />}</div>
    {totals.discount > 0 && <div className="flex flex-wrap justify-between gap-x-3 text-brand"><span>تخفیف {demoDiscount.code} ({faNumber(demoDiscount.percent)}٪)</span><span>− <Price value={totals.discount} /></span></div>}
    {totals.subtotal !== undefined && totals.subtotal < freeShippingThreshold && <p className="text-muted">با <Price value={freeShippingThreshold - totals.subtotal} /> خرید بیشتر، ارسال رایگان می‌شود.</p>}
    <div className="flex flex-wrap justify-between gap-x-3 border-t border-line pt-2 font-bold"><span>مبلغ نهایی</span>{blocked ? <span className="text-note">در انتظار تأیید پزشک</span> : <Price value={totals.total} />}</div>
  </section>;
}
export function Cart({ lines, change, delivery, setDelivery, discountCode, setDiscountCode, go }: DeliveryProps & { lines: Line[]; change: (product: Product, by: number) => void; discountCode: boolean; setDiscountCode: (value: boolean) => void; go: (url: string) => void }) {
  const blocked = hasPrescription(lines);
  const [codeError, setCodeError] = useState('');
  return <>
    <Heading page title="سبد خرید" description="این سبد صرفاً برای آزمودن فرایند سفارش است." />
    <ListState empty={!lines.length} message="سبد خرید خالی است." action={<Link href={routes.catalog} className={primary}>مرور محصولات</Link>}>
      <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="grid gap-3">
          {lines.map(({ product, quantity }) => <article key={product.slug} className={`${panel} flex flex-wrap items-center gap-3`}>
            <div className="h-15 w-13 shrink-0 rounded-lg bg-sage"><Pack kind={product.kind} color={product.color} /></div>
            <div className="grow"><Link href={productUrl(product.slug)} className="inline-flex min-h-11 items-center rounded-lg font-bold hover:text-brand">{product.name}</Link><p className="text-sm">{product.rx ? <span className={rxBadge}>در انتظار تأیید پزشک</span> : <Price value={product.price} />}</p></div>
            <div className="flex flex-wrap items-center gap-1">
              <button type="button" className={iconButton} aria-label={`کاهش تعداد ${product.name}`} onClick={() => change(product, -1)}><Icon name="minus" size={17} /></button>
              <bdi className="min-w-6 text-center" aria-live="polite">{faNumber(quantity)}</bdi>
              <button type="button" className={iconButton} aria-label={`افزایش تعداد ${product.name}`} onClick={() => change(product, 1)}><Icon name="plus" size={17} /></button>
              <button type="button" className={`${quiet} text-danger!`} onClick={() => change(product, -quantity)}>حذف</button>
            </div>
          </article>)}
          <section className={panel}><Heading title="تحویل" description="نرخ‌های ارسال نمونه‌اند؛ پیک فقط در تهران و ارسال سفارش‌های بالای یک‌ونیم میلیون تومان رایگان است." /><ShippingInputs delivery={delivery} setDelivery={setDelivery} /></section>
          <form noValidate className={`${panel} grid items-end gap-3 sm:grid-cols-[1fr_auto]`} onSubmit={event => {
            event.preventDefault();
            const value = String(new FormData(event.currentTarget).get('code') ?? '').trim().toUpperCase();
            if (value === demoDiscount.code) { setCodeError(''); setDiscountCode(true); event.currentTarget.reset(); }
            else { setCodeError(`کد معتبر نیست. برای آزمایش ${demoDiscount.code} را وارد کنید.`); event.currentTarget.querySelector('input')?.focus(); }
          }}><Input id="discount-code" name="code" label="کد تخفیف نمایشی" error={codeError} autoComplete="off" /><button className={secondary}>بررسی کد</button>{discountCode && <p role="status" className="text-sm text-muted sm:col-span-2">کد {demoDiscount.code} اعمال شد؛ {faNumber(demoDiscount.percent)}٪ تخفیف تا سقف <Price value={demoDiscount.cap} />. <button type="button" className={quiet} onClick={() => setDiscountCode(false)}>حذف کد</button></p>}</form>
        </div>
        <div className="space-y-3"><Receipt lines={lines} delivery={delivery} discountCode={discountCode} />
          {blocked && <p className="rounded-xl bg-note-soft p-3 text-sm text-note">قلم نسخه‌ای قابل پرداخت یا ارسال نیست. برای آزمایش سفارش آزاد، قلم نسخه‌ای را از سبد خارج کنید.</p>}
          <button type="button" disabled={blocked} className={`${primary} w-full`} onClick={() => go(routes.checkout)}>{blocked ? 'در انتظار تأیید پزشک' : 'ادامهٔ سفارش آزمایشی'}</button>
        </div>
      </div>
    </ListState>
  </>;
}
export function Checkout({ lines, delivery, setDelivery, discountCode, submitOrder }: DeliveryProps & { lines: Line[]; discountCode: boolean; submitOrder: () => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const blocked = hasPrescription(lines);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!lines.length || blocked) return;
    const values = new FormData(event.currentTarget);
    const missing: Record<string, string> = {};
    for (const [key] of fields) if (!String(values.get(key) ?? '').trim()) missing[key] = 'این فیلد را تکمیل کنید.';
    if (!missing.phone && !/^09\d{9}$/.test(digits(String(values.get('phone') ?? '').trim()))) missing.phone = 'شمارهٔ موبایل در قالب معتبر وارد نشده است.';
    if (!missing.postal && !/^\d{10}$/.test(digits(String(values.get('postal') ?? '').trim()))) missing.postal = 'کد پستی باید ۱۰ رقم باشد.';
    if (!delivery.method) missing.method = 'روش تحویل را انتخاب کنید.';
    setErrors(missing);
    const first = Object.keys(missing)[0];
    if (first) { const element = event.currentTarget.elements.namedItem(first); if (element instanceof HTMLElement) element.focus(); return; }
    submitOrder();
  }
  return <><Heading page title="تکمیل سفارش آزمایشی" action={<Link href={routes.cart} className={quiet}>بازگشت به سبد</Link>} />
    {!lines.length || blocked ? <div className={panel}><p className="mb-3 text-sm text-note">{blocked ? 'در انتظار تأیید پزشک؛ پرداخت و ارسال مسدود است.' : 'سبد خرید خالی است.'}</p><Link href={routes.cart} className={secondary}>مشاهدهٔ سبد</Link></div> :
      <form noValidate onSubmit={submit} className="grid items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className={`${panel} grid gap-3`}><Heading title="اطلاعات تحویل نمونه" description="فقط اطلاعات ساختگی وارد کنید. پرداخت یا ارسال واقعی انجام نمی‌شود." />
          <div className="grid gap-3 sm:grid-cols-2">{fields.map(([key, label]) => <Input key={key} id={`checkout-${key}`} name={key} label={label} required error={errors[key]} className={key === 'address' ? 'sm:col-span-2' : undefined} {...(key === 'phone' ? { type: 'tel', dir: 'ltr', autoComplete: 'tel', inputMode: 'tel' } : key === 'postal' ? { dir: 'ltr', autoComplete: 'postal-code', inputMode: 'numeric' } : key === 'name' ? { autoComplete: 'name' } : key === 'address' ? { autoComplete: 'street-address' } : {})} {...(key === 'city' ? { value: delivery.city, onChange: event => setDelivery({ ...delivery, city: event.target.value }) } : {})} />)}</div>
          <ShippingInputs delivery={delivery} setDelivery={setDelivery} errors={errors} includeCity={false} />
        </section>
        <div className="space-y-3"><Receipt lines={lines} delivery={delivery} discountCode={discountCode} /><button className={`${primary} w-full`}>ثبت سفارش آزمایشی</button></div>
      </form>}
  </>;
}
export function OrderPage({ order }: { order?: Order }) {
  return <><Heading page title={order ? 'جزئیات سفارش آزمایشی' : 'سفارش یافت نشد'} action={<Link className={quiet} href={routes.account}>بازگشت به حساب</Link>} />
    {order ? <div className="max-w-xl space-y-3"><p className="flex flex-wrap items-center gap-2 text-sm font-bold text-brand"><Icon name="check" /> ثبت آزمایشی · <bdi>{faDate.format(order.date)}</bdi></p><p className="text-sm text-muted">شمارهٔ پیگیری: <bdi className="font-bold">{order.tracking}</bdi> · پرداخت و ارسال واقعی انجام نشده‌اند.</p><Receipt lines={order.lines} delivery={order.delivery} discountCode={order.discountCode} /></div> : <ListState empty message="چنین سفارشی در این مرورگر ثبت نشده است.">{null}</ListState>}
  </>;
}
