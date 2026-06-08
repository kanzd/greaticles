"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import {
    GreaticlesUser,
    getUsers,
    saveUsers,
    setCurrentUser,
} from "@/lib/greaticlesStorage";

export default function SignupPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [writerType, setWriterType] = useState("Independent Writer");
    const [error, setError] = useState("");

    function handleSignup(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        if (!name.trim() || !email.trim() || !password.trim()) {
            setError("Please fill in all required fields.");
            return;
        }

        const users = getUsers();
        const existingUser = users.find(
            (user) => user.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            setError("An account with this email already exists. Please login.");
            return;
        }

        const newUser: GreaticlesUser = {
            id: crypto.randomUUID(),
            name,
            email,
            password,
            writerType,
        };

        saveUsers([...users, newUser]);
        setCurrentUser(newUser);

        window.dispatchEvent(new Event("greaticles-auth-change"));
        router.push("/create");
    }

    return (
        <main className="min-h-screen bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl lg:grid-cols-2">
                <section className="p-6 sm:p-10 lg:p-12">
                    <div className="mx-auto max-w-md">
                        <div className="mb-8">
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                                Sign Up
                            </p>
                            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                                Create your Greaticles account
                            </h2>
                            <p className="mt-3 text-slate-500">
                                After signup, you will be taken directly to create your first article.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSignup} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Full name
                                </label>
                                <input
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    type="text"
                                    placeholder="Your name"
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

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
                                    placeholder="Create a password"
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Writer type
                                </label>
                                <select
                                    value={writerType}
                                    onChange={(event) => setWriterType(event.target.value)}
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                >
                                    <option>Independent Writer</option>
                                    <option>Founder</option>
                                    <option>Designer</option>
                                    <option>Developer</option>
                                    <option>Student</option>
                                    <option>Business Professional</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="h-12 w-full rounded-2xl bg-slate-950 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                            >
                                Create Account
                            </button>
                        </form>

                        <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-center">
                            <p className="text-sm text-slate-600">
                                Already have an account?{" "}
                                <Link href="/login" className="font-black text-blue-700">
                                    Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </section>

                <section className="relative hidden bg-slate-950 p-12 lg:block">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(59,130,246,0.32),_transparent_35%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.12),_transparent_35%)]" />

                    <div className="relative flex h-full flex-col justify-between">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-xl font-black text-slate-950">
                                G
                            </div>
                            <span className="text-xl font-black text-white">Greaticles</span>
                        </Link>

                        <div>
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">
                                Join the platform
                            </p>
                            <h1 className="mt-4 text-4xl font-black tracking-tight text-white">
                                Publish stories that look beautiful from the first click.
                            </h1>
                            <p className="mt-5 max-w-md text-slate-300">
                                Build your profile, create rich articles, and share your ideas.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}