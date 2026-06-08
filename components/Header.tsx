"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    GreaticlesUser,
    getCurrentUser,
    logoutUser,
} from "@/lib/greaticlesStorage";

export default function Header() {
    const [user, setUser] = useState<GreaticlesUser | null>(null);

    useEffect(() => {
        setUser(getCurrentUser());

        function handleAuthChange() {
            setUser(getCurrentUser());
        }

        window.addEventListener("storage", handleAuthChange);
        window.addEventListener("greaticles-auth-change", handleAuthChange);

        return () => {
            window.removeEventListener("storage", handleAuthChange);
            window.removeEventListener("greaticles-auth-change", handleAuthChange);
        };
    }, []);

    function handleLogout() {
        logoutUser();
        setUser(null);
        window.dispatchEvent(new Event("greaticles-auth-change"));
    }

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">
                        G
                    </div>

                    <div>
                        <p className="text-lg font-black tracking-tight text-slate-950">
                            Greaticles
                        </p>
                        <p className="hidden text-xs font-medium text-slate-500 sm:block">
                            Great articles, better ideas
                        </p>
                    </div>
                </Link>

                <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
                    <Link href="/" className="transition hover:text-slate-950">
                        Home
                    </Link>

                    <Link href="/#articles" className="transition hover:text-slate-950">
                        Articles
                    </Link>

                    <Link href="/view-article" className="transition hover:text-slate-950">
                        View Article
                    </Link>

                    <Link href="/create" className="transition hover:text-slate-950">
                        Create
                    </Link>

                    {user && (
                        <Link href="/dashboard" className="transition hover:text-slate-950">
                            Dashboard
                        </Link>
                    )}
                </nav>

                <div className="flex items-center gap-3">
                    {user ? (
                        <>
                            <Link
                                href="/dashboard"
                                className="hidden rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700 transition hover:bg-blue-100 sm:inline-flex"
                            >
                                Dashboard
                            </Link>

                            <span className="hidden text-sm font-bold text-slate-700 lg:inline">
                Hi, {user.name.split(" ")[0]}
              </span>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                className="hidden rounded-full px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-100 sm:inline-flex"
                            >
                                Login
                            </Link>

                            <Link
                                href="/signup"
                                className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}