import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Art for Water | Drawing Gallery",
  description:
    "Explore 41 original drawings by Yohan Ariza. Choose a favorite and support reforestation in Santander, Colombia, and water protection in the Vélez Province.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
