import { Link } from '@inertiajs/react';

interface AuthLayoutProps {
    children: React.ReactNode;
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: AuthLayoutProps) {
    return (
        <div className="dark flex min-h-svh items-center justify-center bg-[#080808] px-4 py-10 sm:px-6">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/[0.06] bg-[#111111] shadow-2xl md:grid-cols-[0.9fr_1.1fr]">
                <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#17120e] via-[#111111] to-[#090909] p-10 text-white md:flex">
                    <div className="absolute -right-20 -bottom-24 size-72 rounded-full border-[40px] border-orange-500/10" />
                    <Link href={route('home')} className="relative flex items-center gap-3">
                        <span className="flex size-11 items-center justify-center rounded-xl bg-orange-500 font-serif text-xl font-bold text-black">
                            F
                        </span>
                        <span className="font-serif text-lg font-semibold">Film Equipment</span>
                    </Link>
                    <div className="relative max-w-sm pb-4">
                        <p className="text-sm font-semibold tracking-[0.2em] text-orange-400 uppercase">Dispatch management</p>
                        <h2 className="mt-4 font-serif text-4xl leading-tight font-semibold">Keep every production moving.</h2>
                        <p className="mt-4 text-sm leading-6 text-slate-300">
                            Manage equipment, productions, and dispatches from one organized workspace.
                        </p>
                    </div>
                </aside>

                <main className="px-6 py-10 sm:px-12 sm:py-12 md:px-10 lg:px-14">
                    <div className="mx-auto w-full max-w-md">
                        <Link href={route('home')} className="mb-8 flex items-center gap-3 md:hidden">
                            <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500 font-serif text-lg font-bold text-black">
                                F
                            </span>
                            <span className="font-serif text-lg font-semibold text-white">Film Equipment</span>
                        </Link>

                        <div className="mb-8 space-y-2">
                            <h1 className="font-serif text-3xl font-semibold tracking-tight text-white">{title}</h1>
                            <p className="text-sm leading-6 text-slate-400">{description}</p>
                        </div>

                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
