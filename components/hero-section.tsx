import Link from "next/link"
import { ChevronRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-black text-white">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm">New Collection</div>
            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
              Premium Lifestyle Products for the Discerning
            </h1>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-gray-300">
              Discover our exclusive collection of handcrafted jackets, footwear, accessories, and bags. Each purchase
              is secured on the blockchain with a digital certificate of authenticity.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/products">
                <button className="h-11 px-8 py-2 bg-primary text-white font-medium rounded-md hover:bg-primary/90 flex items-center">
                  Shop Collection
                  <ChevronRight className="ml-2 h-4 w-4" />
                </button>
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop"
              alt="Premium lifestyle products"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
              width={550}
              height={450}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
