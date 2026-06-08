import Link from "next/link";
import { Article } from "@/data/articles";

type ArticleCardProps = {
    article: Article;
};

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <Link
            href={`/articles/${article.slug}`}
            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
            <div className="relative overflow-hidden">
                <img
                    src={article.image}
                    alt={article.title}
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-slate-800 shadow-sm backdrop-blur">
                    {article.category}
                </div>
            </div>

            <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                </div>

                <h3 className="text-xl font-black leading-snug tracking-tight text-slate-950 transition group-hover:text-blue-700">
                    {article.title}
                </h3>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {article.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-700">{article.author}</p>
                    <span className="text-sm font-black text-blue-700">Read more →</span>
                </div>
            </div>
        </Link>
    );
}