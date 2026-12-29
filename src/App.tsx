import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer, Header } from './components/Layout';
import { frame, Icon, iconButton, quiet } from './components/ui';
import { articles, pages } from './data/content';
import { products } from './data/products';
import type { Product } from './data/products';
import { hasPrescription, invoice, trackingCode } from './lib/commerce';
import { useStored } from './lib/storage';
import type { Delivery, Order } from './lib/commerce';
import { Link, Navigation, routes, useLocation, useMetadata } from './lib/navigation';
import { Home } from './pages/Home';
const Account = lazy(() => import('./pages/Account').then(m => ({ default: m.Account })));
const Catalog = lazy(() => import('./pages/Catalog').then(m => ({ default: m.Catalog })));
const Cart = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Cart })));
const Checkout = lazy(() => import('./pages/Commerce').then(m => ({ default: m.Checkout })));
const OrderPage = lazy(() => import('./pages/Commerce').then(m => ({ default: m.OrderPage })));
const ArticlePage = lazy(() => import('./pages/Content').then(m => ({ default: m.ArticlePage })));
const ContentPage = lazy(() => import('./pages/Content').then(m => ({ default: m.ContentPage })));
const Magazine = lazy(() => import('./pages/Content').then(m => ({ default: m.Magazine })));
const NotFound = lazy(() => import('./pages/Content').then(m => ({ default: m.NotFound })));
const ProductPage = lazy(() => import('./pages/Product').then(m => ({ default: m.ProductPage })));
const Consult = lazy(() => import('./pages/Health').then(m => ({ default: m.Consult })));
const Followup = lazy(() => import('./pages/Health').then(m => ({ default: m.Followup })));

export default function App() {
  const { path, query, go } = useLocation();
  const params = new URLSearchParams(query);
  const [cart, setCart] = useStored<Record<string, number>>('cart', {});
  const [orders, setOrders] = useStored<Order[]>('orders', [], value =>
    Array.isArray(value) ? value.map(order => ({ ...order, date: new Date(order.date) })) : []);
  const [favorites, setFavorites] = useStored<string[]>('favorites', []);
  const [recent, setRecent] = useStored<string[]>('recent', []);
  const [delivery, setDelivery] = useState<Delivery>({ city: '', method: '' });
  const [discountCode, setDiscountCode] = useState(false);
  const [notice, setNotice] = useState<{ message: string; path: string; count: number }>();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(path);
  useEffect(() => {
    if (previousPath.current !== path) {
      previousPath.current = path;
      main.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [path]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(undefined), 6000);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const lines = products.flatMap(product => cart[product.slug] > 0 ? [{ product, quantity: cart[product.slug] }] : []);
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const deliveryProps = { delivery, setDelivery };
  const product = products.find(item => path === `/محصول/${item.slug}`);
  const article = articles.find(item => path === `${routes.magazine}/${item.slug}`);
  const contentPage = pages.find(item => path === `/${item.slug}`);
  const order = orders.find(item => path === `/سفارش/${item.key}`);
  const isAccount = path === routes.account;

  function change(item: Product, by: number) {
    if (by > 0 && item.stock === false) return;
    setCart(current => ({ ...current, [item.slug]: Math.min(99, Math.max(0, (current[item.slug] ?? 0) + by)) }));
  }
  function add(item: Product) {
    if (item.stock === false) return;
    change(item, 1);
    setNotice(previous => ({ message: item.rx ? 'قلم نسخه‌ای برای بررسی به سبد اضافه شد.' : 'محصول به سبد آزمایشی اضافه شد.', path, count: (previous?.count ?? 0) + 1 }));
  }
  function submitOrder() {
    if (!lines.length || hasPrescription(lines)) return;
    const key = window.crypto.randomUUID();
    setOrders(current => [{ key, tracking: trackingCode(), date: new Date(), lines, delivery: { city: delivery.city.trim(), method: delivery.method }, discountCode, total: invoice(lines, delivery, discountCode).total, status: 'ثبت آزمایشی' }, ...current]);
    setCart({}); setDelivery({ city: '', method: '' }); setDiscountCode(false);
    go(`/سفارش/${key}`);
  }

  let title = 'صفحه پیدا نشد';
  let description = 'این نشانی در نمونهٔ نمایشی آریودرما در دسترس نیست.';
  let noindex = true;
  let body: ReactNode = <NotFound />;

  if (path === routes.home) {
    title = 'خانه'; description = 'پیش‌نمایش آریودرما؛ مرور محصولات بر اساس دغدغهٔ پوست و خرید آزمایشی.'; noindex = false;
    body = <Home add={add} recent={recent} />;
  } else if (path === routes.catalog) {
    title = params.get('دغدغه') ? `محصولات · ${params.get('دغدغه')}` : 'کاتالوگ محصولات';
    description = 'مرور محصولات نمونهٔ آریودرما بر اساس دسته، نوع پوست و دغدغه.'; noindex = Boolean(query);
    body = <Catalog query={query} add={add} go={url => go(url, true)} />;
  } else if (product) {
    title = product.name; description = `نمایش مشخصات و وضعیت تأیید اطلاعات ${product.name} در کاتالوگ آزمایشی.`;
    body = <ProductPage key={product.slug} item={product} add={add} favorite={favorites.includes(product.slug)} toggleFavorite={() => { const removing = favorites.includes(product.slug); setFavorites(current => removing ? current.filter(slug => slug !== product.slug) : [...current, product.slug]); setNotice(previous => ({ message: removing ? 'از علاقه‌مندی‌ها حذف شد.' : 'به علاقه‌مندی‌ها اضافه شد.', path, count: (previous?.count ?? 0) + 1 })); }} />;
  } else if (path === routes.cart) {
    title = 'سبد خرید'; description = 'اقلام، روش تحویل و خلاصهٔ فاکتور آزمایشی.';
    body = <Cart lines={lines} change={change} discountCode={discountCode} setDiscountCode={setDiscountCode} go={go} {...deliveryProps} />;
  } else if (path === routes.checkout) {
    title = 'تکمیل سفارش آزمایشی'; description = 'اعتبارسنجی فرم تحویل بدون پرداخت یا ارسال واقعی.';
    body = <Checkout lines={lines} discountCode={discountCode} submitOrder={submitOrder} {...deliveryProps} />;
  } else if (isAccount) {
    title = 'حساب کاربری'; description = 'ورود نمایشی، سفارش‌ها، علاقه‌مندی‌ها و پروفایل موقت.';
    body = null;
  } else if (path.startsWith('/سفارش/')) {
    title = 'سفارش آزمایشی'; description = 'وضعیت و جزئیات سفارش در نشست فعلی.';
    body = <OrderPage order={order} />;
  } else if (path === routes.magazine) {
    title = 'مجلهٔ آریودرما'; description = 'پیش‌نویس مطالب راهنمای آریودرما و وضعیت بازبینی علمی.'; noindex = false;
    body = <Magazine />;
  } else if (article) {
    title = article.title; description = article.description;
    body = <ArticlePage article={article} />;
  } else if (contentPage) {
    title = contentPage.title; description = contentPage.description; noindex = false;
    body = <ContentPage page={contentPage} />;
  } else if (path === routes.consult || path === routes.followup) {
    const consult = path === routes.consult;
    title = consult ? 'مشاوره با پزشک' : 'پیگیری درمان'; description = consult ? 'پرسش‌نامهٔ پوستی و درخواست مشاوره با پزشک در آریودرما.' : 'ثبت بررسی دوره‌ای و پیگیری روند درمان در آریودرما.'; noindex = false;
    body = consult ? <Consult /> : <Followup />;
  }
  useEffect(() => {
    if (product) setRecent(current => [product.slug, ...current.filter(slug => slug !== product.slug)].slice(0, 8));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.slug]);
  useMetadata(path, title, description, noindex);

  return <Navigation.Provider value={go}>
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-50 focus:min-h-11 focus:rounded-xl focus:bg-paper focus:p-3">رفتن به محتوای اصلی</a>
      <Header path={path} query={path === routes.catalog ? params.get('جستجو') ?? '' : ''} go={go} count={count} />
      <main id="main" ref={main} tabIndex={-1} className={`${frame} min-w-0 flex-1 scroll-mt-32 py-5 outline-none sm:py-8`}>
        <ErrorBoundary><Suspense fallback={<p role="status" className="py-10 text-center text-sm text-muted">در حال بارگذاری…</p>}>{body}</Suspense></ErrorBoundary>
        <div hidden={!isAccount}><Suspense fallback={null}><Account orders={orders} favorites={favorites} add={add} /></Suspense></div>
        {notice?.path === path && <div key={notice.count} className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-md items-center gap-1 rounded-xl border border-line bg-paper p-2 shadow-lg">
          <span role="status" className="grow px-1 text-sm text-brand">{notice.message}</span><Link href={routes.cart} className={`${quiet} shrink-0 px-2!`}>مشاهدهٔ سبد</Link><button type="button" className={iconButton} aria-label="بستن اعلان" onClick={() => setNotice(undefined)}><Icon name="close" size={18} /></button>
        </div>}
      </main>
      <Footer />
    </div>
  </Navigation.Provider>;
}
