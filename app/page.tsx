"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Hero from "@/components/Hero";
import Newsletter from "@/components/Newsletter";
import { articles } from "@/data/articles";
import {
  GreaticlesArticle,
  getCurrentUser,
  getLocalArticles,
} from "@/lib/greaticlesStorage";

export default function HomePage() {
  const [localArticles, setLocalArticles] = useState<GreaticlesArticle[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const featuredArticle =
      articles.find((article) => article.featured) || articles[0];

  useEffect(() => {
    function loadArticlesFromLocalStorage() {
      setLocalArticles(getLocalArticles());
      setIsLoggedIn(Boolean(getCurrentUser()));
    }

    loadArticlesFromLocalStorage();

    window.addEventListener("storage", loadArticlesFromLocalStorage);
    window.addEventListener("greaticles-auth-change", loadArticlesFromLocalStorage);

    return () => {
      window.removeEventListener("storage", loadArticlesFromLocalStorage);
      window.removeEventListener(
          "greaticles-auth-change",
          loadArticlesFromLocalStorage
      );
    };
  }, []);

  const sortedLocalArticles = useMemo(() => {
    return [...localArticles].sort(
        (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [localArticles]);

  return (
      <main className="min-h-screen bg-slate-100">
        <Hero article={featuredArticle} />

        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                Greaticles Feed
              </p>

              <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Scroll articles like a social feed
              </h1>

              <p className="mt-3 max-w-2xl text-slate-600">
                Articles are loaded directly from your browser localStorage.
              </p>
            </div>

            <div className="flex gap-3">
              <Link
                  href={isLoggedIn ? "/create" : "/signup"}
                  className="rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                {isLoggedIn ? "Create Article" : "Sign Up"}
              </Link>

              {isLoggedIn && (
                  <Link
                      href="/dashboard"
                      className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-black text-slate-700 shadow-sm transition hover:bg-slate-50"
                  >
                    Dashboard
                  </Link>
              )}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8">
          <div className="space-y-8">
            {sortedLocalArticles.length === 0 ? (
                <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-3xl">
                    ✍️
                  </div>

                  <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950">
                    No local articles yet
                  </h2>

                  <p className="mx-auto mt-3 max-w-md text-slate-600">
                    Create your first article and it will appear here in an
                    Instagram-style scrollable feed.
                  </p>

                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href={isLoggedIn ? "/create" : "/signup"}
                        className="rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white transition hover:bg-slate-800"
                    >
                      {isLoggedIn ? "Create Article" : "Create Account"}
                    </Link>

                    <Link
                        href="/login"
                        className="rounded-full border border-slate-200 px-6 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50"
                    >
                      Login
                    </Link>
                  </div>
                </div>
            ) : (
                sortedLocalArticles.map((article) => (
                    <ArticleFeedCard key={article.id} article={article} />
                ))
            )}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-5">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                  Local Stats
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-4xl font-black text-slate-950">
                      {localArticles.length}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      Articles saved locally
                    </p>
                  </div>

                  <div className="border-t border-slate-200 pt-5">
                    <p className="text-4xl font-black text-slate-950">
                      {
                        localArticles.filter(
                            (article) => article.mediaItems.length > 0
                        ).length
                      }
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-500">
                      Articles with media
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 shadow-sm">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">
                  Creator Tools
                </p>

                <h3 className="mt-3 text-2xl font-black text-white">
                  Publish your next article
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Add title, content, cover image, article images, and videos.
                  Everything is stored in localStorage for now.
                </p>

                <Link
                    href={isLoggedIn ? "/create" : "/signup"}
                    className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-slate-100"
                >
                  {isLoggedIn ? "Create Article" : "Get Started"}
                </Link>
              </div>
            </div>
          </aside>
        </section>

        <Newsletter />
      </main>
  );
}

function ArticleFeedCard({ article }: { article: GreaticlesArticle }) {
  const [liked, setLiked] = useState(false);

  const formattedDate = new Date(article.createdAt).toLocaleDateString("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
      <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
              {article.authorName
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
            </div>

            <div>
              <p className="font-black text-slate-950">{article.authorName}</p>
              <p className="text-xs font-medium text-slate-500">
                {article.category} • {formattedDate}
              </p>
            </div>
          </div>

          <Link
              href={`/view-article?id=${article.id}`}
              className="rounded-full border border-slate-200 px-4 py-2 text-xs font-black text-slate-700 transition hover:bg-slate-50"
          >
            Open
          </Link>
        </div>

        <Link href={`/view-article?id=${article.id}`}>
          <img
              src={article.coverImage}
              alt={article.title}
              className="max-h-[680px] w-full object-cover"
          />
        </Link>

        <div className="space-y-5 p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                  type="button"
                  onClick={() => setLiked((currentValue) => !currentValue)}
                  className={`rounded-full px-4 py-2 text-sm font-black transition ${
                      liked
                          ? "bg-red-50 text-red-600"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
              >
                {liked ? "♥ Liked" : "♡ Like"}
              </button>

              <Link
                  href={`/view-article?id=${article.id}`}
                  className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700 transition hover:bg-slate-200"
              >
                💬 Read
              </Link>

              <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                        `${window.location.origin}/view-article?id=${article.id}`
                    );
                    alert("Article link copied!");
                  }}
                  className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700 transition hover:bg-slate-200"
              >
                ↗ Share
              </button>
            </div>

            <p className="text-sm font-bold text-slate-500">
              {article.readTime}
            </p>
          </div>

          <div>
            <Link href={`/view-article?id=${article.id}`}>
              <h2 className="text-2xl font-black tracking-tight text-slate-950 transition hover:text-blue-700 sm:text-3xl">
                {article.title}
              </h2>
            </Link>

            <p className="mt-3 text-base leading-7 text-slate-600">
              {article.subtitle}
            </p>
          </div>

          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="line-clamp-5 whitespace-pre-line text-sm leading-7 text-slate-700">
              {article.content}
            </p>

            <Link
                href={`/view-article?id=${article.id}`}
                className="mt-4 inline-flex text-sm font-black text-blue-700"
            >
              Continue reading →
            </Link>
          </div>

          {article.mediaItems.length > 0 && (
              <div className="space-y-4">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-slate-400">
                  Media
                </p>

                <div className="flex gap-4 overflow-x-auto pb-2">
                  {article.mediaItems.map((item) => (
                      <div
                          key={item.id}
                          className="min-w-[260px] overflow-hidden rounded-3xl border border-slate-200 bg-white"
                      >
                        {item.type === "image" ? (
                            <img
                                src={item.url}
                                alt={item.caption || "Article media"}
                                className="h-56 w-full object-cover"
                            />
                        ) : (
                            <video
                                src={item.url}
                                controls
                                className="h-56 w-full bg-slate-950 object-cover"
                            />
                        )}

                        {item.caption && (
                            <p className="p-3 text-sm font-medium text-slate-600">
                              {item.caption}
                            </p>
                        )}
                      </div>
                  ))}
                </div>
              </div>
          )}
        </div>
      </article>
  );
}