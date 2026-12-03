import FilmLayout from '@/components/film/film-layout';
import { formatDate, formatPaymentMethod } from '@/components/film/format';
import Pagination from '@/components/film/pagination';
import type { Paginated } from '@/types/film';
import { Link } from '@inertiajs/react';

type PurchaseRequest = {
    id: number;
    status: string;
    created_at: string;
    needed_by: string | null;
    preferred_payment_method: string | null;
    user?: { name: string; email: string };
    asset?: { equipment_tag: string; category?: { name: string } };
};

type Props = { requests: Paginated<PurchaseRequest> };

export default function PurchaseRequests({ requests }: Props) {
    return (
        <FilmLayout title="Purchase requests">
            <section className="overflow-hidden rounded-xl border border-[#242424] bg-[#111111]">
                <div className="border-b border-[#242424] px-5 py-4">
                    <h2 className="text-sm font-semibold text-slate-100">Customer equipment requests</h2>
                    <p className="mt-1 text-xs text-slate-500">Follow up with customers to confirm pricing and purchase details.</p>
                </div>
                {requests.data.length === 0 ? (
                    <p className="px-5 py-10 text-center text-sm text-slate-400">There are no purchase requests yet.</p>
                ) : (
                    <ul className="divide-y divide-[#242424]">
                        {requests.data.map((request) => (
                            <li key={request.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
                                <div>
                                    <p className="font-medium text-white">{request.asset?.equipment_tag ?? 'Equipment'}</p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        {request.asset?.category?.name ?? 'Uncategorized'} · {request.user?.name} ({request.user?.email})
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Needed by {request.needed_by ? formatDate(request.needed_by) : 'Not specified'} ·{' '}
                                        {formatPaymentMethod(request.preferred_payment_method)}
                                    </p>
                                </div>
                                <span className="rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-300">
                                    {request.status}
                                </span>
                                {request.status === 'pending' && (
                                    <Link
                                        href={route('purchase-requests.accept', request.id)}
                                        method="patch"
                                        as="button"
                                        className="rounded-md bg-orange-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-orange-500"
                                    >
                                        Accept
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
            <Pagination page={requests} />
        </FilmLayout>
    );
}
