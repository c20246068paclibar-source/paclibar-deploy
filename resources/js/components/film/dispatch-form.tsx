import type { AssetOption, DispatchFormData, Production } from '@/types/film';
import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field, inputClass } from './field';

type Props = {
    action: string;
    method: 'post' | 'put';
    initial: DispatchFormData;
    assets: AssetOption[];
    productions: Production[];
    technicians: string[];
    submitLabel: string;
};

export default function DispatchForm({ action, method, initial, assets, productions, technicians, submitLabel }: Props) {
    const form = useForm<DispatchFormData>(initial);
    const { data, setData, errors, processing } = form;

    const pickProduction = (title: string) => {
        const match = productions.find((p) => p.title === title);

        setData((prev) => ({
            ...prev,
            production_title: title,
            director_name: match ? match.director_name : prev.director_name,
        }));
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();

        if (method === 'put') {
            form.put(action);
        } else {
            form.post(action);
        }
    };

    return (
        <form
            onSubmit={submit}
            className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-900"
        >
            <div className="sm:col-span-2">
                <Field label="Equipment" error={errors.film_asset_id}>
                    <select className={inputClass} value={data.film_asset_id} onChange={(e) => setData('film_asset_id', e.target.value)}>
                        <option value="">Select equipment</option>
                        {assets.map((a) => (
                            <option key={a.id} value={a.id}>
                                {a.label}
                            </option>
                        ))}
                    </select>
                </Field>
            </div>

            <Field label="Production title" error={errors.production_title}>
                <input
                    className={inputClass}
                    list="production-list"
                    value={data.production_title}
                    onChange={(e) => pickProduction(e.target.value)}
                    autoComplete="off"
                />
                <datalist id="production-list">
                    {productions.map((p) => (
                        <option key={p.id} value={p.title} />
                    ))}
                </datalist>
            </Field>

            <Field label="Director" error={errors.director_name}>
                <input
                    className={inputClass}
                    value={data.director_name}
                    onChange={(e) => setData('director_name', e.target.value)}
                    autoComplete="off"
                />
            </Field>

            <div className="sm:col-span-2">
                <Field label="Technician assigned (optional)" error={errors.technician_assigned}>
                    <input
                        className={inputClass}
                        list="technician-list"
                        value={data.technician_assigned}
                        onChange={(e) => setData('technician_assigned', e.target.value)}
                        autoComplete="off"
                    />
                    <datalist id="technician-list">
                        {technicians.map((name) => (
                            <option key={name} value={name} />
                        ))}
                    </datalist>
                </Field>
            </div>

            <Field label="Checkout date" error={errors.checkout_date}>
                <input type="date" className={inputClass} value={data.checkout_date} onChange={(e) => setData('checkout_date', e.target.value)} />
            </Field>

            <Field label="Expected return" error={errors.expected_return}>
                <input type="date" className={inputClass} value={data.expected_return} onChange={(e) => setData('expected_return', e.target.value)} />
            </Field>

            <p className="text-sm text-slate-500 sm:col-span-2 dark:text-slate-400">
                Rental days and the total fee (daily rate x rental days) are calculated automatically when you save.
            </p>

            <div className="flex gap-3 sm:col-span-2">
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 disabled:opacity-60"
                >
                    {submitLabel}
                </button>
                <Link
                    href="/asset-dispatches"
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
