import type { AssetFormData } from '@/types/film';
import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { Field, inputClass } from './field';

type Props = {
    action: string;
    method: 'post' | 'put';
    initial: AssetFormData;
    categories: string[];
    submitLabel: string;
};

export default function AssetForm({ action, method, initial, categories, submitLabel }: Props) {
    const form = useForm<AssetFormData>(initial);
    const { data, setData, errors, processing } = form;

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
            className="grid max-w-2xl gap-5 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
            <Field label="Equipment tag" error={errors.equipment_tag} hint="Saved in upper case, for example CAM-001.">
                <input
                    className={inputClass}
                    value={data.equipment_tag}
                    onChange={(e) => setData('equipment_tag', e.target.value.toUpperCase())}
                    autoComplete="off"
                />
            </Field>

            <Field label="Category" error={errors.category_name} hint="Pick an existing category or type a new one.">
                <input
                    className={inputClass}
                    list="category-list"
                    value={data.category_name}
                    onChange={(e) => setData('category_name', e.target.value)}
                    autoComplete="off"
                />
                <datalist id="category-list">
                    {categories.map((name) => (
                        <option key={name} value={name} />
                    ))}
                </datalist>
            </Field>

            <Field label="Daily rate" error={errors.daily_rate}>
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    className={inputClass}
                    value={data.daily_rate}
                    onChange={(e) => setData('daily_rate', e.target.value)}
                />
            </Field>

            <div className="flex gap-3">
                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-500 disabled:opacity-60"
                >
                    {submitLabel}
                </button>
                <Link
                    href="/film-assets"
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
