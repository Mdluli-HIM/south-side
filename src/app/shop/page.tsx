import type { Metadata } from "next";
import SouthSideShop from "@/components/south-side/south-side-shop";

export const metadata: Metadata = {
  title: "Shop — Xibelani",
  description:
    "Shop traditional and contemporary Xibelani skirts, bridal sets, and Tsonga ceremonial attire. Order through Instagram using item code and size.",
};

export default function ShopPage() {
  return <SouthSideShop />;
}
