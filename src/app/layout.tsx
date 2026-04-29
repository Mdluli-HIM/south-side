import type { Metadata } from "next";
import "./globals.css";
import SouthSideGlobalNav from "@/components/south-side/south-side-global-nav";
import SouthSideCursor from "@/components/south-side/south-side-cursor";

export const metadata: Metadata = {
  title: "South Side",
  description: "Cape Town clothing design company.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SouthSideGlobalNav />
        <SouthSideCursor />
        {children}
      </body>
    </html>
  );
}
