import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FishCursor from "@/components/FishCursor";

export const metadata: Metadata = {
  title: "Wanderlust | Discover the World",
  description:
    "Explore breathtaking destinations and curated travel packages with Wanderlust — your trusted travel companion.",
  keywords: ["travel", "tourism", "destinations", "vacation", "packages"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <FishCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
