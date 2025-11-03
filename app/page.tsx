import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, FileText, ChevronRight, Send, Twitter, BarChart2 } from "lucide-react"
import FeaturedProducts from "@/components/featured-products"
import HeroSection from "@/components/hero-section"
import ProductCategoriesGrid from "@/components/product-categories-grid"
import NewsletterSignup from "@/components/newsletter-signup"
import ConnectWallet from "@/components/connect-wallet"
import WalletErrorBoundary from "@/components/wallet-error-boundary"
import SocialMediaSection from "@/components/social-media-section"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b bg-white sticky top-0 z-10 shadow-sm">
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
            <Link href="/whitepaper" className="text-sm font-medium hover:underline underline-offset-4">
              Whitepaper
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <WalletErrorBoundary>
              <ConnectWallet />
            </WalletErrorBoundary>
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
      <main className="flex-1">
        <HeroSection />
        <ProductCategoriesGrid />

        {/* Social Media Section added in the middle of the page */}
        <SocialMediaSection />

        <FeaturedProducts />
        <section className="py-12 md:py-24 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Why Choose Us?</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  We combine quality craftsmanship with blockchain technology for a secure and transparent shopping
                  experience.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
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
                    className="h-8 w-8 text-primary"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Secure Transactions</h3>
                <p className="text-muted-foreground text-center">
                  All purchases are secured through blockchain technology, ensuring transparency and security.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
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
                    className="h-8 w-8 text-primary"
                  >
                    <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Premium Quality</h3>
                <p className="text-muted-foreground text-center">
                  Each product is crafted with the finest materials and attention to detail.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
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
                    className="h-8 w-8 text-primary"
                  >
                    <path d="M12 8c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5" />
                    <path d="m3 3 18 18" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Blockchain Verification</h3>
                <p className="text-muted-foreground text-center">
                  Each purchase is verified on the blockchain for authenticity and secure ownership.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-12 md:py-24 bg-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Powered by LUXE Token</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Our native cryptocurrency that powers rewards, authenticity verification, and exclusive benefits.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Rewards & Cashback</h3>
                <p className="text-muted-foreground text-center">
                  Earn LUXE tokens with every purchase and unlock exclusive benefits as you accumulate more.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Discounted Purchases</h3>
                <p className="text-muted-foreground text-center">
                  Use LUXE tokens for purchases and receive up to 15% discount compared to traditional payment methods.
                </p>
              </div>
              <div className="bg-white flex flex-col items-center space-y-4 rounded-lg p-6 shadow-md border border-gray-100">
                <div className="p-3 bg-primary/10 rounded-full">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Governance Rights</h3>
                <p className="text-muted-foreground text-center">
                  Participate in platform decisions and vote on new product lines and features as a token holder.
                </p>
              </div>
            </div>
            <div className="flex justify-center mt-12">
              <Link href="/whitepaper">
                <Button size="lg" className="gap-2 shadow-md">
                  <FileText className="h-4 w-4" />
                  Read the Whitepaper
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <NewsletterSignup />
      </main>
      <footer className="border-t py-8 bg-white">
        <div className="container px-4 md:px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <ShoppingBag className="h-6 w-6" />
                <span className="text-xl font-bold">ETHER LUXE</span>
              </div>
              <p className="text-sm text-gray-600 mb-4 max-w-md">
                Revolutionizing luxury fashion with blockchain technology. Premium products with digital verification
                and exclusive benefits.
              </p>
              <div className="flex space-x-4">
                <a href="https://t.me/etherluxee" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                  <Send className="h-5 w-5 text-gray-600 hover:text-primary transition-colors" />
                </a>
                <a href="https://x.com/luxeether" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <Twitter className="h-5 w-5 text-gray-600 hover:text-primary transition-colors" />
                </a>
                <a
                  href="https://www.dextools.io/app/en/ether/pair-explorer/0xd4eafecfc222ef72246b3145c61d6e65ef021fd8?t=1747201473074"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dextools"
                >
                  <BarChart2 className="h-5 w-5 text-gray-600 hover:text-primary transition-colors" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Shop</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/products" className="text-sm text-gray-600 hover:text-primary">
                    All Products
                  </Link>
                </li>
                <li>
                  <Link href="/products/leather" className="text-sm text-gray-600 hover:text-primary">
                    Jackets
                  </Link>
                </li>
                <li>
                  <Link href="/products/footwear" className="text-sm text-gray-600 hover:text-primary">
                    Footwear
                  </Link>
                </li>
                <li>
                  <Link href="/products/accessories" className="text-sm text-gray-600 hover:text-primary">
                    Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/products/bags" className="text-sm text-gray-600 hover:text-primary">
                    Bags
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-sm text-gray-600 hover:text-primary">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/whitepaper" className="text-sm text-gray-600 hover:text-primary">
                    Whitepaper
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-sm text-gray-600 hover:text-primary">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-sm text-gray-600 hover:text-primary">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600">© {new Date().getFullYear()} ETHER LUXE. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <Link href="/terms" className="text-xs text-gray-600 hover:text-primary">
                Terms
              </Link>
              <Link href="/privacy" className="text-xs text-gray-600 hover:text-primary">
                Privacy
              </Link>
              <Link href="/cookies" className="text-xs text-gray-600 hover:text-primary">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
