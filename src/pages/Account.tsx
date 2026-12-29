import { useState } from 'react';
import type { FormEvent } from 'react';
import { products } from '../data/products';
import { digits, faDate } from '../lib/catalog';
import { useStored } from '../lib/storage';
import type { Order } from '../lib/commerce';
import { Link } from '../lib/navigation';
import { ProductCards } from '../components/ProductCards';
import type { Add } from '../components/ProductCards';
import { Heading, Icon, Input, ListState, panel, primary, quiet, secondary } from '../components/ui';

const sections = ['پروفایل', 'نشانی‌ها', 'سفارش‌ها', 'علاقه‌مندی‌ها'] as const;
export function Account({ orders, favorites, add }: { orders: Order[]; favorites: string[]; add: Add }) {
  const [phone, setPhone] = useState('');
  const [stage, setStage] = useState<'phone' | 'code' | 'account'>('phone');
  const [section, setSection] = useState<typeof sections[number]>('پروفایل');
  const [error, setError] = useState('');
  const [profile, setProfile] = useStored('profile', { name: '', city: '' });
  const [addresses, setAddresses] = useStored<string[]>('addresses', []);
  const [address, setAddress] = useState('');
  const [saved, setSaved] = useState(false);
  function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (stage === 'phone') {
      const value = digits(String(data.get('phone') ?? '').trim());
      if (!/^09\d{9}$/.test(value)) { setError('شمارهٔ موبایل آزمایشی را در قالب صحیح وارد کنید.'); return; }
      setPhone(value.replace(/[0-9]/g, char => '۰۱۲۳۴۵۶۷۸۹'[Number(char)]));
      setStage('code');
    } else {
      if (digits(String(data.get('otp') ?? '').trim()) !== '123456') { setError('کد واردشده با کد نمایشی یکسان نیست.'); return; }
      setStage('account');
    }
    setError('');
  }
  return <>
    <Heading page title="حساب کاربری" description="حساب آزمایشی است؛ از اطلاعات واقعی استفاده نکنید. هیچ پیامکی ارسال نمی‌شود." />
    {stage !== 'account' && <form className={`${panel} mb-4 max-w-md space-y-3`} noValidate onSubmit={signIn}>
      <Heading title={stage === 'phone' ? 'ورود یا ثبت‌نام نمایشی' : 'تأیید کد نمایشی'} />
      {stage === 'phone' ? <Input key="phone" id="account-phone" name="phone" label="شمارهٔ موبایل آزمایشی" type="tel" dir="ltr" error={error} /> : <>
        <p className="text-sm text-muted">برای ورود آزمایشی کد <bdi className="font-bold">۱۲۳۴۵۶</bdi> را وارد کنید.</p><Input key="otp" id="account-otp" name="otp" label="کد ورود" inputMode="numeric" dir="ltr" error={error} autoComplete="off" />
      </>}
      <button type="submit" className={primary}>{stage === 'phone' ? 'ادامه با کد نمایشی' : 'ورود نمایشی'}</button>
      {stage === 'code' && <button type="button" className={quiet} onClick={() => { setStage('phone'); setError(''); }}>ویرایش شماره</button>}
    </form>}
    <div className="mb-4 flex flex-wrap gap-1" role="group" aria-label="بخش‌های حساب">{sections.map(item => <button type="button" key={item} aria-pressed={section === item} className={`${quiet} aria-pressed:bg-sage`} onClick={() => { setSection(item); setSaved(false); }}>{item}</button>)}</div>
    {stage !== 'account' ? <ListState empty message="برای دیدن سفارش‌ها، علاقه‌مندی‌ها، پروفایل و نشانی‌ها، ورود نمایشی را کامل کنید.">{null}</ListState> : section === 'سفارش‌ها' ? <ListState empty={!orders.length} message="هنوز سفارش آزمایشی ثبت نشده است."><div className="grid gap-2">{orders.map(order => <Link key={order.key} href={`/سفارش/${order.key}`} className={`${panel} flex min-h-11 items-center justify-between gap-2 text-sm hover:border-control`}><span>سفارش آزمایشی · <bdi>{faDate.format(order.date)}</bdi></span><Icon name="arrow" size={18} /></Link>)}</div></ListState> :
      section === 'علاقه‌مندی‌ها' ? <ProductCards items={products.filter(item => favorites.includes(item.slug))} add={add} message="برای افزودن علاقه‌مندی، قلب را در صفحهٔ محصول انتخاب کنید." /> :
      section === 'پروفایل' ? <form className={`${panel} max-w-lg space-y-3`} onSubmit={event => { event.preventDefault(); const values = new FormData(event.currentTarget); setProfile({ name: String(values.get('name') ?? ''), city: String(values.get('city') ?? '') }); setSaved(true); }}>
        <Heading title="پروفایل آزمایشی" /><p className="text-sm text-muted">موبایل: <bdi dir="ltr">{phone}</bdi></p>
        <Input id="profile-name" name="name" label="نام ساختگی" defaultValue={profile.name} /><Input id="profile-city" name="city" label="شهر" defaultValue={profile.city} />
        <button type="submit" className={primary}>ثبت در نشست فعلی</button><button type="button" className={quiet} onClick={() => { setStage('phone'); setPhone(''); setProfile({ name: '', city: '' }); setAddresses([]); setAddress(''); setSaved(false); }}>خروج از حساب نمایشی</button>
        {saved && <p role="status" className="text-sm text-brand">پروفایل موقت به‌روز شد.</p>}
      </form> : <div className="max-w-lg space-y-3"><form className={`${panel} space-y-3`} onSubmit={event => { event.preventDefault(); if (address.trim()) { setAddresses(previous => [...previous, address.trim()]); setAddress(''); } }}><Input id="sample-address" label="نشانی ساختگی" required value={address} onChange={event => setAddress(event.target.value)} /><button className={primary}>افزودن نشانی موقت</button></form><ListState empty={!addresses.length} message="هنوز نشانی آزمایشی ندارید."><ul className="grid gap-2">{addresses.map((value, index) => <li key={`${index}-${value}`} className={`${panel} flex flex-wrap items-center justify-between gap-2`}><span className="min-w-0 break-words">{value}</span><button className={secondary} onClick={() => setAddresses(previous => previous.filter((_, item) => item !== index))}>حذف</button></li>)}</ul></ListState></div>}
  </>;
}
