import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
    title: "Greaticles - Write and Discover Great Articles",
    description:
        "A professional article posting website built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body>
        <Header />
        {children}
        <Footer />
        </body>
        </html>
    );
}