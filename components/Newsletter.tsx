export default function Newsletter() {
    return (
        <section id="newsletter" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-14 text-center shadow-xl sm:px-10">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">
                    Stay Updated
                </p>

                <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Get the best Greaticles delivered to your inbox.
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-slate-300">
                    Join our newsletter for weekly insights on technology, design,
                    business, productivity, and modern digital culture.
                </p>

                <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="min-h-12 flex-1 rounded-full border border-white/10 bg-white px-5 text-sm font-medium text-slate-950 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/30"
                    />
                    <button
                        type="button"
                        className="min-h-12 rounded-full bg-blue-600 px-7 text-sm font-black text-white transition hover:bg-blue-500"
                    >
                        Subscribe
                    </button>
                </form>

                <p className="mt-4 text-xs text-slate-400">
                    No spam. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
}