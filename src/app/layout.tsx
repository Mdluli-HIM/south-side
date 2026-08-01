import type { Metadata } from "next";
import "./globals.css";

import { SouthSideLoaderSystem } from "@/components/south-side/south-side-loader-system";
import SouthSideGlobalNav from "@/components/south-side/south-side-global-nav";
import SouthSideCursor from "@/components/south-side/south-side-cursor";

export const metadata: Metadata = {
  title: "Xibelani",
  description:
    "Traditional knee-length pleated skirts and indigenous dance attire of Tsonga women from Limpopo and Mpumalanga, South Africa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <SouthSideLoaderSystem />
        <SouthSideGlobalNav />
        <SouthSideCursor />
        {children}
      </body>
    </html>
  );
}
