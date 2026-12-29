import { articles, trust, valueProposition } from '../data/content';
import { categories, concerns, pending, products } from '../data/products';
import { articleUrl, catalogUrl, Link, routes } from '../lib/navigation';
import { HeroArt } from '../components/Pack';
import { ProductCards } from '../components/ProductCards';
import type { Add } from '../components/ProductCards';
import { badge, Heading, Icon, ListState, panel, primary, quiet, rxBadge, secondary } from '../components/ui';

const concernIcons = ['dots', 'sun', 'hair', 'leaf', 'drop', 'spark'] as const;
export function ArticleCards() {
  return <ListState empty={articles.length === 0} message="مقاله‌ای برای نمایش نیست."><div className="grid gap-3 md:grid-cols-2">{articles.map(article => <Link key={article.slug} href={articleUrl(article.slug)} className={`${panel} flex min-h-11 items-start gap-3 transition-colors hover:border-control`}><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage text-brand"><Icon name="book" size={19} /></span><div className="grow"><span className={rxBadge}>پیش‌نویس</span><h3 className="mt-1 font-bold">{article.title}</h3><p className="text-sm text-muted">{article.description}</p></div><Icon name="arrow" size={17} /></Link>)}</div></ListState>;
}
export function Home({ add }: { add: Add }) {
  return <div className="space-y-9 sm:space-y-12">
    <section className="grid gap-4 rounded-2xl border border-line bg-paper p-3 shadow-[0_4px_22px_#15382f08] md:grid-cols-[1.1fr_1fr] md:gap-6 md:p-4">
      <div className="self-center px-2 py-3 sm:px-5 md:py-6">
        <span className={badge}>مراقبت پوست و سلامت</span>
        <h1 className="mt-3 max-w-[24ch] text-2xl/[1.65] font-bold sm:text-[28px]/[1.65]">{valueProposition}</h1>
        <p className="mt-2 max-w-[46ch] text-[15px]/[1.8] text-muted">محصولات نمونه را بر اساس دغدغه مرور کنید. مسیرهای مشاوره و پیگیری در این نسخه فقط معرفی شده‌اند.</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link href={routes.catalog} className={primary}>خرید آزاد <Icon name="arrow" size={17} /></Link>
          <Link href={routes.consult} className={secondary}>مشاوره با پزشک <span className={rxBadge}>به‌زودی</span></Link>
          <Link href={routes.followup} className={quiet}>پیگیری درمان <span className={rxBadge}>به‌زودی</span></Link>
        </div>
      </div>
      <HeroArt />
    </section>
    <section><Heading title="مرور بر اساس دغدغهٔ پوست" description="دسته‌بندی برای مرور کاتالوگ است، نه تشخیص یا پیشنهاد درمان." />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">{concerns.map((name, index) => <Link key={name} href={catalogUrl({ دغدغه: name })} className="flex min-h-16 items-center gap-2 rounded-xl border border-line bg-paper px-2.5 text-sm font-bold transition-colors hover:border-control hover:bg-sage"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-sage text-brand"><Icon name={concernIcons[index]} size={17} /></span>{name}</Link>)}</div>
    </section>
    <section><Heading title="دسته‌بندی محصولات" />
      <div className="grid gap-3 sm:grid-cols-3">{categories.map(item => <Link key={item.name} href={catalogUrl({ دسته: item.name })} className={`${panel} flex min-h-11 items-center gap-3 hover:border-control`}><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${item.tone}`}><Icon name={item.icon} /></span><span className="grow font-bold">{item.name}</span><Icon name="arrow" size={17} /></Link>)}</div>
    </section>
    <section><Heading title="محصولات منتخب نمونه" description="این فهرست نمایشی است و بر اساس دادهٔ فروش مرتب نشده است." action={<Link href={routes.catalog} className={quiet}>همهٔ محصولات <Icon name="arrow" size={16} /></Link>} /><ProductCards items={products.filter(item => !item.rx)} add={add} /></section>
    <section className={`${panel} bg-sage!`}><Heading title="اعتماد و شفافیت" description="جزئیات رسمی پس از تأیید در این بخش قرار می‌گیرند." />
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{trust.map(item => <Link key={item.title} href={`/${item.slug}`} className="grid min-h-11 gap-1 rounded-xl border border-line bg-paper p-3 hover:border-control"><Icon name={item.icon} size={19} /><strong className="text-sm">{item.title}</strong><span className="text-sm text-muted">{pending}</span></Link>)}</div>
    </section>
    <section><Heading title="آخرین مطالب مجله" description="مطالب فعلی پیش‌نویس‌اند و هنوز بازبینی علمی نشده‌اند." action={<Link href={routes.magazine} className={quiet}>مجله <Icon name="arrow" size={16} /></Link>} /><ArticleCards /></section>
  </div>;
}
