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

export const metadata: Metadata = {
  title: "Patcharapon Sangsatra · Freelance developer & technical consultant",
  description: "Requirements, design, build, deployment and audit: I can cover every step, working with your team or leading it. For businesses in Thailand and worldwide.",
  keywords: ["Full Stack Developer", "React Developer", "Next.js", ".NET Developer", "Web Development", "Portfolio", "Patcharapon Sangsatra"],
  authors: [{ name: "Patcharapon Sangsatra" }],
  creator: "Patcharapon Sangsatra",
  publisher: "Patcharapon Sangsatra",
  openGraph: {
    title: "Patcharapon Sangsatra - Full Stack Developer Portfolio",
    description: "Full Stack Developer specializing in web development, enterprise solutions, and modern technologies. View my portfolio of successful projects and technical expertise.",
    type: "website",
    url: "https://patcharapon-san.github.io/",
    siteName: "Patcharapon Sangsatra Portfolio",
    images: [
      {
        url: "https://patcharapon-san.github.io/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Patcharapon Sangsatra - Full Stack Developer Portfolio",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Patcharapon Sangsatra - Full Stack Developer Portfolio",
    description: "Full Stack Developer specializing in web development, enterprise solutions, and modern technologies. View my portfolio and technical expertise.",
    images: ["https://patcharapon-san.github.io/og-image.jpg"],
    creator: "@patcharapon_san",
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
  verification: {
    google: "your-google-verification-code",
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
            <SiteNav />
            <main>{children}</main>
            <SiteFooter />
          </ClientThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
