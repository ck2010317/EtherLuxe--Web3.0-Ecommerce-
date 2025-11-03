import Link from "next/link"

export default function CategorySection() {
  const categories = [
    {
      name: "Premium Jackets",
      description: "Timeless classics crafted from premium materials",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
      link: "/products/leather",
    },
    {
      name: "Designer Footwear",
      description: "Step up your style with our handcrafted footwear",
      image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1780&auto=format&fit=crop",
      link: "/products/footwear",
    },
    {
      name: "Luxury Accessories",
      description: "Complete your look with our premium accessories",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop",
      link: "/products/accessories",
    },
    {
      name: "Exclusive Bags",
      description: "Functional elegance for every occasion",
      image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop",
      link: "/products/bags",
    },
  ]

  return (
    <section className="py-12 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Shop by Category</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Explore our diverse collection of premium products for every style and occasion.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {categories.map((category) => (
            <div key={category.name} className="relative group overflow-hidden rounded-lg">
              <img
                src={category.image || "/placeholder.svg"}
                alt={category.name}
                className="w-full h-[300px] object-cover transition-transform duration-300 group-hover:scale-110"
                width={300}
                height={400}
              />
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-center mb-4">{category.description}</p>
                <Link href={category.link}>
                  <button className="px-4 py-2 bg-transparent border-2 border-white rounded-md text-white font-medium hover:bg-white hover:text-black">
                    Explore Collection
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
