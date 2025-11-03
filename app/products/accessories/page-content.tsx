"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CategoryRecommendations from "@/components/category-recommendations"

export default function AccessoriesPageContent() {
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
      name: "Exclusive Bags",
      description: "Carry your essentials in style with our premium bags",
      image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?q=80&w=1974&auto=format&fit=crop",
      link: "/products/bags",
    },
  ]

  return (
    <div className="py-12 bg-white">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Our Accessories Collection</h2>

          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
                All Accessories
              </TabsTrigger>
              <TabsTrigger value="gloves" onClick={() => setActiveTab("gloves")}>
                Gloves
              </TabsTrigger>
              <TabsTrigger value="hats" onClick={() => setActiveTab("hats")}>
                Hats & Wallets
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our accessories collection features premium handcrafted items designed to add the perfect finishing
                touch to your outfit. Each piece is made with the finest materials and comes with a digital certificate
                of authenticity on the blockchain.
              </p>
              <p className="text-muted-foreground">
                From luxury leather gloves to premium felt fedoras and minimalist wallets, our collection offers
                accessories for every style and occasion.
              </p>
            </TabsContent>
            <TabsContent value="gloves" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our luxury leather gloves combine elegance with functionality. Handcrafted from the finest leather with
                a soft cashmere lining, these touchscreen-compatible gloves allow you to use your devices without
                exposing your hands to the cold.
              </p>
              <p className="text-muted-foreground">
                Each pair features adjustable wrist closures, water-resistant treatment, and meticulous attention to
                detail for the perfect balance of style and functionality.
              </p>
            </TabsContent>
            <TabsContent value="hats" className="pt-6">
              <p className="text-muted-foreground mb-4">
                Our premium felt fedoras and minimalist wallets are crafted with exceptional attention to detail. Our
                fedoras feature premium wool felt construction with satin lining for comfort, while our wallets combine
                full-grain leather with RFID-blocking technology.
              </p>
              <p className="text-muted-foreground">
                Each piece is designed to be both functional and stylish, with clean lines and timeless designs that
                will elevate any outfit.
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
                  <span>Full-grain leather and premium wool</span>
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
                  <span>Cashmere and satin linings</span>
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
                  <span>Hand-stitched details</span>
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
                  <span>RFID-blocking technology</span>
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
            <Button size="lg">Shop All Accessories</Button>
          </div>
        </div>
      </div>

      <CategoryRecommendations
        title="Complete Your Look"
        description="Pair your new accessories with these complementary products"
        recommendations={recommendations}
      />
    </div>
  )
}
