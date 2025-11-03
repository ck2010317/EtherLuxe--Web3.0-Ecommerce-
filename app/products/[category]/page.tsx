import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Ethereum } from "@/components/icons/ethereum"
import { Filter, Grid3X3, List, ShoppingBag } from "lucide-react"
import { products, getAllCategories } from "@/lib/products"
import { notFound } from "next/navigation"

// Define the category titles and descriptions
const categoryInfo = {
  leather: {
    title: "Premium Jackets",
    description: "Explore our collection of handcrafted leather and designer jackets",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
  },
  denim: {
    title: "Denim Jackets",
    description: "Classic and versatile denim jackets for any occasion",
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=1974&auto=format&fit=crop",
  },
  winter: {
    title: "Winter Jackets",
    description: "Stay warm with our insulated and weather-resistant collection",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1974&auto=format&fit=crop",
  },
  footwear: {
    title: "Designer Footwear",
    description: "Step up your style with our premium handcrafted footwear collection",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1780&auto=format&fit=crop",
  },
  accessories: {
    title: "Luxury Accessories",
    description: "Complete your look with our premium accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop",
  },
  bags: {
    title: "Exclusive Bags",
    description: "Functional elegance for every occasion",
    image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop",
  },
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const { category } = params
  const validCategories = getAllCategories()

  // Check if the category exists
  if (!validCategories.includes(category)) {
    notFound()
  }

  // Get info for this category
  const info = categoryInfo[category as keyof typeof categoryInfo] || {
    title: "Products",
    description: "Explore our collection",
    image: "",
  }

  // Filter products by category
  const categoryProducts = products.filter((product) => product.category === category)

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
            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  0
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Category Hero */}
      <div className="relative h-[300px] overflow-hidden">
        <img src={info.image || "/placeholder.svg"} alt={info.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl font-bold mb-2">{info.title}</h1>
          <p className="text-lg max-w-2xl text-center">{info.description}</p>
        </div>
      </div>

      <main className="flex-1">
        <section className="py-12">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Browse {info.title}</h2>
                <p className="text-muted-foreground">{categoryProducts.length} products available</p>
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
                <Button variant="outline">All Products</Button>
              </Link>
              <Link href="/products/leather">
                <Button
                  variant={
                    category === "leather" || category === "denim" || category === "winter" ? "default" : "outline"
                  }
                >
                  Jackets
                </Button>
              </Link>
              <Link href="/products/footwear">
                <Button variant={category === "footwear" ? "default" : "outline"}>Footwear</Button>
              </Link>
              <Link href="/products/accessories">
                <Button variant={category === "accessories" ? "default" : "outline"}>Accessories</Button>
              </Link>
              <Link href="/products/bags">
                <Button variant={category === "bags" ? "default" : "outline"}>Bags</Button>
              </Link>
            </div>

            {categoryProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categoryProducts.map((product) => (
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
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                  <ShoppingBag className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">We couldn't find any products in this category.</p>
                <Link href="/products">
                  <Button>Browse All Products</Button>
                </Link>
              </div>
            )}
          </div>
        </section>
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
