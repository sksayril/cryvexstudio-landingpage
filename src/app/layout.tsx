import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://cryvexstudio.com"),
  title: {
    default: "Cryvex Studio - Next-Generation Game Engine",
    template: "%s | Cryvex Studio Game Engine",
  },
  description:
    "Build beyond limits. Create without boundaries. Cryvex Studio is a high-performance, real-time 3D game engine powered by Vulkan 1.3, DirectX 12 Ultimate, and C++20 scripting.",
  keywords: [
    "Game Engine",
    "Cryvex Studio",
    "Vulkan 1.3",
    "DirectX 12 Ultimate",
    "3D Game Development",
    "C++ Game Engine",
    "Shader Graph Editor",
    "Real-Time Rendering",
    "AAA Game Engine",
  ],
  authors: [{ name: "Cryvex Studio Team", url: "https://cryvexstudio.com" }],
  creator: "Cryvex Studio Inc.",
  publisher: "Cryvex Studio Inc.",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/images/logo.jpg", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/images/logo.jpg",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Cryvex Studio - Next-Generation Game Engine",
    description:
      "Build beyond limits. Create without boundaries. Cryvex Studio is a powerful, flexible, and feature-rich game engine built for developers who demand performance, freedom, and next-gen capabilities.",
    url: "https://cryvexstudio.com",
    siteName: "Cryvex Studio",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1920,
        height: 1080,
        alt: "Cryvex Studio Game Engine Banner",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cryvex Studio - Next-Generation Game Engine",
    description:
      "Build beyond limits. Create without boundaries. Cryvex Studio is a next-gen 3D game engine for PC, Console, and Mobile.",
    images: ["/images/hero-bg.jpg"],
    creator: "@CryvexStudio",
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
  alternates: {
    canonical: "https://cryvexstudio.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Cryvex Studio",
    operatingSystem: "Windows, Linux, macOS",
    applicationCategory: "DeveloperApplication",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "1280",
    },
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
    },
    description: "High-performance real-time 3D game engine with DirectX 12 Ultimate, Vulkan 1.3, and C++20 SDK.",
  };

  return (
    <html lang="en" className="h-full bg-[#040814] text-slate-100 antialiased selection:bg-cyan-500 selection:text-black">
      <head>
        <link rel="icon" href="/images/logo.jpg" type="image/jpeg" sizes="any" />
        <link rel="shortcut icon" href="/images/logo.jpg" type="image/jpeg" />
        <link rel="apple-touch-icon" href="/images/logo.jpg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col justify-between bg-sci-fi-gradient relative">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}


