import type { Metadata } from "next";
import SouthSideArchive from "@/components/south-side/south-side-archive";

export const metadata: Metadata = {
  title: "Archive — Xibelani",
  description:
    "Explore the Xibelani collection archive — traditional skirts, colour meanings, styles, and selected pieces from Limpopo and Mpumalanga.",
};

export default function ArchivePage() {
  return <SouthSideArchive />;
}
