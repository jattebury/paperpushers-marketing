import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "NewCo — Family Office Corporate Structure Management",
    template: "%s | NewCo",
  },
  description:
    "NewCo gives family offices a single platform to manage legal entities, ownership hierarchies, CTA/BOI compliance, and multi-generational estate planning.",
  metadataBase: new URL("https://newco.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
