import { useState } from 'react';
import type { FormEvent } from 'react';
import { privacyNotice } from '../data/content';
import { concerns } from '../data/products';
import { faDate, faNumber } from '../lib/catalog';
import { Link, routes } from '../lib/navigation';
import { useStored } from '../lib/storage';
import { badge, field, Heading, Icon, Input, ListState, panel, primary, quiet, secondary } from '../components/ui';

type ConsultRequest = { concern: string; skin: string; duration: string; sensitivity: string; date: string };
type CheckIn = { week: string; adherence: string; severity: string; note: string; date: string };

function PrivacyNote() {
  return <p className="flex items-start gap-2 rounded-xl bg-note-soft p-3 text-sm text-note"><Icon name="shield" />{privacyNotice}</p>;
}

export function Consult() {
  const [requests, setRequests] = useStored<ConsultRequest[]>('consult-requests', []);
  const [photo, setPhoto] = useState<string>();
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get('consent')) { setError('برای ثبت درخواست، رضایت‌نامه را تأیید کنید.'); return; }
    setError('');
    setRequests(current => [{
      concern: String(data.get('concern')), skin: String(data.get('skin')),
      duration: String(data.get('duration')), sensitivity: String(data.get('sensitivity')),
      date: new Date().toISOString(),
    }, ...current]);
    setDone(true);
  }
  return <>
    <Heading page title="مشاوره با پزشک" description="پرسش‌نامهٔ پوستی را کامل کنید؛ در نسخهٔ واقعی پزشک پس از بررسی، برنامهٔ درمان را اعلام می‌کند." />
    <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <form noValidate onSubmit={submit} className={`${panel} grid gap-3`}>
        <span className={badge}>نسخهٔ نمایشی</span>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1 text-sm"><label htmlFor="consult-concern">دغدغهٔ اصلی</label>
            <select id="consult-concern" name="concern" className={field} required>{concerns.map(item => <option key={item}>{item}</option>)}</select></div>
          <div className="grid gap-1 text-sm"><label htmlFor="consult-skin">نوع پوست</label>
            <select id="consult-skin" name="skin" className={field}>{['خشک', 'چرب', 'مختلط', 'حساس', 'نمی‌دانم'].map(item => <option key={item}>{item}</option>)}</select></div>
          <div className="grid gap-1 text-sm"><label htmlFor="consult-duration">از کی این مشکل را دارید؟</label>
            <select id="consult-duration" name="duration" className={field}>{['کمتر از یک ماه', 'یک تا شش ماه', 'بیش از شش ماه'].map(item => <option key={item}>{item}</option>)}</select></div>
          <div className="grid gap-1 text-sm"><label htmlFor="consult-sensitivity">حساسیت دارویی یا پوستی</label>
            <select id="consult-sensitivity" name="sensitivity" className={field}>{['ندارم', 'دارم', 'نمی‌دانم'].map(item => <option key={item}>{item}</option>)}</select></div>
        </div>
        <Input id="consult-meds" name="meds" label="دارو یا محصول فعلی (اختیاری، ساختگی وارد کنید)" autoComplete="off" />
        <div className="grid gap-1 text-sm">
          <label htmlFor="consult-photo">عکس پوست (فقط پیش‌نمایش در همین مرورگر، ذخیره نمی‌شود)</label>
          <input id="consult-photo" type="file" accept="image/*" className={field}
            onChange={event => { const file = event.target.files?.[0]; setPhoto(file ? URL.createObjectURL(file) : undefined); }} />
          <p className="text-muted">راهنمای عکس: نور طبیعی، بدون آرایش و فیلتر، از روبه‌رو و با فاصلهٔ ثابت.</p>
          {photo && <img src={photo} alt="پیش‌نمایش عکس انتخاب‌شده" className="max-h-56 w-auto rounded-xl border border-line object-contain" />}
        </div>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" name="consent" className="size-5 accent-[#07594c]" />
          رضایت می‌دهم اطلاعات این پرسش‌نامه برای بررسی مشاوره استفاده شود. <Link href="/حریم-خصوصی" className="font-bold text-brand underline">حریم خصوصی</Link>
        </label>
        {error && <p role="alert" className="text-sm text-danger">{error}</p>}
        {done && <p role="status" className="rounded-xl bg-sage p-3 text-sm text-brand">درخواست نمایشی ثبت شد. در نسخهٔ واقعی، پزشک ظرف بازهٔ انتخابی پاسخ می‌دهد و وضعیت از همین صفحه قابل پیگیری است.</p>}
        <button type="submit" className={primary}>ثبت درخواست مشاورهٔ نمایشی</button>
        <PrivacyNote />
      </form>
      <section className={panel}>
        <Heading title="درخواست‌های من" description="فقط در همین مرورگر نگه داشته می‌شوند." />
        <ListState empty={!requests.length} message="هنوز درخواستی ثبت نشده است.">
          <ul className="grid gap-2">{requests.map((item, index) => <li key={index} className="rounded-xl border border-line p-3 text-sm">
            <strong>{item.concern}</strong> · پوست {item.skin}<br />
            <span className="text-muted">{item.duration} · حساسیت: {item.sensitivity} · <bdi>{faDate.format(new Date(item.date))}</bdi></span><br />
            <span className={badge}>در انتظار بررسی پزشک (نمایشی)</span>
          </li>)}</ul>
        </ListState>
      </section>
    </div>
  </>;
}

export function Followup() {
  const [checkIns, setCheckIns] = useStored<CheckIn[]>('check-ins', []);
  const [reminder, setReminder] = useStored<boolean>('reminder', false);
  const [urgent, setUrgent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const severity = String(data.get('severity'));
    setUrgent(severity === 'شدید');
    setCheckIns(current => [{
      week: String(data.get('week')), adherence: String(data.get('adherence')),
      severity, note: String(data.get('note') ?? ''), date: new Date().toISOString(),
    }, ...current]);
    event.currentTarget.reset();
  }
  return <>
    <Heading page title="پیگیری درمان" description="پیشرفت درمان را ثبت کنید تا پزشک در بررسی دوره‌ای، تصویر روشنی از روند داشته باشد." />
    <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <form onSubmit={submit} className={`${panel} grid gap-3`}>
        <span className={badge}>نسخهٔ نمایشی</span>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="grid gap-1 text-sm"><label htmlFor="follow-week">هفتهٔ درمان</label>
            <select id="follow-week" name="week" className={field}>{[1, 2, 4, 8, 12].map(item => <option key={item} value={item}>هفتهٔ {faNumber(item)}</option>)}</select></div>
          <div className="grid gap-1 text-sm"><label htmlFor="follow-adherence">پایبندی به مصرف</label>
            <select id="follow-adherence" name="adherence" className={field}>{['کامل', 'بیشتر روزها', 'نامنظم', 'قطع کرده‌ام'].map(item => <option key={item}>{item}</option>)}</select></div>
          <div className="grid gap-1 text-sm"><label htmlFor="follow-severity">عارضه</label>
            <select id="follow-severity" name="severity" className={field}>{['ندارم', 'خفیف', 'متوسط', 'شدید'].map(item => <option key={item}>{item}</option>)}</select></div>
        </div>
        <Input id="follow-note" name="note" label="توضیح کوتاه (ساختگی وارد کنید)" autoComplete="off" />
        {urgent && <p role="alert" className="rounded-xl bg-danger-soft p-3 text-sm text-danger">عارضهٔ شدید ثبت شد. در نسخهٔ واقعی این مورد فوراً به مسیر فوری پزشک می‌رود؛ اگر علائم نگران‌کننده دارید همین حالا با پزشک یا اورژانس تماس بگیرید.</p>}
        <button type="submit" className={primary}>ثبت بررسی دوره‌ای نمایشی</button>
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input type="checkbox" checked={reminder} onChange={event => setReminder(event.target.checked)} className="size-5 accent-[#07594c]" />
          یادآوری مصرف روزانه فعال باشد (نمایشی)
        </label>
        <PrivacyNote />
        <Link href={routes.consult} className={secondary}>مشاورهٔ جدید</Link>
      </form>
      <section className={panel}>
        <Heading title="روند درمان من" description="فقط در همین مرورگر نگه داشته می‌شود." />
        <ListState empty={!checkIns.length} message="هنوز بررسی دوره‌ای ثبت نشده است.">
          <ol className="grid gap-2">{checkIns.map((item, index) => <li key={index} className="rounded-xl border border-line p-3 text-sm">
            <strong>هفتهٔ {faNumber(Number(item.week))}</strong> · پایبندی: {item.adherence} · عارضه: {item.severity}<br />
            <span className="text-muted"><bdi>{faDate.format(new Date(item.date))}</bdi>{item.note ? ` · ${item.note}` : ''}</span>
          </li>)}</ol>
        </ListState>
        <Link href={routes.account} className={quiet}>سفارش‌ها و حساب کاربری</Link>
      </section>
    </div>
  </>;
}
