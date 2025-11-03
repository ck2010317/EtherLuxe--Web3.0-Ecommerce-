import type { Metadata } from "next"
import CategoryPage from "../[category]/page"
import BagsPageContent from "./page-content"

export const metadata: Metadata = {
  title: "Exclusive Bags | LUXE JACKETS",
  description:
    "Discover our collection of premium bags including leather backpacks, messenger bags, and travel duffels.",
}

export default function BagsPage() {
  return (
    <>
      <CategoryPage params={{ category: "bags" }} />
      <BagsPageContent />
    </>
  )
}
