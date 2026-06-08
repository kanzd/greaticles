import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/data/articles";
import ArticleCard from "@/components/ArticleCard";

type ArticlePageProps = {
    params: {
        slug: string;
    };
};

export function generateStaticParams() {
    return articles.map((article) => ({
        slug: article.slug,
    }));
}

export function generateMetadata({ params }: ArticlePageProps) {
    const article = articles.find((item) => item.slug === params.slug);

    if (!article) {
        return {
            title: "Article Not Found",
        };
    }

    return {
        title: `${article.title} | Greaticles`,
        description: article.excerpt,
    };
}

export default function ArticlePage({ params }: ArticlePageProps) {
    const article = articles.find((item) => item.slug === params.slug);

    if (!article) {
        notFound();
    }

    const relatedArticles = articles
        .filter(
            (item) => item.category === article.category && item.slug !== article.slug
        )
        .slice(0, 3);

    const fallbackRelatedArticles = articles
        .filter((item) => item.slug !== article.slug)
        .slice(0, 3);

    const displayedRelatedArticles =
        relatedArticles.length > 0 ? relatedArticles : fallbackRelatedArticles;

    return (
        <main className="min-h-screen bg-slate-50">
            <article>
                <section className="bg-white">
                    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                        <Link
                            href="/"
                            className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                        >
                            ← Back to articles
                        </Link>

                        <div className="mt-10">
                            <div className="mb-5 flex flex-wrap items-center gap-3 text-sm font-bold">
                <span className="rounded-full bg-blue-50 px-4 py-2 text-blue-700">
                  {article.category}
                </span>
                                <span className="text-slate-400">•</span>
                                <span className="text-slate-500">{article.date}</span>
                                <span className="text-slate-400">•</span>
                                <span className="text-slate-500">{article.readTime}</span>
                            </div>

                            <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                {article.title}
                            </h1>

                            <p className="mt-6 text-xl leading-8 text-slate-600">
                                {article.excerpt}
                            </p>

                            <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-sm font-black text-white">
                                    {article.author
                                        .split(" ")
                                        .map((name) => name[0])
                                        .join("")}
                                </div>
                                <div>
                                    <p className="font-black text-slate-950">{article.author}</p>
                                    <p className="text-sm font-medium text-slate-500">
                                        Contributor at Greaticles
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="h-[260px] w-full rounded-[2rem] object-cover shadow-lg sm:h-[420px]"
                        />
                    </div>
                </section>

                <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
                    <div className="prose prose-slate max-w-none prose-headings:font-black prose-p:text-lg prose-p:leading-8 prose-a:font-bold prose-a:text-blue-700">
                        {article.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}

                        <h2>Why this matters</h2>

                        <p>
                            Great publishing experiences are built around clarity. Readers
                            should immediately understand what the site offers, why the
                            content is valuable, and how to continue exploring.
                        </p>

                        <p>
                            This design keeps the interface simple while still feeling modern,
                            premium, and editorial. It can later be connected to a CMS,
                            database, authentication system, or admin dashboard.
                        </p>
                    </div>

                    <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                            Share this article
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            {["Twitter", "LinkedIn", "Facebook", "Copy Link"].map((item) => (
                                <button
                                    key={item}
                                    className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>
            </article>

            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                        Continue Reading
                    </p>
                    <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
                        Related articles
                    </h2>
                </div>

                <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {displayedRelatedArticles.map((relatedArticle) => (
                        <ArticleCard key={relatedArticle.slug} article={relatedArticle} />
                    ))}
                </div>
            </section>
        </main>
    );
}