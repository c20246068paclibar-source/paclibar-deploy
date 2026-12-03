import FilmLayout from '@/components/film/film-layout';
import { Field, inputClass } from '@/components/film/field';
import { formatMoney } from '@/components/film/format';
import type { FilmAsset } from '@/types/film';
import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Props = { asset: Pick<FilmAsset, 'id' | 'equipment_tag' | 'daily_rate' | 'category'> };

const paymentMethods = [
    { value: 'cash', label: 'Cash' },
    { value: 'e_wallet', label: 'E-wallet' },
    { value: 'gcash', label: 'GCash' },
];

export default function CreatePurchaseRequest({ asset }: Props) {
    const form = useForm({
        film_asset_id: asset.id,
        needed_by: '',
        preferred_payment_method: '',
    });
    const { data, setData, errors, processing } = form;
    const now = new Date();
    const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post(route('purchase-requests.store'));
    };

    return (
        <FilmLayout title="Purchase request">
            <form
                onSubmit={submit}
                className="grid max-w-2xl gap-5 rounded-xl border border-[#242424] bg-[#111111] p-5 shadow-[0_16px_50px_rgba(0,0,0,0.28)] sm:p-6"
            >
                <section className="rounded-lg border border-orange-500/20 bg-orange-500/10 p-4">
                    <p className="text-xs font-semibold tracking-wide text-orange-300 uppercase">Selected equipment</p>
                    <p className="mt-2 font-mono text-lg font-semibold text-white">{asset.equipment_tag}</p>
                    <p className="mt-1 text-sm text-slate-400">{asset.category?.name ?? 'Uncategorized'}</p>
                    <p className="mt-3 text-xs text-slate-500">Listed daily rate</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{formatMoney(asset.daily_rate)}</p>
                </section>

                <Field label="Date you need the equipment" error={errors.needed_by}>
                    <input
                        type="date"
                        min={minDate}
                        required
                        className={inputClass}
                        value={data.needed_by}
                        onChange={(event) => setData('needed_by', event.target.value)}
                    />
                </Field>

                <Field
                    label="Preferred payment method"
                    error={errors.preferred_payment_method}
                    hint="This is a preference only. The administrator will confirm payment details; no payment is taken now."
                >
                    <select
                        required
                        className={inputClass}
                        value={data.preferred_payment_method}
                        onChange={(event) => setData('preferred_payment_method', event.target.value)}
                    >
                        <option value="">Choose a payment method</option>
                        {paymentMethods.map((method) => (
                            <option key={method.value} value={method.value}>
                                {method.label}
                            </option>
                        ))}
                    </select>
                </Field>

                <div className="flex flex-wrap gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-500 disabled:opacity-60"
                    >
                        Send purchase request
                    </button>
                    <Link
                        href="/film-assets"
                        className="rounded-md border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800"
                    >
                        Cancel
                    </Link>
                </div>
            </form>
        </FilmLayout>
    );
}
