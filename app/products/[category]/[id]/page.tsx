import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"
import { getProductById } from "@/lib/products"
import { notFound } from "next/navigation"
import ProductClient from "./page-client"

export default function ProductPage({ params }: { params: { category: string; id: string } }) {
  // Get the product based on the ID from the URL
  const productId = Number.parseInt(params.id)
  const product = getProductById(productId)

  // If product doesn't exist, show 404
  if (!product) {
    notFound()
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <ShoppingBag className="h-6 w-6" />
            <span className="text-xl font-bold">ETHER LUXE</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link href="/products" className="text-sm font-medium hover:underline underline-offset-4">
              All Products
            </Link>
            <Link href="/products/leather" className="text-sm font-medium hover:underline underline-offset-4">
              Jackets
            </Link>
            <Link href="/products/footwear" className="text-sm font-medium hover:underline underline-offset-4">
              Footwear
            </Link>
            <Link href="/products/accessories" className="text-sm font-medium hover:underline underline-offset-4">
              Accessories
            </Link>
            <Link href="/products/bags" className="text-sm font-medium hover:underline underline-offset-4">
              Bags
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 py-12">
        <div className="container px-4 md:px-6">
          <ProductClient product={product} />
        </div>
      </main>
      <footer className="border-t py-6 md:py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-6 w-6" />
            <span className="text-lg font-bold">ETHER LUXE</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} ETHER LUXE. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm hover:underline underline-offset-4">
              Terms
            </Link>
            <Link href="#" className="text-sm hover:underline underline-offset-4">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
