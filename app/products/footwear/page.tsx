import type { Metadata } from "next"
import CategoryPage from "../[category]/page"
import FootwearPageContent from "./page-content"

export const metadata: Metadata = {
  title: "Designer Footwear | LUXE JACKETS",
  description:
    "Explore our premium collection of handcrafted footwear including Chelsea boots, designer sneakers, and hiking boots.",
}

export default function FootwearPage() {
  return (
    <>
      <CategoryPage params={{ category: "footwear" }} />
      <FootwearPageContent />
    </>
  )
}
