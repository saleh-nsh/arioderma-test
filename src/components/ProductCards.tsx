import { pending } from '../data/products';
import type { Product } from '../data/products';
import { Link, productUrl } from '../lib/navigation';
import { Pack } from './Pack';
import { badge, Icon, ListState, Price, rxBadge, secondary } from './ui';
import type { ListStatus } from './ui';

export type Add = (product: Product) => void;
export function ProductCards({ items, add, status, message }: { items: readonly Product[]; add: Add; status?: ListStatus; message?: string }) {
  return <ListState empty={!items.length} status={status} message={message}><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
    {items.map(item => <article key={item.slug} className="flex min-w-0 flex-col rounded-2xl border border-line bg-paper p-2.5 sm:p-3">
      <Link className="group grid h-27 place-items-center rounded-xl bg-sage sm:h-40" href={productUrl(item.slug)} aria-label={`جزئیات ${item.name}`}><div className="h-[90%] w-28 max-w-full transition-transform duration-150 motion-safe:group-hover:-translate-y-0.5"><Pack kind={item.kind} color={item.color} /></div></Link>
      <span className={`mt-3 ${item.rx ? rxBadge : badge}`}>{item.type}</span>
      <h3><Link href={productUrl(item.slug)} className="inline-flex min-h-11 items-center rounded-lg py-1 font-bold leading-snug hover:text-brand">{item.name}</Link></h3>
      <p className="text-sm/[1.8] text-muted">مادهٔ مؤثره: {item.active ?? pending}</p>
      <p className="mb-3 text-sm/[1.8] text-muted">حجم: {item.volume ?? pending}</p>
      <div className="mt-auto grid gap-2 border-t border-line pt-2"><p className="text-sm font-bold text-brand"><Price value={item.price} /></p>
        <button type="button" className={`${secondary} px-2!`} disabled={item.stock === false} onClick={() => add(item)} aria-label={`${item.rx ? 'افزودن برای بررسی' : 'افزودن به سبد'}: ${item.name}`}><Icon name="plus" size={16} />{item.rx ? 'افزودن برای بررسی' : 'افزودن'}</button>
      </div>
    </article>)}
  </div></ListState>;
}
