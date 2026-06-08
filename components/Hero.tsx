import Link from "next/link";
import { Article } from "@/data/articles";

type HeroProps = {
    article: Article;
};

export default function Hero({ article }: HeroProps) {
    return (
        <section className="relative overflow-hidden bg-slate-950">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.16),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.22),_transparent_35%)]" />

            <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
                <div className="flex flex-col justify-center">
                    <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 shadow-sm backdrop-blur">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        Welcome to Greaticles
                    </div>

                    <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Write, publish, and discover great articles.
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                        Greaticles is a polished article platform for writers, creators,
                        founders, and curious readers.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/create"
                            className="rounded-full bg-white px-7 py-3 text-center text-sm font-black text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-100"
                        >
                            Create Article
                        </Link>

                        <Link
                            href={`/articles/${article.slug}`}
                            className="rounded-full border border-white/20 px-7 py-3 text-center text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                        >
                            Read Featured
                        </Link>
                    </div>
                </div>

                <Link
                    href={`/articles/${article.slug}`}
                    className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur"
                >
                    <div className="overflow-hidden rounded-[1.5rem]">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="h-72 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-96"
                        />
                    </div>

                    <div className="p-5">
                        <div className="mb-3 flex items-center gap-3 text-sm font-semibold text-slate-300">
                            <span>{article.category}</span>
                            <span>•</span>
                            <span>{article.readTime}</span>
                        </div>

                        <h2 className="text-2xl font-black leading-tight text-white">
                            {article.title}
                        </h2>

                        <p className="mt-3 line-clamp-2 text-slate-300">
                            {article.excerpt}
                        </p>
                    </div>
                </Link>
            </div>
        </section>
    );
}