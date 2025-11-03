import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Ethereum } from "@/components/icons/ethereum"

export default function FeaturedProducts() {
  const featuredProducts = [
    {
      id: 1,
      name: "Premium Leather Biker Jacket",
      price: 0.15,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
      category: "leather",
      comingSoon: true,
    },
    {
      id: 12,
      name: "Premium Leather Chelsea Boots",
      price: 0.12,
      image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1935&auto=format&fit=crop",
      category: "footwear",
      comingSoon: true,
    },
    {
      id: 15,
      name: "Premium Leather Backpack",
      price: 0.14,
      image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop",
      category: "bags",
      comingSoon: true,
    },
    {
      id: 10,
      name: "Premium Felt Fedora",
      price: 0.06,
      image: "https://images.unsplash.com/photo-1514327605112-b887c0e61c0a?q=80&w=1974&auto=format&fit=crop",
      category: "accessories",
      comingSoon: true,
    },
  ]

  return (
    <section className="py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Products</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Our most popular styles, handpicked for quality and design.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {featuredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <CardHeader className="p-0 relative">
                <Link href={`/products/${product.category}/${product.id}`}>
                  <img
                    src={product.image || "/placeholder.svg"}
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
        <div className="flex justify-center mt-10">
          <Link href="/products">
            <Button size="lg" variant="outline">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
