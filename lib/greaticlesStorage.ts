export type GreaticlesUser = {
    id: string;
    name: string;
    email: string;
    password: string;
    writerType: string;
};

export type GreaticlesMediaItem = {
    id: number;
    type: "image" | "video";
    url: string;
    caption: string;
};

export type GreaticlesArticle = {
    id: string;
    title: string;
    subtitle: string;
    category: string;
    coverImage: string;
    content: string;
    mediaItems: GreaticlesMediaItem[];
    authorName: string;
    authorEmail: string;
    createdAt: string;
    readTime: string;
};

const USERS_KEY = "greaticles_users";
const CURRENT_USER_KEY = "greaticles_current_user";
const ARTICLES_KEY = "greaticles_articles";

function isBrowser() {
    return typeof window !== "undefined";
}

export function getUsers(): GreaticlesUser[] {
    if (!isBrowser()) return [];
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

export function saveUsers(users: GreaticlesUser[]) {
    if (!isBrowser()) return;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): GreaticlesUser | null {
    if (!isBrowser()) return null;
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || "null");
}

export function setCurrentUser(user: GreaticlesUser) {
    if (!isBrowser()) return;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function logoutUser() {
    if (!isBrowser()) return;
    localStorage.removeItem(CURRENT_USER_KEY);
}

export function getLocalArticles(): GreaticlesArticle[] {
    if (!isBrowser()) return [];
    return JSON.parse(localStorage.getItem(ARTICLES_KEY) || "[]");
}

export function saveLocalArticles(articles: GreaticlesArticle[]) {
    if (!isBrowser()) return;
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
}

export function calculateReadTime(content: string) {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}