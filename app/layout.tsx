import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/inter";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import ScrollDebug from "@/components/layout/ScrollDebug";
import RouteScrollReset from "@/components/layout/RouteScrollReset";

export const metadata: Metadata = {
  // Link previews (og:image, twitter:image) must use the public address, not a local dev one.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.ipshitarajkumari.com"),
  title: "Ipshita Rajkumari",
  description: "Ipshita Rajkumari. Events, brands, stories and AI.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-bg text-fg">
        <Nav />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <ScrollDebug />
        <RouteScrollReset />
      </body>
    </html>
  );
}
