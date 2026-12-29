import { articles, pages, privacyNotice } from '../data/content';
import { pending } from '../data/products';
import { faDate } from '../lib/catalog';
import { Link, routes } from '../lib/navigation';
import { ArticleCards } from './Home';
import { badge, Heading, Icon, ListState, panel, quiet, rxBadge, secondary } from '../components/ui';

export function ContentPage({ page }: { page: typeof pages[number] }) {
  return <><Heading page title={page.title} description={page.description} /><div className={`${panel} max-w-3xl space-y-4`}>
    {page.entries.map(([title, text]) => <section key={title} className="border-b border-line pb-3 last:border-none last:pb-0"><h2 className="text-lg font-bold">{title}</h2><p className="mt-1 text-sm text-muted">{text}</p></section>)}
  </div></>;
}
export function Magazine() {
  return <><Heading page title="مجلهٔ آریودرما" description="پیش‌نویس‌های آموزشی؛ اطلاعات نویسنده و بازبینی علمی فقط بعد از تأیید درج می‌شود." /><ArticleCards /></>;
}
export function ArticlePage({ article }: { article: typeof articles[number] }) {
  return <article className={`${panel} max-w-3xl`}>
    <span className={`${rxBadge} mb-2`}>پیش‌نویس · بازبینی‌نشده</span>
    <Heading page title={article.title} description={article.description} />
    <dl className="mb-4 grid gap-2 rounded-xl bg-sage p-3 text-sm sm:grid-cols-3">
      <div><dt className="font-bold">نویسنده</dt><dd>{article.author ?? pending}</dd></div>
      <div><dt className="font-bold">بازبین پزشک</dt><dd>{article.reviewer ?? pending}</dd></div>
      <div><dt className="font-bold">تاریخ بازبینی</dt><dd>{article.reviewedAt ? faDate.format(article.reviewedAt) : pending}</dd></div>
    </dl>
    <p className="text-[15px]/[1.8] text-muted">{article.body}</p><Link className={`${quiet} mt-4`} href={routes.magazine}>بازگشت به مجله</Link>
  </article>;
}
export function HealthLanding({ consult }: { consult: boolean }) {
  return <><Heading page title={consult ? 'مشاوره با پزشک' : 'پیگیری درمان'} /><div className={`${panel} max-w-xl space-y-4`}>
    <span className={badge}>به‌زودی</span>
    <p className="text-sm text-muted">{consult ? 'رزرو، پرسش‌نامه و ارسال تصویر در این نسخه فعال نیستند.' : 'در این نسخه نسخهٔ پزشکی، تصویر و تاریخچهٔ درمان دریافت نمی‌شود.'}</p>
    <p className="flex items-start gap-2 rounded-xl bg-note-soft p-3 text-sm text-note"><Icon name="shield" />{privacyNotice}</p>
    <Link href="/حریم-خصوصی" className={secondary}>حریم خصوصی</Link>
  </div></>;
}
export function NotFound() {
  return <><Heading page title="صفحه پیدا نشد" /><ListState empty message="این نشانی در نمونهٔ آریودرما در دسترس نیست." action={<Link href="/" className={secondary}>بازگشت به خانه</Link>}>{null}</ListState></>;
}
