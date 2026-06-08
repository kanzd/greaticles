export type Article = {
    slug: string;
    title: string;
    excerpt: string;
    content: string[];
    category: string;
    author: string;
    date: string;
    readTime: string;
    image: string;
    featured?: boolean;
};

export const categories = [
    "All",
    "Technology",
    "Design",
    "Business",
    "Lifestyle",
    "Productivity",
];

export const articles: Article[] = [
    {
        slug: "future-of-digital-publishing",
        title: "The Future of Digital Publishing in a Creator-Led World",
        excerpt:
            "Explore how independent creators, newsletters, and AI-assisted workflows are reshaping online publishing.",
        category: "Technology",
        author: "Aarav Mehta",
        date: "June 8, 2026",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1495020689067-958852a7765e?q=80&w=1600&auto=format&fit=crop",
        featured: true,
        content: [
            "Digital publishing has moved far beyond traditional blogs and media companies. Today, independent creators, small teams, and niche communities are building loyal audiences through thoughtful content, strong branding, and consistent distribution.",
            "The biggest shift is ownership. Writers are no longer relying only on large platforms to reach readers. They are building direct relationships through newsletters, memberships, private communities, and personal websites.",
            "AI-assisted workflows are also changing the speed and quality of publishing. From research support to editing and formatting, modern tools allow creators to spend more time on strategy and storytelling.",
            "The future belongs to publishers who combine trust, consistency, and great user experience. A clean reading interface, fast performance, and clear editorial identity are now essential.",
        ],
    },
    {
        slug: "building-better-writing-habits",
        title: "Building Better Writing Habits for Long-Term Consistency",
        excerpt:
            "Simple systems that help writers publish more often without burning out.",
        category: "Productivity",
        author: "Mira Kapoor",
        date: "June 6, 2026",
        readTime: "4 min read",
        image:
            "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1600&auto=format&fit=crop",
        content: [
            "Consistency is one of the hardest parts of writing. Many writers wait for inspiration, but professional publishing requires repeatable systems.",
            "Start by creating a small idea bank. Every time you notice a question, insight, or trend, capture it immediately. This removes the pressure of starting from a blank page.",
            "Next, separate writing from editing. Draft quickly, then revise later with a clearer mind. This keeps momentum high and reduces perfectionism.",
            "Finally, protect your publishing rhythm. Whether you publish once a week or twice a month, your audience should know what to expect.",
        ],
    },
    {
        slug: "why-good-design-builds-trust",
        title: "Why Good Design Builds Trust Before Users Read a Word",
        excerpt:
            "Professional design is not decoration. It shapes credibility, clarity, and user confidence.",
        category: "Design",
        author: "Kabir Sethi",
        date: "June 3, 2026",
        readTime: "5 min read",
        image:
            "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1600&auto=format&fit=crop",
        content: [
            "Users form opinions about a product or publication almost instantly. Before they read your headline, they notice spacing, typography, color, and layout.",
            "Good design reduces friction. It helps readers understand where to look, what matters, and how to continue. This is especially important for article-heavy websites.",
            "Trust is created through consistency. Reusable components, predictable navigation, strong contrast, and thoughtful hierarchy make the experience feel reliable.",
            "A professional article site should feel calm, focused, and editorial. The interface should support the content instead of competing with it.",
        ],
    },
    {
        slug: "startup-content-strategy",
        title: "A Practical Content Strategy for Early-Stage Startups",
        excerpt:
            "How startups can use educational content to earn attention and build authority.",
        category: "Business",
        author: "Riya Sharma",
        date: "May 30, 2026",
        readTime: "7 min read",
        image:
            "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1600&auto=format&fit=crop",
        content: [
            "For early-stage startups, content is not just marketing. It is a way to educate customers, clarify positioning, and build authority in a market.",
            "The best startup content answers real customer questions. Instead of writing generic updates, focus on problems your audience is already trying to solve.",
            "A strong content strategy includes founder insights, product education, comparison articles, customer stories, and practical guides.",
            "Over time, this creates a library of trust. Each article becomes a long-term asset that helps prospects understand your product and your point of view.",
        ],
    },
    {
        slug: "minimalist-lifestyle-online",
        title: "Designing a More Minimalist Digital Lifestyle",
        excerpt:
            "A calmer approach to apps, notifications, content consumption, and online focus.",
        category: "Lifestyle",
        author: "Neha Rao",
        date: "May 27, 2026",
        readTime: "5 min read",
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop",
        content: [
            "A minimalist digital lifestyle is not about deleting every app or avoiding technology. It is about using digital tools intentionally.",
            "Start by auditing your attention. Which apps help you create, learn, or connect? Which ones only create noise?",
            "Reducing notifications is one of the fastest ways to regain focus. Most alerts are not urgent, and many can be checked on your schedule.",
            "Your digital environment should support your priorities. Cleaner screens, fewer distractions, and intentional routines can make technology feel useful again.",
        ],
    },
    {
        slug: "modern-editorial-websites",
        title: "What Modern Editorial Websites Get Right",
        excerpt:
            "Lessons from high-performing editorial products: layout, speed, navigation, and reader experience.",
        category: "Technology",
        author: "Dev Malhotra",
        date: "May 22, 2026",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?q=80&w=1600&auto=format&fit=crop",
        content: [
            "Modern editorial websites are fast, focused, and easy to navigate. They respect the reader’s time and make discovery effortless.",
            "Strong editorial products usually have a clear homepage hierarchy. Featured stories, latest articles, categories, and newsletter prompts are presented with purpose.",
            "Reading pages are equally important. Wide paragraphs, small fonts, and cluttered sidebars make long-form reading difficult.",
            "A great article page should feel like a quiet space. Typography, spacing, and contrast should make the content enjoyable from start to finish.",
        ],
    },
];