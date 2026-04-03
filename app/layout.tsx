import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TupangServiceElektronik | Service Elektronik Profesional & Terpercaya",
  description:
    "Tupang Service Elektronik - Solusi perbaikan TV, kulkas, mesin cuci, dan instalasi listrik. Ditangani langsung oleh teknisi ahli dengan hasil yang teliti dan terpercaya. Hubungi kami di 082162703047.",
  keywords: [
    "service elektronik",
    "service TV",
    "tupang service",
    "service kulkas",
    "service mesin cuci",
    "tupang service",
    "reparasi elektronik",
    "teknisi elektronik",
  ],
  authors: [{ name: "TupangServiceElektronik" }],
  openGraph: {
    title: "TupangServiceElektronik | Service Elektronik Profesional",
    description:
      "Service elektronik profesional dan terpercaya. Melayani perbaikan TV, Kulkas, Mesin Cuci dan Instalasi Listrik.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body 
        className="min-h-screen font-[family-name:var(--font-inter)] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
