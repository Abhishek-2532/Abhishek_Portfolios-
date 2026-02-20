import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
    subsets: ["latin"],
    variable: '--font-inter',
});

export const metadata: Metadata = {
    title: "Your Name - Physics & Technology Portfolio",
    description: "Personal portfolio of an Integrated M.Sc. Physics student specializing in Quantum Technology, Machine Learning, and Web Development.",
    keywords: ["Physics", "Quantum Technology", "Machine Learning", "Web Development", "Portfolio"],
    authors: [{ name: "Your Name" }],
    openGraph: {
        title: "Your Name - Physics & Technology Portfolio",
        description: "Personal portfolio showcasing projects in Physics, Quantum Technology, and Development",
        type: "website",
        locale: "en_US",
    },
    twitter: {
        card: "summary_large_image",
        title: "Your Name - Physics & Technology Portfolio",
        description: "Personal portfolio showcasing projects in Physics, Quantum Technology, and Development",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} antialiased`}>
                <ThemeProvider>
                    <Navbar />
                    <main className="min-h-screen">
                        {children}
                    </main>
                    <Footer />
                </ThemeProvider>
            </body>
        </html>
    );
}
