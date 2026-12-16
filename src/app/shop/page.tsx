import type { Metadata } from "next";
import SouthSideShop from "@/components/south-side/south-side-shop";
import { contact } from "@/config/contact";

export const metadata: Metadata = {
  title: "Shop — Xibelani",
  description: `Shop traditional and contemporary Xibelani skirts, bridal sets, and Tsonga ceremonial attire. ${
    contact.ordersOpen
      ? "Order through Instagram using item code and size."
      : "Ordering opens soon on Instagram."
  }`,
};

export default function ShopPage() {
  return <SouthSideShop />;
}
