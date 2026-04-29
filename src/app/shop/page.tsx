import type { Metadata } from "next";
import SouthSideShop from "@/components/south-side/south-side-shop";

export const metadata: Metadata = {
  title: "Shop — South Side",
  description:
    "Shop the South Side clothing collection. Order through Instagram using item code and size.",
};

export default function ShopPage() {
  return <SouthSideShop />;
}
