"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CategoryRecommendations from "@/components/category-recommendations"

export default function BagsPageContent() {
  const [activeTab, setActiveTab] = useState("all")

  const recommendations = [
    {
      name: "Premium Jackets",
      description: "Complete your look with our handcrafted leather jackets",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop",
      link: "/products/leather",
    },
    {
      name: "Designer Footwear",
      description: "Step up your style with our premium footwear collection",
      image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1780&auto=format&fit=crop",
      link: "/products/footwear",
    },
    {
      name: "Luxury Accessories",
      description: "Add the perfect finishing touches to your outfit",
      image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1974&auto=format&fit=crop",
      link: "/products/accessories",
    },
  ]

  return (
    <div className="py-12 bg-white">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Bags Collection</h2>

          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
                All Bags
              </TabsTrigger>
              <TabsTrigger value="backpacks" onClick={() => setActiveTab("backpacks")}>
                Backpacks
              </TabsTrigger>
              <TabsTrigger value="messenger" onClick={() => setActiveTab("messenger")}>
                Messenger & Duffel
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our bags collection features premium handcrafted items designed for both style and functionality. Each
                piece is made with the finest materials and comes with a digital certificate of authenticity on the
                blockchain.
              </p>
              <p className="text-muted-foreground">
                From premium leather backpacks to canvas messenger bags and lightweight travel duffels, our collection
                offers bags for every need and occasion.
              </p>
            </TabsContent>
            <TabsContent value="backpacks" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our premium leather backpacks combine elegance with functionality. Crafted from full-grain leather that
                develops a rich patina over time, they feature spacious main compartments with padded laptop sleeves,
                multiple organizational pockets, and comfortable padded straps.
              </p>
              <p className="text-muted-foreground">
                Each backpack is designed to be both stylish and practical, perfect for work, travel, or everyday use.
              </p>
            </TabsContent>
            <TabsContent value="messenger" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our messenger bags and travel duffels combine durability with sophisticated design. Our messenger bags
                feature waxed canvas with leather trim for a stylish, weather-resistant design, while our travel duffels
                are made from durable, water-resistant materials perfect for weekend getaways.
              </p>
              <p className="text-muted-foreground">
                Each bag features multiple compartments for organization, adjustable straps for comfort, and premium
                hardware for durability.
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
                  <span>Full-grain vegetable-tanned leather</span>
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
                  <span>Water-resistant waxed canvas</span>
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
                  <span>YKK zippers and premium hardware</span>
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
                  <span>Reinforced stitching for durability</span>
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
            <Button size="lg">Shop All Bags</Button>
          </div>
        </div>
      </div>

      <CategoryRecommendations
        title="Complete Your Look"
        description="Pair your new bag with these complementary products"
        recommendations={recommendations}
      />
    </div>
  )
}
