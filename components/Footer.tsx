import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div
                className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
                <div>
                    <Link href="/" className="text-lg font-black text-slate-950">
                        Greaticles
                    </Link>
                    <p className="mt-2 text-sm text-slate-500">
                        A modern article posting website built with Next.js and Tailwind CSS.
                    </p>
                </div>

                <div className="flex flex-wrap gap-5 text-sm font-semibold text-slate-600">
                    <Link href="/dashboard" className="hover:text-slate-950">
                        Dashboard
                    </Link>

                    <Link href="/create" className="hover:text-slate-950">
                        Create
                    </Link>

                    <Link href="/login" className="hover:text-slate-950">
                        Login
                    </Link>

                    <Link href="/signup" className="hover:text-slate-950">
                        Sign Up
                    </Link>
                </div>
            </div>
        </footer>
    );
}