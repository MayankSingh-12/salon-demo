import type { Metadata } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const origin = `${protocol}://${host}`;
  const socialImage = "https://images.pexels.com/photos/18186525/pexels-photo-18186525.jpeg?auto=compress&cs=tinysrgb&w=1600";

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
          url: socialImage,
          width: 1600,
          height: 1162,
          alt: "Hands creating a precise haircut for the Aurelle salon concept",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Aurelle — The Art of Becoming",
      description: "A luxury salon concept shaped around artistry, ritual and confidence.",
      images: [socialImage],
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
