import FilmLayout from '@/components/film/film-layout';
import { formatMoney } from '@/components/film/format';
import Pagination from '@/components/film/pagination';
import type { SharedData } from '@/types';
import type { FilmAsset, Paginated } from '@/types/film';
import { Link, router, usePage } from '@inertiajs/react';

type Props = {
    assets: Paginated<FilmAsset>;
    flash?: { success?: string | null };
};

export default function FilmAssetsIndex({ assets, flash }: Props) {
    const {
        auth: { user },
    } = usePage<SharedData>().props;
    const isAdmin = user.role === 'admin';

    const remove = (asset: FilmAsset) => {
        if (window.confirm(`Delete ${asset.equipment_tag}? Its dispatch records will be deleted too.`)) {
            router.delete(`/film-assets/${asset.id}`, { preserveScroll: true });
        }
    };

    return (
        <FilmLayout
            title="Equipment assets"
            action={
                isAdmin ? (
                    <Link
                        href="/film-assets/create"
                        className="rounded-md bg-orange-800 px-4 py-2 text-sm font-medium text-white hover:bg-orange-900"
                    >
                        Add equipment
                    </Link>
                ) : undefined
            }
        >
            {flash?.success && (
                <p className="mb-4 rounded-md bg-emerald-100 px-4 py-2 text-sm text-emerald-900" role="status">
                    {flash.success}
                </p>
            )}

            {assets.data.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900">
                    No equipment yet. Add the first asset to get started.
                </div>
            ) : (
                <div className={`grid gap-4 ${isAdmin ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2'}`}>
                    {assets.data.map((asset) => (
                        <article
                            key={asset.id}
                            className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
                        >
                            <div className="flex items-start justify-between gap-3 border-b border-orange-100 bg-orange-50 px-5 py-4 dark:border-orange-950 dark:bg-orange-950/30">
                                <div className="min-w-0">
                                    <p className="font-mono text-lg font-semibold text-orange-950 dark:text-orange-200">{asset.equipment_tag}</p>
                                    <span className="mt-2 inline-flex rounded-full border border-orange-200 bg-white px-2.5 py-1 text-xs font-medium text-orange-800 dark:border-orange-900 dark:bg-slate-900 dark:text-orange-300">
                                        {asset.category?.name}
                                    </span>
                                </div>
                                <span className="shrink-0 rounded-lg border border-orange-200 bg-white px-3 py-1.5 text-xs font-semibold text-orange-800 dark:border-orange-900 dark:bg-slate-900 dark:text-orange-300">
                                    Asset
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3 p-4">
                                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                                    <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">Daily rate</p>
                                    <p className="mt-1 text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                                        {formatMoney(asset.daily_rate)}
                                    </p>
                                </div>
                                {isAdmin && (
                                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                                        <p className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">Dispatches</p>
                                        <div className="mt-1 flex items-center gap-2">
                                            <span className="text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                                                {asset.dispatches_count}
                                            </span>
                                            <Link
                                                href={`/asset-dispatches/create?film_asset_id=${asset.id}`}
                                                className="text-sm font-medium text-orange-700 underline decoration-orange-300 underline-offset-2 hover:text-orange-900 dark:text-orange-300 dark:hover:text-orange-200"
                                            >
                                                Dispatch
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {isAdmin && (
                                <div className="flex justify-end gap-2 border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm dark:border-slate-800 dark:bg-slate-900">
                                    <Link
                                        href={`/film-assets/${asset.id}/edit`}
                                        className="rounded-md border border-orange-200 bg-white px-3 py-1.5 font-medium text-orange-800 hover:bg-orange-50 dark:border-orange-900 dark:bg-slate-800 dark:text-orange-300 dark:hover:bg-slate-700"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => remove(asset)}
                                        className="rounded-md border border-rose-200 bg-white px-3 py-1.5 font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:bg-slate-800 dark:text-rose-400 dark:hover:bg-slate-700"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                            {!isAdmin && (
                                <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                                    <Link
                                        href={route('purchase-requests.create', asset.id)}
                                        className="w-full rounded-md bg-orange-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-orange-500"
                                    >
                                        Choose and request
                                    </Link>
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}

            <Pagination page={assets} />
        </FilmLayout>
    );
}
