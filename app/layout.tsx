import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "./globals.css";
import { SiteShell } from "./components/site-shell";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const origin = `${protocol}://${host}`;
  const socialImage = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title: "Aurelle | Indian Bridal Makeup & Women’s Hair Concept, New Delhi",
    description:
      "A fictional women-only New Delhi beauty concept showcasing Indian bridal makeup, bridal hairstyles, women’s haircuts and occasion styling.",
    alternates: { canonical: "/" },
    openGraph: {
      title: "Aurelle — Indian Bridal Makeup & Women’s Hair",
      description: "Indian bridal makeup, bridal hairstyles and women’s haircuts — imagined as one complete look.",
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: "Aurelle",
      images: [
        {
          url: socialImage,
          width: 1731,
          height: 909,
          alt: "Aurelle Indian bridal, hair and beauty editorial preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Aurelle — Indian Bridal Makeup & Women’s Hair",
      description: "A women-only Indian bridal makeup and hair concept for New Delhi.",
      images: [socialImage],
    },
    robots: { index: false, follow: false },
  };
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
