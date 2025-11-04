import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Valorant Pros from Tier 1 CS",
  description:
    "Discover Valorant esports pros who previously competed in tier 1 Counter-Strike events, including their CS legacies and Valorant achievements."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
