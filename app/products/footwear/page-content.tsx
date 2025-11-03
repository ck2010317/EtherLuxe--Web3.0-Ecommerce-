"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CategoryRecommendations from "@/components/category-recommendations"

export default function FootwearPageContent() {
  const [activeTab, setActiveTab] = useState("all")

  const recommendations = [
    {
      name: "Premium Jackets",
      description: "Complete your look with our handcrafted leather jackets",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
      link: "/products/leather",
    },
    {
      name: "Luxury Accessories",
      description: "Add the perfect finishing touches to your outfit",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop",
      link: "/products/accessories",
    },
    {
      name: "Designer Bags",
      description: "Carry your essentials in style with our premium bags",
      image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop",
      link: "/products/bags",
    },
  ]

  return (
    <div className="py-12 bg-white">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Footwear Collection</h2>

          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
                All Styles
              </TabsTrigger>
              <TabsTrigger value="boots" onClick={() => setActiveTab("boots")}>
                Boots
              </TabsTrigger>
              <TabsTrigger value="sneakers" onClick={() => setActiveTab("sneakers")}>
                Sneakers
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our footwear collection features premium handcrafted shoes designed for both style and comfort. Each
                pair is made with the finest materials and comes with a digital certificate of authenticity on the
                blockchain.
              </p>
              <p className="text-muted-foreground">
                From elegant Chelsea boots to minimalist sneakers and rugged hiking boots, our collection offers
                footwear for every occasion and lifestyle.
              </p>
            </TabsContent>
            <TabsContent value="boots" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our premium boots combine timeless style with modern comfort. Crafted from full-grain leather with
                Goodyear welt construction, these boots are designed to last for years while developing a beautiful
                patina.
              </p>
              <p className="text-muted-foreground">
                Each pair features cushioned insoles, durable outsoles, and meticulous attention to detail for the
                perfect balance of style and functionality.
              </p>
            </TabsContent>
            <TabsContent value="sneakers" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our designer sneakers feature clean lines and exceptional craftsmanship. Made from Italian leather with
                comfortable cushioned insoles and durable outsoles, these versatile sneakers pair well with both casual
                and more formal attire.
              </p>
              <p className="text-muted-foreground">
                Each pair is handcrafted by skilled artisans and features unique details that set them apart from
                mass-produced alternatives.
              </p>
            </TabsContent>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Premium Materials</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Full-grain Italian leather</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Goodyear welt construction</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Vibram and leather composite soles</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Memory foam cushioned insoles</span>
                </li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Blockchain Verification</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Digital certificate of authenticity (NFT)</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Verified origin and materials</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Secure ownership transfer</span>
                </li>
                <li className="flex items-start">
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
                    className="h-5 w-5 text-primary mr-2 mt-0.5"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>LUXE token rewards with purchase</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mb-12">
            <Button size="lg">Shop All Footwear</Button>
          </div>
        </div>
      </div>

      <CategoryRecommendations
        title="Complete Your Look"
        description="Pair your new footwear with these complementary products"
        recommendations={recommendations}
      />
    </div>
  )
}
