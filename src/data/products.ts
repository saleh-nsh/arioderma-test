export const pending = 'نیازمند تأیید';
export const concerns = ['آکنه', 'لک', 'ریزش مو', 'اگزما', 'خشکی', 'پس از لیزر'] as const;
export const categories = [
  { name: 'مراقبت پوست', icon: 'drop', tone: 'bg-[#fceee8] text-[#994f39]' },
  { name: 'مراقبت مو', icon: 'hair', tone: 'bg-[#efeaf8] text-[#664387]' },
  { name: 'درمان‌های پوستی', icon: 'cross', tone: 'bg-sage text-brand' },
] as const;
export const types = ['بدون نسخه', 'نیازمند نسخه', 'مکمل', 'گیاهی', 'درموکازمتیک'] as const;
export const shippingMethods = ['پیک', 'پست', 'تیپاکس', 'حضوری'] as const;
export type Shipping = typeof shippingMethods[number];
export type Product = {
  slug: string; name: string; category: typeof categories[number]['name']; type: typeof types[number];
  rx: boolean; kind: 'box' | 'tube' | 'bottle'; color: string; aliases: readonly string[];
  concerns?: readonly typeof concerns[number][]; skin?: readonly string[]; origin?: 'گیاهی' | 'شیمیایی';
  price?: number; previousPrice?: number; stock?: boolean; active?: string; volume?: string;
  details?: Partial<Record<'ترکیبات' | 'اندیکاسیون' | 'روش مصرف' | 'عوارض و تداخل' | 'منع مصرف' | 'نگهداری' | 'اصالت' | 'سری ساخت', string>>;
};

/**
 * Sample catalog for UX validation. Names, prices and stock are demo data and
 * must be replaced with the partner pharmacy's confirmed catalog before launch.
 */
export const products: readonly Product[] = [
  { slug: 'کرم-مرطوب‌کننده', name: 'کرم مرطوب‌کنندهٔ نمونه', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'tube', color: '#227367', aliases: ['کرم مرطوب کننده', 'آبرسان', 'مرطوب کننده'], concerns: ['خشکی', 'اگزما'], skin: ['خشک', 'حساس'], price: 385000, previousPrice: 450000, stock: true, active: 'سرامید و گلیسرین', volume: '۵۰ میلی‌لیتر', details: { 'روش مصرف': 'روزی دو بار روی پوست تمیز استفاده شود.', 'عوارض و تداخل': 'در صورت سوزش یا قرمزی مصرف را متوقف کنید.', 'نگهداری': 'دور از نور مستقیم و در دمای اتاق نگهداری شود.' } },
  { slug: 'شوینده-ملایم', name: 'شویندهٔ ملایم نمونه', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'bottle', color: '#577e91', aliases: ['پاک کننده', 'شوینده پوست', 'فوم شستشو'], concerns: ['آکنه', 'خشکی'], skin: ['حساس', 'مختلط'], price: 290000, stock: true, active: 'سورفکتانت ملایم بدون سولفات', volume: '۱۵۰ میلی‌لیتر', details: { 'روش مصرف': 'صبح و شب با آب ولرم شسته شود.', 'منع مصرف': 'روی پوست زخمی استفاده نشود.' } },
  { slug: 'ضدآفتاب-بی‌رنگ', name: 'ضدآفتاب بی‌رنگ نمونه SPF50', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'tube', color: '#c98a2d', aliases: ['ضد افتاب', 'sunscreen', 'spf'], concerns: ['لک', 'پس از لیزر'], skin: ['چرب', 'مختلط', 'خشک'], price: 520000, previousPrice: 610000, stock: true, active: 'فیلترهای UVA و UVB', volume: '۴۰ میلی‌لیتر', details: { 'روش مصرف': '۱۵ دقیقه پیش از خروج و هر دو ساعت در فضای باز تمدید شود.', 'اندیکاسیون': 'محافظت روزانه در برابر نور خورشید.' } },
  { slug: 'سرم-ویتامین-سی', name: 'سرم ویتامین C نمونه', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'bottle', color: '#d2691e', aliases: ['ویتامین سی', 'سرم روشن کننده', 'vitamin c'], concerns: ['لک'], skin: ['مختلط', 'خشک'], price: 640000, stock: true, active: 'اسید آسکوربیک ۱۰٪', volume: '۳۰ میلی‌لیتر', details: { 'روش مصرف': 'شب‌ها چند قطره روی پوست خشک؛ هم‌زمان با رتینوئید استفاده نشود.', 'عوارض و تداخل': 'ممکن است در شروع مصرف گزگز خفیف ایجاد کند.' } },
  { slug: 'ژل-ضدآکنه', name: 'ژل موضعی ضدآکنهٔ نمونه', category: 'درمان‌های پوستی', type: 'بدون نسخه', rx: false, kind: 'tube', color: '#3f7d5c', aliases: ['ضد جوش', 'ژل آکنه', 'بنزوئیل'], concerns: ['آکنه'], skin: ['چرب'], price: 240000, stock: true, active: 'بنزوئیل پروکساید ۵٪', volume: '۳۰ گرم', details: { 'روش مصرف': 'روزی یک بار لایهٔ نازک روی ناحیهٔ درگیر.', 'منع مصرف': 'در بارداری با پزشک مشورت شود.', 'عوارض و تداخل': 'خشکی و پوسته‌ریزی در هفته‌های اول شایع است.' } },
  { slug: 'کرم-ترمیم‌کننده', name: 'کرم ترمیم‌کنندهٔ پس از لیزر نمونه', category: 'درمان‌های پوستی', type: 'درموکازمتیک', rx: false, kind: 'tube', color: '#8a6d9e', aliases: ['ترمیم کننده', 'بعد از لیزر', 'سیکالفیت'], concerns: ['پس از لیزر', 'خشکی'], skin: ['حساس', 'خشک'], price: 430000, stock: false, active: 'پانتنول و آلانتوئین', volume: '۴۰ میلی‌لیتر', details: { 'روش مصرف': 'طبق دستور پزشک پس از انجام اقدام زیبایی.' } },
  { slug: 'شامپو-ضدشوره', name: 'شامپو ضدشورهٔ نمونه', category: 'مراقبت مو', type: 'بدون نسخه', rx: false, kind: 'bottle', color: '#46618c', aliases: ['شامپو شوره', 'ضد شوره', 'کتوکونازول'], price: 210000, stock: true, active: 'کتوکونازول ۲٪', volume: '۲۰۰ میلی‌لیتر', details: { 'روش مصرف': 'هفته‌ای دو بار، کف شامپو سه دقیقه روی پوست سر بماند.' } },
  { slug: 'تونیک-ضدریزش', name: 'تونیک تقویت موی نمونه', category: 'مراقبت مو', type: 'گیاهی', rx: false, kind: 'bottle', color: '#5c7a3a', aliases: ['ضد ریزش', 'تونیک مو', 'تقویت مو'], concerns: ['ریزش مو'], origin: 'گیاهی', price: 470000, previousPrice: 540000, stock: true, active: 'عصارهٔ رزماری و کافئین', volume: '۱۰۰ میلی‌لیتر', details: { 'روش مصرف': 'روزی یک بار روی پوست سر ماساژ داده شود.', 'اندیکاسیون': 'کمک به کاهش ریزش موی غیرهورمونی؛ جایگزین درمان پزشکی نیست.' } },
  { slug: 'مکمل-پوست-و-مو', name: 'مکمل پوست، مو و ناخن نمونه', category: 'مراقبت مو', type: 'مکمل', rx: false, kind: 'box', color: '#a05c7a', aliases: ['بیوتین', 'مکمل مو', 'ویتامین مو'], concerns: ['ریزش مو'], price: 560000, stock: true, active: 'بیوتین، زینک و ویتامین D', volume: '۶۰ عدد', details: { 'روش مصرف': 'روزی یک عدد همراه غذا.', 'منع مصرف': 'در بارداری و شیردهی با پزشک مشورت شود.' } },
  { slug: 'کرم-ضدلک', name: 'کرم روشن‌کنندهٔ ضدلک نمونه', category: 'درمان‌های پوستی', type: 'درموکازمتیک', rx: false, kind: 'tube', color: '#b07d4f', aliases: ['ضد لک', 'روشن کننده', 'نیاسینامید'], concerns: ['لک'], skin: ['مختلط', 'خشک'], price: 490000, stock: true, active: 'نیاسینامید ۵٪ و آربوتین', volume: '۳۰ میلی‌لیتر', details: { 'روش مصرف': 'شب‌ها استفاده شود و صبح ضدآفتاب فراموش نشود.' } },
  { slug: 'محلول-ماینوکسیدیل', name: 'محلول ماینوکسیدیل نمونه', category: 'درمان‌های پوستی', type: 'نیازمند نسخه', rx: true, kind: 'bottle', color: '#7868a2', aliases: ['ماینوکسیدیل', 'minoxidil', 'ریزش مو نسخه ای'], concerns: ['ریزش مو'], price: 320000, stock: true, active: 'ماینوکسیدیل ۵٪', volume: '۶۰ میلی‌لیتر', details: { 'روش مصرف': 'فقط طبق دستور پزشک.', 'عوارض و تداخل': 'احتمال خارش و ریزش موقت در شروع درمان.' } },
  { slug: 'قلم-نسخه‌ای', name: 'قلم نسخه‌ای نمونه', category: 'درمان‌های پوستی', type: 'نیازمند نسخه', rx: true, kind: 'box', color: '#6b5b95', aliases: ['داروی نسخه ای', 'نسخه'], concerns: ['آکنه'], stock: true, details: { 'روش مصرف': 'فقط طبق دستور پزشک.' } },
];

/** Sample shipping rates (toman) for the demo; replace with carrier quotes. */
export function shippingRate(city: string, method: Shipping | '') {
  if (!city.trim() || !method) return undefined;
  if (method === 'حضوری') return 0;
  if (method === 'پیک') return city.trim() === 'تهران' ? 49000 : undefined;
  return method === 'پست' ? 65000 : 89000;
}
export const freeShippingThreshold = 1500000;
export const demoDiscount = { code: 'ARIO10', percent: 10, cap: 200000 } as const;
export const productFaq = [
  { question: 'آیا اطلاعات این کالا برای تصمیم درمانی کافی است؟', answer: 'خیر. مشخصات نهایی باید از برچسب و منبع تأییدشدهٔ محصول بررسی شود.' },
  { question: 'آیا خرید یا ارسال واقعی انجام می‌شود؟', answer: 'خیر. این کاتالوگ نمایشی است و هیچ پرداخت یا ارسالی انجام نمی‌شود.' },
  { question: 'اگر محصول با پوست من سازگار نبود چه می‌شود؟', answer: 'در نسخهٔ واقعی، شرایط بازگشت در صفحهٔ بازگشت کالا اعلام می‌شود و گزارش عارضه از مسیر پیگیری درمان ثبت می‌شود.' },
];
