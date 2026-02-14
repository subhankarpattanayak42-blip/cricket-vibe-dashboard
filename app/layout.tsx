import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Cricket Vibe Dashboard",
    description: "Live T20 Scores & Momentum Analysis",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.className} bg-slate-900 text-white min-h-screen`}>
                <div className="container mx-auto p-4">
                    <header className="mb-8 border-b border-slate-700 pb-4">
                        <h1 className="text-3xl font-bold text-cricketGreen flex items-center gap-2">
                            🏏 Cricket Vibe Dashboard
                        </h1>
                    </header>
                    {children}
                </div>
            </body>
        </html>
    );
}
