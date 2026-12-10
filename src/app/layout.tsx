import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";

import "./globals.css";

const vazirmatn = Vazirmatn({
    variable: "--font-vazirmatn",
    subsets: ["arabic", "latin"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "شاهان چرم | محصولات چرمی",
        template: "%s | شاهان چرم",
    },
    description:
        "خرید محصولات چرمی با طراحی خاص و کیفیت ماندگار از شاهان چرم.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="fa"
            dir="rtl"
            className={`${vazirmatn.variable} antialiased`}
        >
        <body>{children}</body>
        </html>
    );
}