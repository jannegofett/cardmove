import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Optimized font loading with display swap for better performance
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Only preload if needed
});

// Enhanced metadata for SEO and social sharing
export const metadata: Metadata = {
  title: {
    default: "CardMove",
    template: "%s | CardMove",
  },
  description: "A modern card collection showcasing development resources, best practices, and insights.",
  keywords: ["web development", "resources", "best practices", "technology", "design"],
  authors: [{ name: "CardMove Team" }],
  creator: "CardMove",
  publisher: "CardMove",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cardmove.com",
    siteName: "CardMove",
    title: "CardMove - Modern Card Collection",
    description: "A modern card collection showcasing development resources and insights.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CardMove - Modern Card Collection",
    description: "A modern card collection showcasing development resources and insights.",
    creator: "@cardmove",
  },
  metadataBase: new URL("https://cardmove.com"),
};

// Viewport configuration for responsive design
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

interface RootLayoutProps {
  readonly children: React.ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* DNS prefetch for potential external resources */}
        <link rel="dns-prefetch" href="https://api.cardmove.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <div id="root" className="min-h-screen bg-background text-foreground">
          {children}
        </div>
        
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          Skip to main content
        </a>
      </body>
    </html>
  );
};

export default RootLayout;
