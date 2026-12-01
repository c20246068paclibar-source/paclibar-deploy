import FilmLayout from '@/components/film/film-layout';
import { formatDate, formatMoney } from '@/components/film/format';
import Pagination from '@/components/film/pagination';
import type { AssetDispatch, Paginated } from '@/types/film';
import { Link, router } from '@inertiajs/react';

type Props = {
    dispatches: Paginated<AssetDispatch>;
    flash?: { success?: string | null };
};

export default function AssetDispatchesIndex({ dispatches, flash }: Props) {
    const remove = (id: number) => {
        if (window.confirm('Delete this dispatch record? This cannot be undone.')) {
            router.delete(`/asset-dispatches/${id}`, { preserveScroll: true });
        }
    };

    return (
        <FilmLayout
            title="Asset dispatches"
            action={
                <Link
                    href="/asset-dispatches/create"
                    className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500"
                >
                    New dispatch
                </Link>
            }
        >
            {flash?.success && (
                <p className="mb-4 rounded-md bg-emerald-100 px-4 py-2 text-sm text-emerald-900" role="status">
                    {flash.success}
                </p>
            )}

            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
                        <tr>
                            <th className="px-4 py-3 font-medium">Equipment</th>
                            <th className="px-4 py-3 font-medium">Production</th>
                            <th className="px-4 py-3 font-medium">Technician</th>
                            <th className="px-4 py-3 font-medium">Checkout</th>
                            <th className="px-4 py-3 font-medium">Return</th>
                            <th className="px-4 py-3 text-right font-medium">Days</th>
                            <th className="px-4 py-3 text-right font-medium">Rate</th>
                            <th className="px-4 py-3 text-right font-medium">Total fee</th>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody>
                        {dispatches.data.length === 0 && (
                            <tr>
                                <td colSpan={9} className="px-4 py-10 text-center text-slate-500">
                                    No dispatches yet. Create the first one to get started.
                                </td>
                            </tr>
                        )}
                        {dispatches.data.map((dispatch) => (
                            <tr key={dispatch.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                                <td className="px-4 py-3">
                                    <div className="font-mono font-medium">{dispatch.asset?.equipment_tag}</div>
                                    <div className="text-xs text-slate-500">{dispatch.asset?.category?.name}</div>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="font-medium">{dispatch.production?.title}</div>
                                    <div className="text-xs text-slate-500">Dir. {dispatch.production?.director_name}</div>
                                </td>
                                <td className="px-4 py-3">{dispatch.technician?.name ?? '-'}</td>
                                <td className="px-4 py-3">{formatDate(dispatch.checkout_date)}</td>
                                <td className="px-4 py-3">{formatDate(dispatch.expected_return)}</td>
                                <td className="px-4 py-3 text-right tabular-nums">{dispatch.rental_days}</td>
                                <td className="px-4 py-3 text-right tabular-nums">{formatMoney(dispatch.asset?.daily_rate)}</td>
                                <td className="px-4 py-3 text-right font-semibold tabular-nums">{formatMoney(dispatch.total_rental_fee)}</td>
                                <td className="px-4 py-3 text-right">
                                    <Link href={`/asset-dispatches/${dispatch.id}/edit`} className="text-orange-600 underline dark:text-orange-400">
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => remove(dispatch.id)}
                                        className="ml-3 text-red-700 underline dark:text-red-400"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Pagination page={dispatches} />
        </FilmLayout>
    );
}
