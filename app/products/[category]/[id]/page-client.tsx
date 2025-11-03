"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Ethereum } from "@/components/icons/ethereum"
import { Minus, Plus, Star, Clock } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Product } from "@/lib/products"

export default function ProductClient({ product }: { product: Product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  // const [selectedColor, setSelectedColor] = useState(product.colors[0])

  // // Special handling for the gloves product
  // const isGloves = product.id === 9

  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
      <div className="grid gap-4 md:gap-6">
        <div className="overflow-hidden rounded-lg relative">
          <img
            src={product.images[currentImageIndex] || "/placeholder.svg"}
            alt={product.name}
            className="aspect-square object-cover w-full"
            width={600}
            height={600}
          />
          {product.comingSoon && (
            <div className="absolute top-0 left-0 w-full bg-black/70 text-white py-2 px-4 font-semibold">
              Coming Soon
            </div>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product.images.map((image, index) => (
            <div
              key={index}
              className={`overflow-hidden rounded-lg border cursor-pointer ${
                currentImageIndex === index ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setCurrentImageIndex(index)}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`${product.name} - View ${index + 1}`}
                className="aspect-square object-cover w-full"
                width={150}
                height={150}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:gap-10">
        <div className="grid gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold">{product.name}</h1>
              {product.comingSoon ? (
                <div className="flex items-center gap-2 mt-2">
                  <div className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">Launching: {product.estimatedRelease}</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-0.5">
                    <Star className="w-5 h-5 fill-primary" />
                    <Star className="w-5 h-5 fill-primary" />
                    <Star className="w-5 h-5 fill-primary" />
                    <Star className="w-5 h-5 fill-primary" />
                    <Star className="w-5 h-5 fill-primary stroke-primary" />
                    <span className="ml-2 text-sm font-medium">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="flex items-center text-3xl font-bold">
              <Ethereum className="h-6 w-6 mr-1" />
              <span>{product.price} ETH</span>
            </div>
          </div>
          <div className="grid gap-4 text-sm leading-loose text-muted-foreground">
            <p>{product.description}</p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <h3 className="font-semibold">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button key={size} variant="outline" className="rounded-md" disabled={product.comingSoon}>
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <h3 className="font-semibold">Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <Button key={color} variant="outline" className="rounded-md" disabled={product.comingSoon}>
                    {color}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <h3 className="font-semibold">Quantity</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" disabled={product.comingSoon}>
                  <Minus className="h-3 w-3" />
                  <span className="sr-only">Decrease</span>
                </Button>
                <span className="font-medium">1</span>
                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" disabled={product.comingSoon}>
                  <Plus className="h-3 w-3" />
                  <span className="sr-only">Increase</span>
                </Button>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button size="lg" className="w-full" disabled={product.comingSoon}>
              {product.comingSoon ? "Coming Soon" : "Add to Cart"}
            </Button>
            <Button size="lg" variant="outline" className="w-full" disabled={product.comingSoon}>
              {product.comingSoon ? "Notify Me" : "Buy Now with ETH"}
            </Button>
          </div>

          {product.comingSoon && (
            <div className="p-4 border rounded-md bg-amber-50 text-amber-800 mt-4">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Coming in {product.estimatedRelease}
              </h3>
              <p>
                This product will be available for purchase in {product.estimatedRelease} as part of our official
                product launch. Join our waitlist to be notified when it becomes available and get early access.
              </p>
              <div className="mt-3">
                <Button variant="outline" className="bg-white border-amber-300 hover:bg-amber-50 text-amber-800">
                  Join Waitlist
                </Button>
              </div>
            </div>
          )}
        </div>
        <Tabs defaultValue="details">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="pt-4">
            <div className="grid gap-4 text-sm leading-loose">
              <p>
                This premium product is crafted with attention to detail and quality materials. Each item comes with a
                digital certificate of authenticity as an NFT on the blockchain.
              </p>
            </div>
          </TabsContent>
          <TabsContent value="features" className="pt-4">
            <ul className="grid gap-2 text-sm leading-loose">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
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
                    className="h-4 w-4 text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="shipping" className="pt-4">
            <div className="grid gap-4 text-sm leading-loose">
              <p>We offer worldwide shipping on all orders. Shipping times may vary depending on your location:</p>
              <ul className="grid gap-2">
                <li className="flex items-center gap-2">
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
                    className="h-4 w-4 text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  North America: 3-5 business days
                </li>
                <li className="flex items-center gap-2">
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
                    className="h-4 w-4 text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Europe: 5-7 business days
                </li>
                <li className="flex items-center gap-2">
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
                    className="h-4 w-4 text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Asia Pacific: 7-10 business days
                </li>
                <li className="flex items-center gap-2">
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
                    className="h-4 w-4 text-primary"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Rest of World: 10-14 business days
                </li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
