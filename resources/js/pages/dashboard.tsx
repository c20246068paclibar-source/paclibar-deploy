import FilmLayout from '@/components/film/film-layout';
import { formatDate, formatMoney, formatPaymentMethod } from '@/components/film/format';
import type { AssetDispatch, Category } from '@/types/film';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Banknote,
    Boxes,
    CalendarDays,
    ClipboardList,
    PackageCheck,
    ShoppingBag,
    type LucideIcon,
} from 'lucide-react';

type PurchaseRequest = {
    id: number;
    status: string;
    needed_by: string | null;
    preferred_payment_method: string | null;
    user?: { name: string; email: string };
    asset?: { equipment_tag: string; category?: Category };
};

type Props = {
    stats: { assets: number; dispatches: number; out_now: number; revenue: number };
    outNow: AssetDispatch[];
    recent: AssetDispatch[];
    categories: { id: number; name: string; assets_count: number }[];
    purchaseRequests: PurchaseRequest[];
    flash?: { success?: string | null };
};

const panelClass = 'overflow-hidden rounded-xl border border-[#242424] bg-[#111111] shadow-[0_16px_50px_rgba(0,0,0,0.28)]';
const chartColors = ['#f97316', '#fb923c', '#fdba74', '#ea580c', '#facc15', '#c2410c'];

const statTones = {
    violet: {
        card: 'from-orange-500/20 via-orange-500/5 to-[#111111]',
        icon: 'bg-orange-500/15 text-orange-400',
    },
    cyan: {
        card: 'from-amber-400/15 via-orange-500/5 to-[#111111]',
        icon: 'bg-amber-400/15 text-amber-300',
    },
    blue: {
        card: 'from-red-500/15 via-orange-500/5 to-[#111111]',
        icon: 'bg-red-400/15 text-red-300',
    },
    pink: {
        card: 'from-yellow-400/15 via-amber-500/5 to-[#111111]',
        icon: 'bg-yellow-400/15 text-yellow-300',
    },
};

function StatCard({
    label,
    value,
    detail,
    icon: Icon,
    tone,
}: {
    label: string;
    value: string | number;
    detail: string;
    icon: LucideIcon;
    tone: keyof typeof statTones;
}) {
    return (
        <article className={`rounded-xl border border-[#242424] bg-gradient-to-br p-5 shadow-lg ${statTones[tone].card}`}>
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wide text-slate-400">{label}</p>
                    <p className="mt-3 truncate text-3xl font-semibold tracking-tight text-white tabular-nums">{value}</p>
                </div>
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${statTones[tone].icon}`}>
                    <Icon className="size-5" aria-hidden="true" />
                </span>
            </div>
            <p className="mt-3 text-xs text-slate-400">{detail}</p>
        </article>
    );
}

function PanelHeading({ title, detail, href, linkLabel }: { title: string; detail: string; href?: string; linkLabel?: string }) {
    return (
        <div className="flex items-center justify-between gap-4 border-b border-[#242424] px-5 py-4">
            <div>
                <h2 className="text-sm font-semibold text-slate-100">{title}</h2>
                <p className="mt-1 text-xs text-slate-500">{detail}</p>
            </div>
            {href && linkLabel && (
                <Link
                    href={href}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-orange-400 transition hover:text-orange-300"
                >
                    {linkLabel} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
            )}
        </div>
    );
}

type DonutSegment = { label: string; value: number; color: string };

function DonutChart({ segments, total, centerLabel }: { segments: DonutSegment[]; total: number; centerLabel: string }) {
    const radius = 37;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    return (
        <div className="relative size-40 shrink-0">
            <svg viewBox="0 0 100 100" className="size-full -rotate-90" role="img" aria-label={`${centerLabel}: ${total}`}>
                <circle cx="50" cy="50" r={radius} fill="none" stroke="#303030" strokeWidth="10" />
                {total > 0 &&
                    segments.map((segment) => {
                        const length = (segment.value / total) * circumference;
                        const dashOffset = offset;
                        offset += length;

                        return (
                            <circle
                                key={segment.label}
                                cx="50"
                                cy="50"
                                r={radius}
                                fill="none"
                                stroke={segment.color}
                                strokeWidth="10"
                                strokeDasharray={`${length} ${circumference - length}`}
                                strokeDashoffset={-dashOffset}
                            />
                        );
                    })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-semibold text-white tabular-nums">{total}</span>
                <span className="mt-0.5 text-[10px] tracking-wide text-slate-500 uppercase">{centerLabel}</span>
            </div>
        </div>
    );
}

function CategoryChart({ categories }: { categories: Props['categories'] }) {
    const maxCount = Math.max(1, ...categories.map((category) => category.assets_count));

    return (
        <section className={panelClass}>
            <PanelHeading title="Equipment by category" detail="Inventory distribution" href="/film-assets" linkLabel="View inventory" />
            {categories.length === 0 ? (
                <div className="px-5 py-12 text-center">
                    <p className="text-sm text-slate-400">Add equipment to see your inventory breakdown.</p>
                    <Link
                        href="/film-assets/create"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-orange-400 hover:text-orange-300"
                    >
                        Add your first asset <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </div>
            ) : (
                <div className="overflow-x-auto px-5 pt-5 pb-4">
                    <div className="flex h-44 min-w-max items-end gap-4 border-b border-l border-[#333] px-4">
                        {categories.map((category, index) => {
                            const height = category.assets_count === 0 ? 0 : Math.max((category.assets_count / maxCount) * 100, 4);
                            const color = chartColors[index % chartColors.length];

                            return (
                                <div
                                    key={category.id}
                                    className="flex h-full w-14 flex-col items-center justify-end"
                                    aria-label={`${category.name}: ${category.assets_count} assets`}
                                >
                                    <span className="mb-1 text-[11px] font-medium text-slate-300 tabular-nums">{category.assets_count}</span>
                                    <div className="flex h-32 w-full shrink-0 items-end justify-center">
                                        <div
                                            className="w-8 rounded-t-md shadow-[0_0_18px_rgba(249,115,22,0.18)]"
                                            style={{ height: `${height}%`, background: `linear-gradient(to top, ${color}66, ${color})` }}
                                        />
                                    </div>
                                    <span className="mt-2 max-w-14 truncate text-[10px] text-slate-500" title={category.name}>
                                        {category.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}

function InventoryStatus({ assets, outNow }: { assets: number; outNow: number }) {
    const available = assets - outNow;
    const segments = [
        { label: 'Available', value: available, color: '#f97316' },
        { label: 'Checked out', value: outNow, color: '#4b4b4b' },
    ];

    return (
        <section className={panelClass}>
            <PanelHeading title="Inventory status" detail="Equipment availability today" />
            <div className="flex flex-col items-center gap-5 p-5 sm:flex-row sm:justify-center sm:gap-8">
                <DonutChart segments={segments} total={assets} centerLabel="Assets" />
                <ul className="w-full space-y-4 sm:w-auto">
                    {segments.map((segment) => (
                        <li key={segment.label} className="flex min-w-36 items-center justify-between gap-5 text-sm">
                            <span className="flex items-center gap-2 text-slate-400">
                                <span className="size-2.5 rounded-full" style={{ backgroundColor: segment.color }} />
                                {segment.label}
                            </span>
                            <span className="font-semibold text-slate-100 tabular-nums">{segment.value}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function DispatchList({ title, detail, items, empty, href }: { title: string; detail: string; items: AssetDispatch[]; empty: string; href: string }) {
    return (
        <section className={panelClass}>
            <PanelHeading title={title} detail={detail} href={href} linkLabel="View all" />
            {items.length === 0 ? (
                <div className="px-5 py-9 text-center">
                    <p className="text-sm text-slate-400">{empty}</p>
                    <Link
                        href="/asset-dispatches/create"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-orange-400 hover:text-orange-300"
                    >
                        Create a dispatch <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                </div>
            ) : (
                <ul className="divide-y divide-[#242424]">
                    {items.map((dispatch) => (
                        <li key={dispatch.id} className="flex items-center justify-between gap-3 px-5 py-4">
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono text-sm font-semibold text-slate-100">
                                        {dispatch.asset?.equipment_tag ?? 'Equipment'}
                                    </span>
                                    {dispatch.asset?.category?.name && (
                                        <span className="rounded-full bg-[#222] px-2 py-0.5 text-[10px] text-slate-400">
                                            {dispatch.asset.category.name}
                                        </span>
                                    )}
                                </div>
                                <p className="mt-1 truncate text-xs text-slate-400">
                                    {dispatch.production?.title ?? 'Production'}
                                    {dispatch.technician?.name ? ` · ${dispatch.technician.name}` : ''}
                                </p>
                                <p className="mt-1.5 flex items-center gap-1 text-[10px] text-slate-500">
                                    <CalendarDays className="size-3" aria-hidden="true" />
                                    {formatDate(dispatch.checkout_date)} to {formatDate(dispatch.expected_return)}
                                </p>
                            </div>
                            <span className="shrink-0 text-xs font-semibold text-orange-400 tabular-nums">
                                {formatMoney(dispatch.total_rental_fee)}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

function PurchaseRequestList({ items }: { items: PurchaseRequest[] }) {
    return (
        <section className={panelClass}>
            <PanelHeading
                title="Purchase requests"
                detail="Review customer requests and follow up on pricing"
                href="/purchase-requests"
                linkLabel="View all"
            />
            {items.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-slate-400">There are no pending purchase requests.</p>
            ) : (
                <ul className="divide-y divide-[#242424]">
                    {items.map((request) => (
                        <li key={request.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                            <div>
                                <p className="font-mono text-sm font-semibold text-slate-100">{request.asset?.equipment_tag ?? 'Equipment'}</p>
                                <p className="mt-1 text-xs text-slate-400">
                                    {request.asset?.category?.name ?? 'Uncategorized'} · {request.user?.name} ({request.user?.email})
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Needed by {request.needed_by ? formatDate(request.needed_by) : 'Not specified'} ·{' '}
                                    {formatPaymentMethod(request.preferred_payment_method)}
                                </p>
                            </div>
                            <Link
                                href={route('purchase-requests.accept', request.id)}
                                method="patch"
                                as="button"
                                className="inline-flex items-center gap-2 rounded-md bg-orange-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-500"
                            >
                                <ShoppingBag className="size-3.5" aria-hidden="true" />
                                Accept
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

export default function Dashboard({ stats, outNow, recent, categories, purchaseRequests, flash }: Props) {
    return (
        <FilmLayout
            title="Dashboard"
            action={
                <Link
                    href="/asset-dispatches/create"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition hover:from-orange-500 hover:to-amber-400 focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
                >
                    <ClipboardList className="size-4" aria-hidden="true" />
                    New dispatch
                </Link>
            }
        >
            {flash?.success && (
                <p className="mb-4 rounded-md border border-orange-500/20 bg-orange-500/10 px-4 py-3 text-sm text-orange-200" role="status">
                    {flash.success}
                </p>
            )}

            <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Equipment assets" value={stats.assets} detail="Items in your inventory" icon={Boxes} tone="violet" />
                <StatCard label="Total dispatches" value={stats.dispatches} detail="All recorded dispatches" icon={ClipboardList} tone="cyan" />
                <StatCard label="Out on set today" value={stats.out_now} detail="Currently checked out" icon={PackageCheck} tone="blue" />
                <StatCard label="Rental revenue" value={formatMoney(stats.revenue)} detail="Total fees recorded" icon={Banknote} tone="pink" />
            </section>

            <section aria-label="Inventory analytics" className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
                <CategoryChart categories={categories} />
                <InventoryStatus assets={stats.assets} outNow={stats.out_now} />
            </section>

            <section aria-label="Customer purchase requests" className="mt-5">
                <PurchaseRequestList items={purchaseRequests} />
            </section>

            <section aria-label="Dispatch activity" className="mt-5 grid gap-5 xl:grid-cols-2">
                <DispatchList
                    title="Currently out"
                    detail={`${stats.out_now} ${stats.out_now === 1 ? 'dispatch' : 'dispatches'} active today`}
                    items={outNow}
                    empty="No equipment is currently checked out."
                    href="/asset-dispatches"
                />
                <DispatchList
                    title="Recent dispatches"
                    detail="Latest equipment activity"
                    items={recent}
                    empty="No dispatches have been recorded yet."
                    href="/asset-dispatches"
                />
            </section>
        </FilmLayout>
    );
}
