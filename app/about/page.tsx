import type { Metadata } from "next";
import AboutPageClient from "@/components/AboutPageClient";

export const metadata: Metadata = {
  title: "About Us | Liyas Minerals",
  description:
    "Discover Liyas Minerals — crafting pure mineral water and natural flavoured beverages with quality, innovation, and sustainability.",
};

export default function AboutPage() {
  return <AboutPageClient />;
}
