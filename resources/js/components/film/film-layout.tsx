import type { SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Boxes, ClipboardList, LayoutDashboard } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';

const NAV = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/film-assets', label: 'Equipment assets', icon: Boxes },
    { href: '/asset-dispatches', label: 'Dispatches', icon: ClipboardList },
];

type Props = PropsWithChildren<{ title: string; action?: ReactNode }>;

export default function FilmLayout({ title, action, children }: Props) {
    const {
        url,
        props: {
            auth: { user },
        },
    } = usePage<SharedData>();
    const isAdmin = user.role === 'admin';

    return (
        <div className="dark min-h-screen bg-[#080808] text-slate-100 lg:pl-56">
            <Head title={title} />

            <aside className="border-b border-[#222] bg-[#090909] px-4 py-4 text-white lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-56 lg:flex-col lg:border-r lg:border-b-0 lg:px-3.5 lg:py-5">
                <Link href={isAdmin ? '/dashboard' : '/film-assets'} className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 font-serif text-base font-bold text-black shadow-sm">
                        F
                    </span>
                    <span className="font-serif text-sm font-semibold text-white">
                        Film Equipment
                        <span className="block text-[10px] font-normal text-slate-400">Dispatch management</span>
                    </span>
                </Link>

                <p className="mt-7 hidden px-2 text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase lg:block">Workspace</p>
                <nav aria-label="Primary navigation" className="mt-3 flex gap-1 overflow-x-auto lg:flex-col">
                    {NAV.filter((item) => isAdmin || item.href === '/film-assets').map((item) => {
                        const active = item.href === '/dashboard' ? url === item.href : url.startsWith(item.href);
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={active ? 'page' : undefined}
                                className={`relative flex shrink-0 items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium transition-colors ${
                                    active
                                        ? 'border-l-2 border-orange-500 bg-gradient-to-r from-orange-500/20 to-orange-500/5 text-orange-100 shadow-sm'
                                        : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-100'
                                }`}
                            >
                                <Icon className={`size-3.5 ${active ? 'text-orange-400' : 'text-slate-500'}`} aria-hidden="true" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <p className="mt-auto hidden px-2 pt-8 text-[10px] leading-4 text-slate-500 lg:block">Manage equipment and production dispatches.</p>
            </aside>

            <main className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                <div
                    className="pointer-events-none absolute -top-40 right-0 size-[32rem] rounded-full bg-orange-600/[0.06] blur-3xl"
                    aria-hidden="true"
                />
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <h1 className="font-serif text-2xl font-semibold text-white">{title}</h1>
                    {action}
                </div>
                {children}
            </main>
        </div>
    );
}
