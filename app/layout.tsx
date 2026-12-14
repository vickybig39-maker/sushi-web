
import type { Metadata } from "next";
import "./globals.css";
import "remixicon/fonts/remixicon.css";
import "swiper/css";
import "swiper/css/thumbs";

export const metadata: Metadata = {
  title: "Sushi Restaurant | Authentic Japanese Flavors | Bedimcode",
  description:
    "Sushi restaurant with fresh ingredients and artisanal preparation. Authentic flavors, quality service, and a unique Japanese dining experience.",
  icons: {
    icon: "/assets/img/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
