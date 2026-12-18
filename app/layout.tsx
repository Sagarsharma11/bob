import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Bebas_Neue, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// export const metadata: Metadata = {
//   title: 'Blasters of Bharat - Cricket Blog',
//   description: 'Your ultimate cricket knowledge hub with expert tips, analysis, and insights',
//   keywords: ['cricket', 'IPL', 'sports', 'fantasy cricket', 'coaching'],
// };

export const metadata: Metadata = {
  metadataBase: new URL("https://blastersofbharat.vercel.app"),

  title: {
    default: "Blasters of Bharat | Weekend Cricket Matches & Player Stats",
    template: "%s | Blasters of Bharat",
  },

  description:
    "Blasters of Bharat is a weekend cricket community sharing match highlights, player stats, scorecards, and cricket moments from local matches in India.",

  keywords: [
    "weekend cricket India",
    "local cricket matches Bangalore",
    "cricket match stats",
    "cricket scorecard app",
    "amateur cricket team India",
    "Blasters of Bharat",
  ],

  openGraph: {
    title: "Blasters of Bharat | Weekend Cricket Matches",
    description:
      "Explore match scorecards, player stats, and cricket highlights from weekend cricket games.",
    url: "https://blastersofbharat.vercel.app",
    siteName: "Blasters of Bharat",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Blasters of Bharat Cricket",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Blasters of Bharat",
    description: "Weekend cricket, stats & match highlights",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "https://blastersofbharat.vercel.app",
  },

  category: "sports",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable}`}
    >
      <head>
        {/* Apply the saved theme before paint so the page does not flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=localStorage.getItem('darkMode');if(d==='true'||(d===null&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-slate-50 text-ink-900 transition-colors duration-300 dark:bg-ink-950 dark:text-slate-100">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
