import type { Paginated } from '@/types/film';
import { Link } from '@inertiajs/react';

type Props = { page: Paginated<unknown> };

export default function Pagination({ page }: Props) {
    if (page.total === 0) {
        return null;
    }

    return (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-slate-600 dark:text-slate-400">
                Showing {page.from} to {page.to} of {page.total}
            </p>

            {page.last_page > 1 && (
                <nav className="flex flex-wrap gap-1" aria-label="Pagination">
                    {page.links.map((link, index) => {
                        const classes =
                            'rounded-md border px-3 py-1 ' +
                            (link.active
                                ? 'border-orange-600 bg-orange-600 text-white'
                                : 'border-slate-300 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800');

                        return link.url ? (
                            <Link
                                key={`${link.label}-${index}`}
                                href={link.url}
                                preserveScroll
                                className={classes}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ) : (
                            <span
                                key={`${link.label}-${index}`}
                                className={classes + ' opacity-40'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    })}
                </nav>
            )}
        </div>
    );
}
