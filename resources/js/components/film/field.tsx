import type { ReactNode } from 'react';

export const inputClass =
    'block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 ' +
    'focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/30 ' +
    'dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';

type FieldProps = {
    label: string;
    error?: string;
    hint?: string;
    children: ReactNode;
};

export function Field({ label, error, hint, children }: FieldProps) {
    return (
        <label className="block">
            <span className="text-sm font-medium">{label}</span>
            <div className="mt-1">{children}</div>
            {error ? (
                <p className="mt-1 text-sm text-red-700 dark:text-red-400" role="alert">
                    {error}
                </p>
            ) : (
                hint && <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{hint}</p>
            )}
        </label>
    );
}
