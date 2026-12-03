import type { SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Boxes, ClipboardList, LayoutDashboard, LogOut, ShoppingBag } from 'lucide-react';
import type { PropsWithChildren, ReactNode } from 'react';

const NAV = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/customer-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/film-assets', label: 'Equipment assets', icon: Boxes },
    { href: '/asset-dispatches', label: 'Dispatches', icon: ClipboardList },
    { href: '/purchase-requests', label: 'Purchase requests', icon: ShoppingBag },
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
    const navItems = NAV.filter((item) => {
        if (item.label === 'Dashboard') {
            return item.href === (isAdmin ? '/dashboard' : '/customer-dashboard');
        }

        return isAdmin || item.href === '/film-assets';
    });

    return (
        <div className="dark min-h-screen bg-[#080808] pl-40 text-slate-100 lg:pl-56">
            <Head title={title} />

            <aside className="fixed inset-y-0 left-0 flex w-40 flex-col border-r border-[#222] bg-[#090909] px-3 py-4 text-white lg:w-56 lg:px-3.5 lg:py-5">
                <Link href={isAdmin ? '/dashboard' : '/customer-dashboard'} className="flex items-center gap-2.5">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 font-serif text-base font-bold text-black shadow-sm">
                        F
                    </span>
                    <span className="font-serif text-sm font-semibold text-white">
                        Film Equipment
                        <span className="block text-[10px] font-normal text-slate-400">Dispatch management</span>
                    </span>
                </Link>

                <p className="mt-7 px-2 text-[10px] font-semibold tracking-[0.16em] text-slate-500 uppercase">Workspace</p>
                <nav aria-label="Primary navigation" className="mt-3 flex flex-col gap-1">
                    {navItems.map((item) => {
                        const active = item.label === 'Dashboard' ? url === item.href : url.startsWith(item.href);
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

                <p className="mt-auto px-2 pt-8 text-[10px] leading-4 text-slate-500">
                    Manage equipment and production dispatches.
                </p>
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="mt-4 flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-xs font-medium text-slate-400 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                    <LogOut className="size-3.5 text-orange-400" aria-hidden="true" />
                    <span>Log out</span>
                </Link>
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
