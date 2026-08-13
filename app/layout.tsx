import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "Aurelle — The Art of Becoming | Luxury Salon Concept, New Delhi",
    description:
      "A fashion-led luxury salon concept for hair, colour, skin rituals, grooming and bridal artistry in New Delhi.",
    alternates: { canonical: "/" },
    openGraph: {
      title: "Aurelle — The Art of Becoming",
      description: "Hair, skin and bridal artistry — considered as one complete expression.",
      type: "website",
      locale: "en_IN",
      url: "/",
      siteName: "Aurelle",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1200,
          height: 630,
          alt: "Aurelle — The art of becoming",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Aurelle — The Art of Becoming",
      description: "A luxury salon concept shaped around artistry, ritual and confidence.",
      images: [`${origin}/og.png`],
    },
    robots: { index: false, follow: false },
  };
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
