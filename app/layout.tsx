import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NEUROXON Institute | Kurumsal Beyin Sağlığı & Nöroperformans",
  description:
    "NEUROXON, kurumsal performansı klasik danışmanlık çerçevesinin dışına taşıyan, tıbbi temelli bir nörobilim yapısıdır. M.I.N.D. Protocol ile kurumsal beyin sağlığını yeniden tanımlıyoruz.",
  keywords: [
    "nöroperformans",
    "kurumsal beyin sağlığı",
    "nörobilim",
    "executive health",
    "bilişsel performans",
  ],
  openGraph: {
    title: "NEUROXON Institute | Geleceğin Kurumsal Beyin Sağlığı",
    description:
      "Tıbbi temelli nörobilim yapısı ile kurumsal performansı yeniden tanımlıyoruz.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0e1a] text-slate-100">
        {children}
      </body>
    </html>
  );
}
