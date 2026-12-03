import FilmLayout from '@/components/film/film-layout';
import { formatDate, formatMoney, formatPaymentMethod } from '@/components/film/format';
import Pagination from '@/components/film/pagination';
import type { SharedData } from '@/types';
import type { FilmAsset, Paginated } from '@/types/film';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Boxes, Tags } from 'lucide-react';

type PurchaseRequest = {
    id: number;
    status: string;
    needed_by: string | null;
    preferred_payment_method: string | null;
    asset?: Pick<FilmAsset, 'equipment_tag' | 'category'>;
};

type Props = {
    stats: { assets: number; categories: number };
    assets: FilmAsset[];
    purchaseRequests: Paginated<PurchaseRequest>;
    flash?: { success?: string | null };
};

const panelClass = 'rounded-xl border border-[#242424] bg-[#111111] shadow-[0_16px_50px_rgba(0,0,0,0.28)]';

export default function CustomerDashboard({ stats, assets, purchaseRequests, flash }: Props) {
    const {
        auth: { user },
    } = usePage<SharedData>().props;

    return (
        <FilmLayout
            title="Dashboard"
            action={
                <Link
                    href="/film-assets"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition hover:from-orange-500 hover:to-amber-400"
                >
                    Browse equipment <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            }
        >
            {flash?.success && (
                <p className="mb-4 rounded-md border border-orange-500/20 bg-orange-500/10 px-4 py-3 text-sm text-orange-200" role="status">
                    {flash.success}
                </p>
            )}

            <section aria-label="Welcome" className={`${panelClass} mb-5 bg-gradient-to-br from-orange-500/15 to-[#111111] p-5 sm:p-6`}>
                <p className="text-xs font-semibold tracking-[0.16em] text-orange-400 uppercase">Customer workspace</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-white">Welcome, {user.name}</h2>
                <p className="mt-2 text-sm text-slate-400">
                    Explore the equipment catalog and request a purchase quote. An administrator will follow up with details.
                </p>
            </section>

            <section aria-label="Equipment summary" className="mb-5 grid gap-4 sm:grid-cols-2">
                <article className={`${panelClass} flex items-center justify-between gap-4 bg-gradient-to-br from-orange-500/15 to-[#111111] p-5`}>
                    <div>
                        <p className="text-xs font-medium tracking-wide text-slate-400">Equipment in catalog</p>
                        <p className="mt-3 text-3xl font-semibold text-white tabular-nums">{stats.assets}</p>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
                        <Boxes className="size-5" aria-hidden="true" />
                    </span>
                </article>
                <article className={`${panelClass} flex items-center justify-between gap-4 bg-gradient-to-br from-amber-400/10 to-[#111111] p-5`}>
                    <div>
                        <p className="text-xs font-medium tracking-wide text-slate-400">Equipment categories</p>
                        <p className="mt-3 text-3xl font-semibold text-white tabular-nums">{stats.categories}</p>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                        <Tags className="size-5" aria-hidden="true" />
                    </span>
                </article>
            </section>

            <section aria-label="Your purchase requests" className={`${panelClass} mb-5`}>
                <div className="border-b border-[#242424] px-5 py-4">
                    <h2 className="text-sm font-semibold text-slate-100">Your purchase requests</h2>
                    <p className="mt-1 text-xs text-slate-500">Track requests and administrator decisions.</p>
                </div>
                {purchaseRequests.data.length === 0 ? (
                    <p className="px-5 py-8 text-center text-sm text-slate-400">You haven't sent any purchase requests yet.</p>
                ) : (
                    <ul className="divide-y divide-[#242424]">
                        {purchaseRequests.data.map((request) => {
                            const accepted = request.status === 'accepted';

                            return (
                                <li key={request.id} className="flex items-center justify-between gap-4 px-5 py-4">
                                    <div>
                                        <p className="font-medium text-white">{request.asset?.equipment_tag ?? 'Equipment'}</p>
                                        <p className="mt-1 text-xs text-slate-400">
                                            {request.asset?.category?.name ?? 'Uncategorized'} · Needed by{' '}
                                            {request.needed_by ? formatDate(request.needed_by) : 'Not specified'} ·{' '}
                                            {formatPaymentMethod(request.preferred_payment_method)}
                                        </p>
                                    </div>
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                                            accepted ? 'bg-emerald-500/10 text-emerald-300' : 'bg-orange-500/10 text-orange-300'
                                        }`}
                                    >
                                        {accepted ? 'Accepted' : 'Pending'}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                )}
                <div className="px-5 pb-4">
                    <Pagination page={purchaseRequests} />
                </div>
            </section>

            <section className={panelClass}>
                <div className="flex items-center justify-between gap-4 border-b border-[#242424] px-5 py-4">
                    <div>
                        <h2 className="text-sm font-semibold text-slate-100">Equipment to explore</h2>
                        <p className="mt-1 text-xs text-slate-500">A selection from the equipment catalog</p>
                    </div>
                    <Link href="/film-assets" className="shrink-0 text-xs font-medium text-orange-400 transition hover:text-orange-300">
                        View all
                    </Link>
                </div>
                {assets.length === 0 ? (
                    <p className="px-5 py-10 text-center text-sm text-slate-400">There is no equipment in the catalog yet.</p>
                ) : (
                    <ul className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
                        {assets.map((asset) => (
                            <li key={asset.id} className="rounded-lg border border-[#242424] bg-[#0b0b0b] p-4">
                                <p className="font-mono text-base font-semibold text-orange-200">{asset.equipment_tag}</p>
                                <p className="mt-1 text-xs text-slate-400">{asset.category?.name ?? 'Uncategorized'}</p>
                                <p className="mt-4 text-xs text-slate-500">Daily rate</p>
                                <p className="mt-1 text-sm font-semibold text-slate-100 tabular-nums">{formatMoney(asset.daily_rate)}</p>
                                <Link
                                    href={route('purchase-requests.create', asset.id)}
                                    className="mt-4 w-full rounded-md bg-orange-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-500"
                                >
                                    Choose and request
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </FilmLayout>
    );
}
