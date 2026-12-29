import { categories, concerns, pending } from '../data/products';
import { catalog, digits, faNumber } from '../lib/catalog';
import { catalogUrl, Link, routes } from '../lib/navigation';
import { ProductCards } from '../components/ProductCards';
import type { Add } from '../components/ProductCards';
import { field, Heading, panel, secondary } from '../components/ui';

const filters = [
  ['دسته', 'دسته‌بندی', categories.map(item => item.name)],
  ['دغدغه', 'دغدغهٔ پوستی', concerns],
  ['پوست', 'نوع پوست', ['خشک', 'چرب', 'مختلط', 'حساس']],
  ['موجودی', 'موجودی', ['موجود', 'ناموجود', pending]],
  ['نسخه', 'وضعیت نسخه', ['بدون نسخه', 'نیازمند نسخه']],
  ['منشأ', 'گیاهی / شیمیایی', ['گیاهی', 'شیمیایی']],
] as const;
export function Catalog({ query, go, add }: { query: string; go: (url: string) => void; add: Add }) {
  const params = new URLSearchParams(query);
  const search = params.get('جستجو');
  const items = catalog(params);
  function change(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
    go(catalogUrl(Object.fromEntries(params)));
  }
  return <>
    <Heading page title={params.get('دغدغه') || 'کاتالوگ محصولات'} description="جست‌وجو با نام، مترادف یا مادهٔ مؤثرهٔ ثبت‌شده. قیمت و موجودی فقط در صورت تأیید نمایش داده می‌شوند." />
    <div className={`${panel} mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4`}>
      {filters.map(([key, label, values]) => <label key={key} className="grid min-w-0 gap-1 text-sm">{label}<select className={field} value={params.get(key) || ''} onChange={event => change(key, event.target.value)}><option value="">همه</option>{values.map(value => <option key={value}>{value}</option>)}</select></label>)}
      <form className="grid min-w-0 gap-1" onSubmit={event => { event.preventDefault(); change('سقف-قیمت', digits(String(new FormData(event.currentTarget).get('ceiling') ?? '')).replace(/\D/g, '')); }}>
        <label htmlFor="price-ceiling" className="text-sm">سقف قیمت (تومان)</label>
        <div className="flex min-w-0 gap-1"><input key={params.get('سقف-قیمت')} id="price-ceiling" name="ceiling" defaultValue={params.get('سقف-قیمت')?.replace(/[0-9]/g, char => faNumber(Number(char)))} inputMode="numeric" className={field} /><button className={`${secondary} shrink-0 px-2!`} type="submit">اعمال</button></div>
      </form>
      <label className="grid min-w-0 gap-1 text-sm">مرتب‌سازی<select className={field} value={params.get('ترتیب') || ''} onChange={event => change('ترتیب', event.target.value)}><option value="">پیش‌فرض</option><option value="قیمت">قیمت کمتر</option><option value="نام">نام محصول</option></select></label>
    </div>
    <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="min-w-0 text-sm break-words text-muted" role="status">{faNumber(items.length)} محصول{search && ` برای «${search}»`}</p>{query && <Link href={routes.catalog} className={secondary}>پاک کردن فیلترها</Link>}</div>
    <ProductCards items={items} add={add} message="محصولی مطابق این فیلترها پیدا نشد. فیلترها یا عبارت جست‌وجو را تغییر دهید." />
  </>;
}
