import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Ethereum } from "@/components/icons/ethereum"
import { Filter, Grid3X3, List } from "lucide-react"
import { products } from "@/lib/products"

export default function ProductsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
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
            <Button variant="outline" size="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span className="sr-only">Cart</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
                <p className="text-muted-foreground">Browse our collection of premium products</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <Filter className="h-4 w-4" />
                  Filter
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <Grid3X3 className="h-4 w-4" />
                  <span className="sr-only">Grid view</span>
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <List className="h-4 w-4" />
                  <span className="sr-only">List view</span>
                </Button>
              </div>
            </div>

            {/* Category filtering */}
            <div className="flex flex-wrap gap-2 mb-8">
              <Link href="/products">
                <Button variant="outline" className="bg-primary text-primary-foreground">
                  All Products
                </Button>
              </Link>
              <Link href="/products/leather">
                <Button variant="outline">Jackets</Button>
              </Link>
              <Link href="/products/footwear">
                <Button variant="outline">Footwear</Button>
              </Link>
              <Link href="/products/accessories">
                <Button variant="outline">Accessories</Button>
              </Link>
              <Link href="/products/bags">
                <Button variant="outline">Bags</Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <CardHeader className="p-0 relative">
                    <Link href={`/products/${product.category}/${product.id}`}>
                      <img
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-[300px] object-cover transition-all hover:scale-105"
                        width={300}
                        height={400}
                      />
                      {product.comingSoon && (
                        <div className="absolute top-0 left-0 w-full bg-black/70 text-white py-2 px-4 font-semibold">
                          Coming Soon
                        </div>
                      )}
                    </Link>
                  </CardHeader>
                  <CardContent className="p-4">
                    <Link href={`/products/${product.category}/${product.id}`}>
                      <h3 className="font-semibold text-lg mb-2 hover:underline">{product.name}</h3>
                    </Link>
                    <div className="flex items-center">
                      <Ethereum className="h-4 w-4 mr-1" />
                      <span className="font-bold">{product.price} ETH</span>
                    </div>
                  </CardContent>
                  <CardFooter className="p-4 pt-0 flex gap-2">
                    <Button className="w-full" variant="outline">
                      View Details
                    </Button>
                    <Button className="w-full" disabled={product.comingSoon}>
                      {product.comingSoon ? "Coming Soon" : "Add to Cart"}
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-6 md:py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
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
