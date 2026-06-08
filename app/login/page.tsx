"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { getUsers, setCurrentUser } from "@/lib/greaticlesStorage";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        const users = getUsers();

        const matchedUser = users.find(
            (user) =>
                user.email.toLowerCase() === email.toLowerCase() &&
                user.password === password
        );

        if (!matchedUser) {
            setError("Invalid email or password. Please try again.");
            return;
        }

        setCurrentUser(matchedUser);

        window.dispatchEvent(new Event("greaticles-auth-change"));
        router.push("/create");
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
                <section className="relative hidden bg-slate-950 p-12 lg:block">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.32),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.12),_transparent_35%)]" />

                    <div className="relative flex h-full flex-col justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl font-black text-slate-950">
                                G
                            </div>
                            <span className="text-xl font-black text-white">Greaticles</span>
                        </Link>

                        <div>
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">
                                Welcome Back
                            </p>
                            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">
                                Continue writing and discovering meaningful stories.
                            </h1>
                            <p className="mt-5 max-w-md text-slate-300">
                                Login to create articles and view your saved stories.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="p-6 sm:p-10 lg:p-12">
                    <div className="mx-auto max-w-md">
                        <div className="mb-8">
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                                Login
                            </p>
                            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                                Access your account
                            </h2>
                            <p className="mt-3 text-slate-500">
                                Login with the account you created on the signup page.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Email address
                                </label>
                                <input
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    type="email"
                                    placeholder="you@example.com"
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Password
                                </label>
                                <input
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    type="password"
                                    placeholder="Enter your password"
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <button
                                type="submit"
                                className="h-12 w-full rounded-2xl bg-slate-950 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                            >
                                Login
                            </button>
                        </form>

                        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-center">
                            <p className="text-sm text-slate-600">
                                Do not have an account?{" "}
                                <Link href="/signup" className="font-black text-blue-700">
                                    Create one
                                </Link>
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}