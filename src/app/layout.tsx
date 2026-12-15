import type { Metadata } from "next";
import "./globals.css";

import { SouthSideLoaderSystem } from "@/components/south-side/south-side-loader-system";
import SouthSideGlobalNav from "@/components/south-side/south-side-global-nav";

export const metadata: Metadata = {
  title: "Xibelani",
  description:
    "Traditional knee-length pleated skirts and indigenous dance attire of Tsonga women from Limpopo and Mpumalanga, South Africa.",
};

// Runs before first paint so a saved Turquoise mode never flashes Fuchsia.
const themeBootScript = `(function(){try{if(localStorage.getItem("south-theme")==="forest"){document.documentElement.setAttribute("data-south-theme","forest")}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body suppressHydrationWarning>
        <SouthSideLoaderSystem />
        <SouthSideGlobalNav />
        {children}
      </body>
    </html>
  );
}
