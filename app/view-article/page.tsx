"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    GreaticlesArticle,
    getLocalArticles,
} from "@/lib/greaticlesStorage";

export default function ViewArticlePage() {
    const [articles, setArticles] = useState<GreaticlesArticle[]>([]);
    const [selectedArticle, setSelectedArticle] =
        useState<GreaticlesArticle | null>(null);

    useEffect(() => {
        const localArticles = getLocalArticles();
        setArticles(localArticles);

        const params = new URLSearchParams(window.location.search);
        const articleId = params.get("id");

        if (articleId) {
            const matchedArticle = localArticles.find(
                (article) => article.id === articleId
            );
            setSelectedArticle(matchedArticle || localArticles[0] || null);
        } else {
            setSelectedArticle(localArticles[0] || null);
        }
    }, []);

    if (!selectedArticle) {
        return (
            <main className="min-h-screen bg-slate-50 px-4 py-20 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                        No Articles Yet
                    </p>

                    <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950">
                        You have not created any articles.
                    </h1>

                    <p className="mt-4 text-slate-600">
                        Login or sign up, create an article, and it will appear here.
                    </p>

                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            href="/create"
                            className="rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                        >
                            Create Article
                        </Link>

                        <Link
                            href="/signup"
                            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const formattedDate = new Date(selectedArticle.createdAt).toLocaleDateString(
        "en",
        {
            month: "long",
            day: "numeric",
            year: "numeric",
        }
    );

    return (
        <main className="min-h-screen bg-slate-50">
            <section className="bg-white">
                <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/"
                            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                            ← Back to home
                        </Link>

                        <Link
                            href="/create"
                            className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                        >
                            Create Another Article
                        </Link>
                    </div>

                    <div className="mt-12">
                        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-bold">
              <span className="rounded-full bg-blue-50 px-4 py-2 text-blue-700">
                {selectedArticle.category}
              </span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-500">{formattedDate}</span>
                            <span className="text-slate-400">•</span>
                            <span className="text-slate-500">{selectedArticle.readTime}</span>
                        </div>

                        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">
                            {selectedArticle.title}
                        </h1>

                        <p className="mt-6 max-w-3xl text-xl leading-8 text-slate-600">
                            {selectedArticle.subtitle}
                        </p>

                        <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
                                {selectedArticle.authorName
                                    .split(" ")
                                    .map((name) => name[0])
                                    .join("")}
                            </div>

                            <div>
                                <p className="font-black text-slate-950">
                                    {selectedArticle.authorName}
                                </p>
                                <p className="text-sm font-medium text-slate-500">
                                    Contributor at Greaticles
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
                    <img
                        src={selectedArticle.coverImage}
                        alt={selectedArticle.title}
                        className="h-[280px] w-full rounded-[2rem] object-cover shadow-lg sm:h-[480px]"
                    />
                </div>
            </section>

            <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_300px] lg:px-8">
                <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                    <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:text-lg prose-p:leading-8 prose-a:font-bold prose-a:text-blue-700">
                        {selectedArticle.content.split("\n").map((paragraph, index) => {
                            if (!paragraph.trim()) return null;
                            return <p key={index}>{paragraph}</p>;
                        })}

                        {selectedArticle.mediaItems.length > 0 && (
                            <>
                                <h2>Media</h2>

                                {selectedArticle.mediaItems.map((item) => (
                                    <figure key={item.id}>
                                        {item.type === "image" ? (
                                            <img
                                                src={item.url}
                                                alt={item.caption || "Article image"}
                                                className="rounded-3xl"
                                            />
                                        ) : (
                                            <video
                                                src={item.url}
                                                controls
                                                className="aspect-video w-full rounded-3xl bg-slate-950"
                                            />
                                        )}

                                        {item.caption && <figcaption>{item.caption}</figcaption>}
                                    </figure>
                                ))}
                            </>
                        )}
                    </div>
                </article>

                <aside className="lg:sticky lg:top-28 lg:h-fit">
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                            Your Articles
                        </p>

                        <div className="mt-6 space-y-3">
                            {articles.map((article) => (
                                <button
                                    key={article.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedArticle(article);
                                        window.history.pushState(
                                            null,
                                            "",
                                            `/view-article?id=${article.id}`
                                        );
                                    }}
                                    className={`w-full rounded-2xl border px-4 py-3 text-left transition ${
                                        selectedArticle.id === article.id
                                            ? "border-blue-200 bg-blue-50"
                                            : "border-slate-200 bg-white hover:bg-slate-50"
                                    }`}
                                >
                                    <p className="line-clamp-2 text-sm font-black text-slate-950">
                                        {article.title}
                                    </p>
                                    <p className="mt-1 text-xs font-medium text-slate-500">
                                        {article.category} • {article.readTime}
                                    </p>
                                </button>
                            ))}
                        </div>

                        <div className="mt-7 border-t border-slate-200 pt-6">
                            <p className="text-sm font-black text-slate-950">
                                Share this article
                            </p>

                            <div className="mt-4 grid grid-cols-2 gap-3">
                                {["Twitter", "LinkedIn", "Copy Link", "Save"].map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        className="rounded-full border border-slate-200 px-4 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-50"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>
            </section>
        </main>
    );
}