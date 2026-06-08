"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
    GreaticlesArticle,
    GreaticlesUser,
    getCurrentUser,
    getLocalArticles,
    saveLocalArticles,
} from "@/lib/greaticlesStorage";

export default function DashboardPage() {
    const router = useRouter();

    const [user, setUser] = useState<GreaticlesUser | null>(null);
    const [articles, setArticles] = useState<GreaticlesArticle[]>([]);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        const currentUser = getCurrentUser();

        if (!currentUser) {
            router.push("/login");
            return;
        }

        const savedArticles = getLocalArticles();
        const userArticles = savedArticles.filter(
            (article) => article.authorEmail === currentUser.email
        );

        setUser(currentUser);
        setArticles(userArticles);
        setIsCheckingAuth(false);
    }, [router]);

    const totalReadTime = useMemo(() => {
        return articles.reduce((total, article) => {
            const minutes = Number(article.readTime.replace(/\D/g, "")) || 1;
            return total + minutes;
        }, 0);
    }, [articles]);

    function deleteArticle(articleId: string) {
        const confirmed = confirm("Are you sure you want to delete this article?");
        if (!confirmed) return;

        const allArticles = getLocalArticles();
        const updatedArticles = allArticles.filter(
            (article) => article.id !== articleId
        );

        saveLocalArticles(updatedArticles);

        setArticles((currentArticles) =>
            currentArticles.filter((article) => article.id !== articleId)
        );
    }

    if (isCheckingAuth) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-lg font-black text-slate-950">
                        Loading dashboard...
                    </p>
                    <p className="mt-2 text-sm text-slate-500">
                        Checking your Greaticles account.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                                Dashboard
                            </p>

                            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Welcome back, {user?.name}
                            </h1>

                            <p className="mt-4 max-w-2xl text-slate-600">
                                Manage your Greaticles articles, view your published stories,
                                and create something new.
                            </p>
                        </div>

                        <Link
                            href="/create"
                            className="rounded-full bg-slate-950 px-7 py-3 text-center text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                        >
                            Create New Article
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="grid gap-5 md:grid-cols-3">
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-400">
                            Total Articles
                        </p>
                        <p className="mt-3 text-4xl font-black text-slate-950">
                            {articles.length}
                        </p>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-400">
                            Total Read Time
                        </p>
                        <p className="mt-3 text-4xl font-black text-slate-950">
                            {totalReadTime} min
                        </p>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-400">
                            Writer Type
                        </p>
                        <p className="mt-3 text-2xl font-black text-slate-950">
                            {user?.writerType}
                        </p>
                    </div>
                </div>

                <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-2xl font-black text-slate-950">
                                Your Articles
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                All articles created by your logged-in account.
                            </p>
                        </div>

                        <Link
                            href="/view-article"
                            className="rounded-full border border-slate-200 px-5 py-2.5 text-center text-sm font-black text-slate-700 transition hover:bg-slate-50"
                        >
                            View All
                        </Link>
                    </div>

                    {articles.length === 0 ? (
                        <div className="p-10 text-center">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-2xl">
                                ✍️
                            </div>

                            <h3 className="mt-5 text-2xl font-black text-slate-950">
                                No articles yet
                            </h3>

                            <p className="mx-auto mt-3 max-w-md text-slate-600">
                                Create your first article and it will appear here in your
                                dashboard.
                            </p>

                            <Link
                                href="/create"
                                className="mt-6 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                            >
                                Create Article
                            </Link>
                        </div>
                    ) : (
                        <div className="max-h-[620px] overflow-y-auto p-4 sm:p-6">
                            <div className="space-y-5">
                                {articles.map((article) => {
                                    const formattedDate = new Date(
                                        article.createdAt
                                    ).toLocaleDateString("en", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                    });

                                    return (
                                        <div
                                            key={article.id}
                                            className="grid gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 transition hover:bg-white hover:shadow-sm md:grid-cols-[220px_1fr]"
                                        >
                                            <img
                                                src={article.coverImage}
                                                alt={article.title}
                                                className="h-48 w-full rounded-2xl object-cover md:h-full"
                                            />

                                            <div className="flex flex-col justify-between">
                                                <div>
                                                    <div className="mb-3 flex flex-wrap items-center gap-3 text-sm font-bold">
                            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                              {article.category}
                            </span>
                                                        <span className="text-slate-400">•</span>
                                                        <span className="text-slate-500">
                              {formattedDate}
                            </span>
                                                        <span className="text-slate-400">•</span>
                                                        <span className="text-slate-500">
                              {article.readTime}
                            </span>
                                                    </div>

                                                    <h3 className="text-2xl font-black tracking-tight text-slate-950">
                                                        {article.title}
                                                    </h3>

                                                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                                                        {article.subtitle}
                                                    </p>

                                                    <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
                                                        {article.mediaItems.length} media item
                                                        {article.mediaItems.length === 1 ? "" : "s"}
                                                    </p>
                                                </div>

                                                <div className="mt-6 flex flex-wrap gap-3">
                                                    <Link
                                                        href={`/view-article?id=${article.id}`}
                                                        className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-black text-white transition hover:bg-slate-800"
                                                    >
                                                        View
                                                    </Link>

                                                    <button
                                                        type="button"
                                                        onClick={() => deleteArticle(article.id)}
                                                        className="rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-black text-red-600 transition hover:bg-red-50"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}