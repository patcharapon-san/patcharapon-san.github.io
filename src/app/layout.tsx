import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import "./globals.css";
import ClientThemeProvider from '../components/ClientThemeProvider';
import TokenStyles from "@/design/TokenStyles";
import { COLOR_SCHEME_ATTRIBUTE } from "@/design/theme";
import SiteNav from "@/components/ui/SiteNav";
import SiteFooter from "@/components/ui/SiteFooter";
import Analytics from "@/components/Analytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const SITE_URL = "https://patcharapon-san.github.io";
const TITLE = "Patcharapon Sangsatra · Freelance developer & technical consultant";
const DESCRIPTION = "Give me the problem. I'll take it to production. Requirements, design, build, deployment and audit: I can cover every step, working with your team or leading it.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Freelance developer", "Technical consultant", "Next.js", ".NET", "Azure", "Shopify", "DevOps", "Patcharapon Sangsatra"],
  authors: [{ name: "Patcharapon Sangsatra" }],
  creator: "Patcharapon Sangsatra",
  publisher: "Patcharapon Sangsatra",
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    siteName: "Patcharapon Sangsatra",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Give me the problem. I'll take it to production. Patcharapon Sangsatra, freelance developer and technical consultant" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <TokenStyles />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} antialiased`}>
        <InitColorSchemeScript attribute={COLOR_SCHEME_ATTRIBUTE} defaultMode="light" />
        <AppRouterCacheProvider>
          <ClientThemeProvider>
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <SiteNav />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <SiteFooter />
          </ClientThemeProvider>
        </AppRouterCacheProvider>
        <Analytics />
      </body>
    </html>
  );
}
