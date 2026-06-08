type CategoryFilterProps = {
    categories: string[];
};

export default function CategoryFilter({ categories }: CategoryFilterProps) {
    return (
        <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => (
                <button
                    key={category}
                    className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition ${
                        index === 0
                            ? "bg-slate-950 text-white shadow-sm"
                            : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                >
                    {category}
                </button>
            ))}
        </div>
    );
}