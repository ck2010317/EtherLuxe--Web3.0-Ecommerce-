"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Trash2, Wallet } from "lucide-react"
import { Ethereum } from "@/components/icons/ethereum"
import { toast } from "@/hooks/use-toast"

export default function CartPage() {
  const [cartItems, setCartItems] = useState([])

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
    toast({
      title: "Item removed",
      description: "The item has been removed from your cart.",
    })
  }

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = 0.01
  const total = subtotal + shipping

  const handleCheckout = () => {
    toast({
      title: "Connecting to wallet",
      description: "Please confirm the transaction in your wallet.",
    })
    // In a real app, you would handle the web3 transaction here
  }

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
            <Button variant="outline" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            </Button>
          </div>
        </div>
      </header>
      <main className="flex-1 py-12">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-2/3">
              <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
              {cartItems.length === 0 ? (
                <div className="text-center py-12 border rounded-lg">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
                  <p className="text-muted-foreground mb-6">Looks like you haven't added any items to your cart yet.</p>
                  <Link href="/products">
                    <Button>Continue Shopping</Button>
                  </Link>
                </div>
              ) : (
                <div className="border rounded-lg overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-4">Product</th>
                          <th className="text-center p-4">Size</th>
                          <th className="text-center p-4">Color</th>
                          <th className="text-center p-4">Quantity</th>
                          <th className="text-right p-4">Price</th>
                          <th className="text-right p-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {cartItems.map((item) => (
                          <tr key={item.id} className="border-t">
                            <td className="p-4">
                              <div className="flex items-center gap-4">
                                <img
                                  src={item.image || "/placeholder.svg"}
                                  alt={item.name}
                                  className="w-16 h-16 object-cover rounded"
                                  width={64}
                                  height={64}
                                />
                                <div>
                                  <h3 className="font-medium">{item.name}</h3>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 text-center">{item.size}</td>
                            <td className="p-4 text-center">{item.color}</td>
                            <td className="p-4">
                              <div className="flex items-center justify-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8 rounded-full"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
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
                                    className="h-3 w-3"
                                  >
                                    <path d="M5 12h14" />
                                  </svg>
                                  <span className="sr-only">Decrease</span>
                                </Button>
                                <span className="font-medium">{item.quantity}</span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8 rounded-full"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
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
                                    className="h-3 w-3"
                                  >
                                    <path d="M5 12h14" />
                                    <path d="M12 5v14" />
                                  </svg>
                                  <span className="sr-only">Increase</span>
                                </Button>
                              </div>
                            </td>
                            <td className="p-4 text-right">
                              <div className="flex items-center justify-end">
                                <Ethereum className="h-4 w-4 mr-1" />
                                <span className="font-medium">{item.price} ETH</span>
                              </div>
                            </td>
                            <td className="p-4 text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-muted-foreground hover:text-destructive"
                                onClick={() => removeItem(item.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                                <span className="sr-only">Remove</span>
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
              {cartItems.length > 0 && (
                <div className="flex justify-between mt-6">
                  <Link href="/products">
                    <Button variant="outline">Continue Shopping</Button>
                  </Link>
                </div>
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="md:w-1/3">
                <div className="border rounded-lg p-6 sticky top-6">
                  <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <div className="flex items-center">
                        <Ethereum className="h-4 w-4 mr-1" />
                        <span>{subtotal.toFixed(2)} ETH</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <div className="flex items-center">
                        <Ethereum className="h-4 w-4 mr-1" />
                        <span>{shipping.toFixed(2)} ETH</span>
                      </div>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between font-bold">
                        <span>Total</span>
                        <div className="flex items-center">
                          <Ethereum className="h-4 w-4 mr-1" />
                          <span>{total.toFixed(2)} ETH</span>
                        </div>
                      </div>
                    </div>
                    <div className="pt-4">
                      <Button className="w-full" size="lg" onClick={handleCheckout}>
                        <Wallet className="mr-2 h-4 w-4" />
                        Checkout with Wallet
                      </Button>
                    </div>
                    <div className="pt-4">
                      <div className="text-sm text-muted-foreground">
                        <p className="mb-2">We accept the following cryptocurrencies:</p>
                        <div className="flex gap-2">
                          <div className="p-2 border rounded-md">
                            <Ethereum className="h-5 w-5" />
                          </div>
                          {/* Add more crypto options here */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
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
          <div></div>
        </div>
      </footer>
    </div>
  )
}
