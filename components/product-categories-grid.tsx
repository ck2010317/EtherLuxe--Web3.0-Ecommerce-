import Link from "next/link"

export default function ProductCategoriesGrid() {
  return (
    <section className="py-12 md:py-24 bg-gray-50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Explore Our Collections</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Discover premium products for every aspect of your lifestyle
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-xl h-[500px] group">
            <img
              src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop"
              alt="Luxury Jackets"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-3xl font-bold text-white mb-2">Premium Jackets</h3>
              <p className="text-gray-200 mb-4 max-w-md">
                Experience luxurious comfort and style with our handcrafted jackets
              </p>
              <Link href="/products/leather">
                <button className="px-4 py-2 bg-transparent border-2 border-white rounded-md text-white font-medium hover:bg-white hover:text-black">
                  Shop Jackets
                </button>
              </Link>
            </div>
          </div>

          <div className="col-span-1 relative overflow-hidden rounded-xl h-[500px] group">
            <img
              src="https://images.unsplash.com/photo-1638247025967-b4e38f787b76?q=80&w=1935&auto=format&fit=crop"
              alt="Footwear Collection"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
              <h3 className="text-2xl font-bold text-white mb-2">Designer Footwear</h3>
              <p className="text-gray-200 mb-4">Step up your style with our handcrafted footwear</p>
              <Link href="/products/footwear">
                <button className="px-4 py-2 bg-transparent border-2 border-white rounded-md text-white font-medium hover:bg-white hover:text-black">
                  Shop Footwear
                </button>
              </Link>
            </div>
          </div>

          <div className="col-span-1 relative overflow-hidden rounded-xl h-[240px] group">
            <img
              src="https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop"
              alt="Accessories Collection"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-xl font-bold text-white mb-2">Luxury Accessories</h3>
              <Link href="/products/accessories">
                <button className="px-3 py-1.5 bg-transparent border-2 border-white rounded-md text-white font-medium hover:bg-white hover:text-black text-sm">
                  Shop Accessories
                </button>
              </Link>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 relative overflow-hidden rounded-xl h-[240px] group">
            <img
              src="https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop"
              alt="Bags Collection"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
              <h3 className="text-2xl font-bold text-white mb-2">Exclusive Bags</h3>
              <Link href="/products/bags">
                <button className="px-3 py-1.5 bg-transparent border-2 border-white rounded-md text-white font-medium hover:bg-white hover:text-black text-sm">
                  Shop Bags
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
