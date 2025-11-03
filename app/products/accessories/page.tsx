import type { Metadata } from "next"
import CategoryPage from "../[category]/page"
import AccessoriesPageContent from "./page-content"

export const metadata: Metadata = {
  title: "Luxury Accessories | LUXE JACKETS",
  description: "Complete your look with our premium accessories including leather gloves, hats, and wallets.",
}

export default function AccessoriesPage() {
  return (
    <>
      <CategoryPage params={{ category: "accessories" }} />
      <AccessoriesPageContent />
    </>
  )
}
