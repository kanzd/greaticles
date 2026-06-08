"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
    GreaticlesMediaItem,
    GreaticlesUser,
    calculateReadTime,
    getCurrentUser,
    getLocalArticles,
    saveLocalArticles,
} from "@/lib/greaticlesStorage";

export default function CreateArticlePage() {
    const router = useRouter();

    const [user, setUser] = useState<GreaticlesUser | null>(null);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [category, setCategory] = useState("Technology");
    const [coverImage, setCoverImage] = useState("");
    const [content, setContent] = useState("");
    const [mediaType, setMediaType] = useState<"image" | "video">("image");
    const [mediaUrl, setMediaUrl] = useState("");
    const [mediaCaption, setMediaCaption] = useState("");
    const [mediaItems, setMediaItems] = useState<GreaticlesMediaItem[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const currentUser = getCurrentUser();

        if (!currentUser) {
            router.push("/login");
            return;
        }

        setUser(currentUser);
        setIsCheckingAuth(false);
    }, [router]);

    const estimatedReadTime = useMemo(() => {
        return calculateReadTime(content);
    }, [content]);

    function addMediaItem() {
        if (!mediaUrl.trim()) return;

        const newItem: GreaticlesMediaItem = {
            id: Date.now(),
            type: mediaType,
            url: mediaUrl,
            caption: mediaCaption,
        };

        setMediaItems((currentItems) => [...currentItems, newItem]);
        setMediaUrl("");
        setMediaCaption("");
        setMediaType("image");
    }

    function removeMediaItem(id: number) {
        setMediaItems((currentItems) =>
            currentItems.filter((item) => item.id !== id)
        );
    }

    function handlePublish() {
        setError("");

        if (!user) {
            router.push("/login");
            return;
        }

        if (!title.trim() || !subtitle.trim() || !content.trim()) {
            setError("Please add a title, subtitle, and article content.");
            return;
        }

        const newArticle = {
            id: crypto.randomUUID(),
            title,
            subtitle,
            category,
            coverImage:
                coverImage ||
                "https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1600&auto=format&fit=crop",
            content,
            mediaItems,
            authorName: user.name,
            authorEmail: user.email,
            createdAt: new Date().toISOString(),
            readTime: estimatedReadTime,
        };

        const existingArticles = getLocalArticles();
        saveLocalArticles([newArticle, ...existingArticles]);

        router.push(`/view-article?id=${newArticle.id}`);
    }

    if (isCheckingAuth) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                    <p className="text-lg font-black text-slate-950">Checking login...</p>
                    <p className="mt-2 text-sm text-slate-500">
                        Please wait while Greaticles verifies your session.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <section className="border-b border-slate-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                        Create Article
                    </p>

                    <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                                Write a new Greaticles story
                            </h1>
                            <p className="mt-4 max-w-2xl text-slate-600">
                                Logged in as{" "}
                                <span className="font-black text-slate-950">{user?.name}</span>.
                                Your article will be saved locally in this browser.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handlePublish}
                            className="rounded-full bg-slate-950 px-7 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
                        >
                            Publish Article
                        </button>
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:px-8">
                <div className="space-y-6">
                    {error && (
                        <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-700">
                            {error}
                        </div>
                    )}

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-black text-slate-950">
                            Article details
                        </h2>

                        <div className="mt-6 space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Article title
                                </label>
                                <input
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                    type="text"
                                    placeholder="Enter a strong article title"
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Subtitle / excerpt
                                </label>
                                <textarea
                                    value={subtitle}
                                    onChange={(event) => setSubtitle(event.target.value)}
                                    placeholder="Write a short summary for your article"
                                    rows={3}
                                    className="w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-700">
                                        Category
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(event) => setCategory(event.target.value)}
                                        className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    >
                                        <option>Technology</option>
                                        <option>Design</option>
                                        <option>Business</option>
                                        <option>Lifestyle</option>
                                        <option>Productivity</option>
                                        <option>Travel</option>
                                        <option>Education</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-bold text-slate-700">
                                        Cover image URL
                                    </label>
                                    <input
                                        value={coverImage}
                                        onChange={(event) => setCoverImage(event.target.value)}
                                        type="url"
                                        placeholder="https://example.com/image.jpg"
                                        className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <h2 className="text-xl font-black text-slate-950">
                                Article content
                            </h2>

                            <span className="rounded-full bg-slate-100 px-4 py-2 text-xs font-black text-slate-600">
                {estimatedReadTime}
              </span>
                        </div>

                        <textarea
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                            placeholder="Start writing your article here..."
                            rows={14}
                            className="mt-6 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm font-medium leading-7 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                        />
                    </div>

                    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-black text-slate-950">
                            Add image or video
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Add media URLs for now. Later, you can replace this with real file uploads.
                        </p>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Media type
                                </label>
                                <select
                                    value={mediaType}
                                    onChange={(event) =>
                                        setMediaType(event.target.value as "image" | "video")
                                    }
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                >
                                    <option value="image">Image</option>
                                    <option value="video">Video</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-bold text-slate-700">
                                    Media URL
                                </label>
                                <input
                                    value={mediaUrl}
                                    onChange={(event) => setMediaUrl(event.target.value)}
                                    type="url"
                                    placeholder={
                                        mediaType === "image"
                                            ? "https://example.com/image.jpg"
                                            : "https://example.com/video.mp4"
                                    }
                                    className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label className="mb-2 block text-sm font-bold text-slate-700">
                                Caption
                            </label>
                            <input
                                value={mediaCaption}
                                onChange={(event) => setMediaCaption(event.target.value)}
                                type="text"
                                placeholder="Optional caption"
                                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm font-medium outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                            />
                        </div>

                        <button
                            type="button"
                            onClick={addMediaItem}
                            className="mt-5 rounded-full bg-blue-600 px-6 py-3 text-sm font-black text-white transition hover:bg-blue-500"
                        >
                            Add Media
                        </button>

                        {mediaItems.length > 0 && (
                            <div className="mt-7 space-y-4">
                                {mediaItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-3xl border border-slate-200 bg-slate-50 p-4"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-black uppercase tracking-[0.15em] text-slate-500">
                                                    {item.type}
                                                </p>
                                                <p className="mt-1 break-all text-sm font-medium text-slate-700">
                                                    {item.url}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => removeMediaItem(item.id)}
                                                className="rounded-full bg-white px-4 py-2 text-xs font-black text-red-600 shadow-sm transition hover:bg-red-50"
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        {item.caption && (
                                            <p className="mt-3 text-sm text-slate-500">
                                                {item.caption}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <aside className="lg:sticky lg:top-28 lg:h-fit">
                    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                        <div className="border-b border-slate-200 p-6">
                            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
                                Live Preview
                            </p>
                            <h2 className="mt-3 text-2xl font-black text-slate-950">
                                Article preview
                            </h2>
                        </div>

                        {coverImage ? (
                            <img
                                src={coverImage}
                                alt="Article cover preview"
                                className="h-64 w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-64 items-center justify-center bg-slate-100 px-6 text-center">
                                <p className="text-sm font-bold text-slate-400">
                                    Cover image preview will appear here
                                </p>
                            </div>
                        )}

                        <div className="p-6">
                            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm font-bold">
                <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">
                  {category}
                </span>
                                <span className="text-slate-400">•</span>
                                <span className="text-slate-500">{estimatedReadTime}</span>
                            </div>

                            <h3 className="text-2xl font-black tracking-tight text-slate-950">
                                {title || "Your article title will appear here"}
                            </h3>

                            <p className="mt-4 text-slate-600">
                                {subtitle || "Your article subtitle or excerpt will appear here."}
                            </p>

                            <div className="mt-6 border-t border-slate-200 pt-6">
                                <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
                                    {content || "Start writing your article content to preview it here."}
                                </p>
                            </div>

                            {mediaItems.length > 0 && (
                                <div className="mt-6 space-y-5">
                                    {mediaItems.map((item) => (
                                        <figure key={item.id}>
                                            {item.type === "image" ? (
                                                <img
                                                    src={item.url}
                                                    alt={item.caption || "Article image"}
                                                    className="max-h-72 w-full rounded-3xl object-cover"
                                                />
                                            ) : (
                                                <video
                                                    src={item.url}
                                                    controls
                                                    className="max-h-72 w-full rounded-3xl bg-slate-950 object-cover"
                                                />
                                            )}

                                            {item.caption && (
                                                <figcaption className="mt-2 text-center text-xs font-medium text-slate-500">
                                                    {item.caption}
                                                </figcaption>
                                            )}
                                        </figure>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <Link
                        href="/view-article"
                        className="mt-5 block rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-black text-slate-700 shadow-sm transition hover:bg-slate-50"
                    >
                        View Saved Articles
                    </Link>
                </aside>
            </section>
        </main>
    );
}