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
export const products: readonly Product[] = [
  { slug: 'کرم-مرطوب‌کننده', name: 'کرم مرطوب‌کنندهٔ نمونه', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'tube', color: '#227367', aliases: ['کرم مرطوب کننده', 'آبرسان', 'مرطوب کننده'], concerns: ['خشکی'], skin: ['خشک'] },
  { slug: 'شوینده-ملایم', name: 'شویندهٔ ملایم نمونه', category: 'مراقبت پوست', type: 'درموکازمتیک', rx: false, kind: 'bottle', color: '#577e91', aliases: ['پاک کننده', 'شوینده پوست'] },
  { slug: 'قلم-نسخه‌ای', name: 'قلم نسخه‌ای نمونه', category: 'درمان‌های پوستی', type: 'نیازمند نسخه', rx: true, kind: 'box', color: '#7868a2', aliases: ['داروی نسخه ای', 'نسخه'] },
];
// Approved carrier quotes can be supplied later. No default or fabricated rates.
const carrierRates: Readonly<Record<string, Partial<Record<Shipping, number>>>> = {};
export function shippingRate(city: string, method: Shipping | '') {
  return city.trim() && method ? carrierRates[city.trim()]?.[method] : undefined;
}
export const productFaq = [
  { question: 'آیا اطلاعات این کالا برای تصمیم درمانی کافی است؟', answer: 'خیر. مشخصات نهایی باید از برچسب و منبع تأییدشدهٔ محصول بررسی شود.' },
  { question: 'آیا خرید یا ارسال واقعی انجام می‌شود؟', answer: 'خیر. این کاتالوگ نمایشی است و هیچ پرداخت یا ارسالی انجام نمی‌شود.' },
];
