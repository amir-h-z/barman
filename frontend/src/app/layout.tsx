import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google"; // فونت Inter را با Vazirmatn جایگزین می‌کنیم
import "./globals.css";

// پیکربندی فونت Vazirmatn
const vazirmatn = Vazirmatn({ subsets: ["arabic"], display: "swap" });

export const metadata: Metadata = {
    title: "Barman - پلتفرم هوشمند حمل و نقل",
    description: "اتصال هوشمند رانندگان، صاحبان بار و شرکت‌های حمل و نقل",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fa" dir="rtl">
        <body className={vazirmatn.className}>{children}</body>
        </html>
    );
}