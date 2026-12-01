import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Boxes, ClipboardList } from 'lucide-react';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const user = auth?.user ?? null;
    const homeHref = user?.role === 'admin' ? route('dashboard') : route('film-assets.index');
    const homeLabel = user?.role === 'admin' ? 'Dashboard' : 'Equipment';

    return (
        <div className="dark min-h-screen bg-[#080808] text-slate-100">
            <Head title="Film Equipment" />

            <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
                <Link href={route('home')} className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500 font-serif text-lg font-bold text-black">
                        F
                    </span>
                    <span className="font-serif text-base font-semibold text-white">
                        Film Equipment
                        <span className="block text-xs font-normal text-slate-400">Dispatch management</span>
                    </span>
                </Link>

                <nav aria-label="Account" className="flex items-center gap-2">
                    {user ? (
                        <>
                            <Link
                                href={homeHref}
                                className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-500"
                            >
                                {homeLabel}
                            </Link>
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="rounded-md px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                            >
                                Log out
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                href={route('login')}
                                className="rounded-md px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
                            >
                                Log in
                            </Link>
                            <Link
                                href={route('register')}
                                className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-500"
                            >
                                Register
                            </Link>
                        </>
                    )}
                </nav>
            </header>

            <main className="mx-auto grid min-h-[calc(100vh-88px)] w-full max-w-6xl items-center gap-12 px-5 py-12 sm:px-8 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="max-w-2xl">
                    <p className="text-xs font-semibold tracking-[0.2em] text-orange-400 uppercase">Film dispatch management</p>
                    <h1 className="mt-5 font-serif text-4xl leading-tight font-semibold tracking-tight text-white sm:text-6xl">
                        Keep every production moving.
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
                        Organize your equipment, manage production dispatches, and keep track of every checkout and return in one workspace.
                    </p>

                    {!user && (
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link
                                href={route('register')}
                                className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-orange-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition hover:from-orange-500 hover:to-amber-400"
                            >
                                Create customer account <ArrowRight className="size-4" aria-hidden="true" />
                            </Link>
                            <Link
                                href={route('login')}
                                className="rounded-md border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-white/5"
                            >
                                Log in
                            </Link>
                        </div>
                    )}
                </section>

                <section aria-label="Workspace features" className="grid gap-4">
                    <article className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-orange-500/15 to-[#111111] p-6">
                        <span className="flex size-11 items-center justify-center rounded-xl bg-orange-400/15 text-orange-300">
                            <Boxes className="size-5" aria-hidden="true" />
                        </span>
                        <h2 className="mt-5 font-semibold text-white">Equipment inventory</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-400">Browse equipment, categories, and daily rental rates.</p>
                    </article>
                    <article className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-amber-400/10 to-[#111111] p-6">
                        <span className="flex size-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                            <ClipboardList className="size-5" aria-hidden="true" />
                        </span>
                        <h2 className="mt-5 font-semibold text-white">Production dispatches</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-400">
                            Admins can record checkouts, returns, assigned technicians, and rental fees.
                        </p>
                    </article>
                </section>
            </main>
        </div>
    );
}
