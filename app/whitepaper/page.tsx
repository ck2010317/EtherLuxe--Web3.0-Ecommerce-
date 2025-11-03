"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Download, FileText, Check, Copy, Twitter, Send, BarChart2 } from "lucide-react"
import { useState } from "react"

export default function WhitepaperPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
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
              Leather
            </Link>
            <Link href="/products/denim" className="text-sm font-medium hover:underline underline-offset-4">
              Denim
            </Link>
            <Link href="/products/winter" className="text-sm font-medium hover:underline underline-offset-4">
              Winter
            </Link>
            <Link href="/whitepaper" className="text-sm font-medium underline underline-offset-4 text-primary">
              Whitepaper
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Button>
          </div>
        </div>
      </header>

      <div className="bg-gradient-to-b from-primary/10 to-transparent py-12">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">LUXE Token Whitepaper</h1>
              <p className="text-lg text-muted-foreground">The future of luxury fashion on the blockchain</p>
            </div>
            <Button variant="outline" className="flex items-center gap-2 shadow-sm">
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </Button>
          </div>
        </div>
      </div>

      <main className="flex-1 py-12">
        <div className="container px-4 md:px-6 max-w-4xl mx-auto whitepaper">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="stat-card col-span-1">
              <p className="text-sm font-semibold text-primary mb-1">Token Name</p>
              <p className="text-2xl font-bold">LUXE</p>
            </div>
            <div className="stat-card col-span-1">
              <p className="text-sm font-semibold text-primary mb-1">Total Supply</p>
              <p className="text-2xl font-bold">10,000,000</p>
            </div>
            <div className="stat-card col-span-1">
              <p className="text-sm font-semibold text-primary mb-1">Token Standard</p>
              <p className="text-2xl font-bold">ERC-20</p>
            </div>
            <div className="stat-card col-span-1">
              <p className="text-sm font-semibold text-primary mb-1">Transaction Tax</p>
              <p className="text-2xl font-bold">5%</p>
            </div>
          </div>

          <div className="prose prose-blue max-w-none">
            <h2 className="text-3xl font-bold mt-12 mb-6">Introduction</h2>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
              <p className="text-lg leading-relaxed">
                LUXE is the native utility token of the ETHER LUXE ecosystem, designed to revolutionize the luxury
                fashion e-commerce experience through blockchain technology. By integrating cryptocurrency payments,
                digital ownership verification, and a rewards system, LUXE creates a seamless bridge between traditional
                luxury retail and the emerging web3 economy.
              </p>
            </div>
            <p>
              This whitepaper outlines the vision, tokenomics, utility, and roadmap for the LUXE token ecosystem,
              demonstrating how it will transform the luxury jacket marketplace while providing value to both consumers
              and token holders.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-6">Vision & Mission</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="card">
                <h3 className="text-xl font-bold mb-4 text-primary">Vision</h3>
                <p>
                  To become the leading web3-enabled luxury fashion marketplace, where blockchain technology enhances
                  trust, authenticity, and customer experience.
                </p>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold mb-4 text-primary">Mission</h3>
                <p>
                  To leverage blockchain technology to solve real problems in the luxury fashion industry, including
                  counterfeit products, lack of transparency, and limited customer engagement, while creating a
                  sustainable token economy that rewards all participants.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Tokenomics</h2>
            <h3 className="text-2xl font-bold mt-8 mb-4">Supply Distribution</h3>

            <div className="chart-container">
              <h4 className="text-lg font-semibold mb-4 text-center">LUXE Token Distribution</h4>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
                <div className="w-full md:w-1/2 max-w-md">
                  <div className="relative">
                    <svg viewBox="0 0 100 100" className="w-full h-auto drop-shadow-md">
                      {/* Liquidity Pool - 80% */}
                      <circle cx="50" cy="50" r="50" fill="#3b82f6" />

                      {/* Team & Advisors - 10% */}
                      <path d="M50,50 L50,0 A50,50 0 0,1 97.5528,34.5492 Z" fill="#10b981" />

                      {/* Marketing & Partnerships - 10% */}
                      <path d="M50,50 L97.5528,34.5492 A50,50 0 0,1 97.5528,65.4508 Z" fill="#f59e0b" />
                    </svg>
                  </div>
                </div>

                <div className="w-full md:w-1/2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#3b82f6] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Liquidity Pool</span>
                        <span className="font-bold">80%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#10b981] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Team & Advisors</span>
                        <span className="font-bold">10%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#f59e0b] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Marketing & Partnerships</span>
                        <span className="font-bold">10%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto mb-8">
              <table className="pro-table">
                <thead>
                  <tr>
                    <th>Allocation</th>
                    <th>Percentage</th>
                    <th>Amount</th>
                    <th>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="font-medium">Liquidity Pool</td>
                    <td>80%</td>
                    <td>8,000,000 LUXE</td>
                    <td>Ensure market liquidity and trading availability</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Team & Advisors</td>
                    <td>10%</td>
                    <td>1,000,000 LUXE</td>
                    <td>Incentivize development team and strategic advisors</td>
                  </tr>
                  <tr>
                    <td className="font-medium">Marketing & Partnerships</td>
                    <td>10%</td>
                    <td>1,000,000 LUXE</td>
                    <td>Fund marketing initiatives and strategic partnerships</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold mt-8 mb-4">Transaction Tax Structure</h3>
            <p>
              The LUXE token implements a 5% tax on all transactions. This tax structure serves several important
              purposes within our ecosystem:
            </p>

            <div className="chart-container">
              <h4 className="text-lg font-semibold mb-4 text-center">Transaction Tax Allocation</h4>
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="w-full md:w-1/2 max-w-md">
                  <div className="relative">
                    <svg viewBox="0 0 100 100" className="w-full h-auto drop-shadow-md">
                      {/* Development Fund - 40% of tax (2% of transaction) */}
                      <circle cx="50" cy="50" r="50" fill="#3b82f6" />

                      {/* Marketing - 20% of tax (1% of transaction) */}
                      <path d="M50,50 L50,0 A50,50 0 0,1 85.3553,14.6447 Z" fill="#10b981" />

                      {/* Infrastructure Partnerships - 20% of tax (1% of transaction) */}
                      <path d="M50,50 L85.3553,14.6447 A50,50 0 0,1 100,50 Z" fill="#f59e0b" />

                      {/* Ecosystem Growth - 20% of tax (1% of transaction) */}
                      <path d="M50,50 L100,50 A50,50 0 0,1 85.3553,85.3553 Z" fill="#ef4444" />
                    </svg>
                  </div>
                </div>

                <div className="w-full md:w-1/2">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#3b82f6] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Development Fund</span>
                        <span className="font-bold">2%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#10b981] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Marketing</span>
                        <span className="font-bold">1%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#f59e0b] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Infrastructure Partnerships</span>
                        <span className="font-bold">1%</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-50">
                      <div className="w-4 h-4 bg-[#ef4444] rounded-sm"></div>
                      <div className="flex justify-between w-full">
                        <span className="font-medium">Ecosystem Growth</span>
                        <span className="font-bold">1%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-6 rounded-lg shadow-sm border border-amber-100 my-8">
              <h4 className="text-lg font-semibold mb-2 text-amber-800">Why This Tax Structure?</h4>
              <p className="text-amber-800 mb-0">
                The 5% tax structure is carefully designed to balance multiple ecosystem needs. It provides sustainable
                funding for development, marketing, and infrastructure partnerships. The tax also discourages
                speculative trading and supports long-term ecosystem growth, creating a more stable token economy. Most
                importantly, it generates revenue that flows back into platform development and expansion, creating a
                self-sustaining ecosystem.
              </p>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Token Utility</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
              <div className="card">
                <div className="p-2 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Payment & Discounts</h3>
                <p className="mb-0">
                  Customers can use LUXE tokens to purchase products on the platform, with exclusive discounts of up to
                  15% when paying with LUXE compared to traditional payment methods.
                </p>
              </div>

              <div className="card">
                <div className="p-2 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Digital Verification</h3>
                <p className="mb-0">
                  LUXE tokens power our digital verification system that ensures product authenticity and enables secure
                  resale in the secondary market.
                </p>
              </div>

              <div className="card">
                <div className="p-2 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Loyalty & Rewards</h3>
                <p className="mb-0">
                  Customers earn LUXE tokens through purchases, referrals, and community engagement. Higher token
                  holdings unlock premium tiers with exclusive benefits and early access to limited editions.
                </p>
              </div>

              <div className="card">
                <div className="p-2 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Governance</h3>
                <p className="mb-0">
                  LUXE token holders can participate in platform governance, voting on new product lines, features, and
                  ecosystem developments. Voting power is proportional to token holdings.
                </p>
              </div>

              <div className="card">
                <div className="p-2 bg-primary/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Exclusive Access</h3>
                <p className="mb-0">
                  LUXE token holders gain access to limited-edition products, VIP events, and collaborations with
                  designers, with higher allocations based on token holdings.
                </p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Roadmap</h2>
            <div className="chart-container">
              <div className="relative border-l-4 border-primary ml-4 pl-8 pb-8">
                <div className="mb-12 relative">
                  <div className="absolute -left-12 top-0 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    1
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Phase 1: Foundation (Q2 2025)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>LUXE token launch and initial exchange listings</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Integration of crypto payments on the ETHER LUXE platform</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Implementation of digital product verification system</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Community building and marketing initiatives</span>
                    </li>
                  </ul>
                </div>

                <div className="mb-12 relative">
                  <div className="absolute -left-12 top-0 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    2
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Phase 2: Expansion (Q4 2025)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Launch of tiered loyalty program with LUXE rewards</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Release of products for sale to the public</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Introduction of governance features for token holders</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Partnerships with luxury fashion brands for exclusive collections</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Mobile app launch with integrated wallet functionality</span>
                    </li>
                  </ul>
                </div>

                <div className="mb-12 relative">
                  <div className="absolute -left-12 top-0 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    3
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Phase 3: Innovation (Q2 2026)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Launch of secondary marketplace for authenticated luxury jackets</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Implementation of virtual try-on technology</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Introduction of limited-edition digital collectibles</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Expansion to additional product categories beyond jackets</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Advanced analytics dashboard for token holders</span>
                    </li>
                  </ul>
                </div>

                <div className="relative">
                  <div className="absolute -left-12 top-0 bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    4
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Phase 4: Ecosystem (Q4 2026 & Beyond)</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Global expansion with localized marketplaces</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Launch of LUXE-powered DeFi products for the fashion industry</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Development of metaverse experiences and digital fashion integration</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Cross-chain compatibility and expanded blockchain integrations</span>
                    </li>
                    <li className="flex items-start">
                      <Check className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      <span>Establishment of LUXE as the standard for luxury fashion in Web3</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Technology</h2>
            <div className="card mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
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
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Ethereum Blockchain</h3>
                  <p className="text-sm text-gray-600">ERC-20 token with full compatibility across the ecosystem</p>
                </div>
                <div className="text-center">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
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
                      <rect width="18" height="18" x="3" y="3" rx="2" />
                      <path d="M7 7h.01" />
                      <path d="M17 7h.01" />
                      <path d="M7 17h.01" />
                      <path d="M17 17h.01" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">IPFS Storage</h3>
                  <p className="text-sm text-gray-600">Decentralized storage for product metadata and verification</p>
                </div>
                <div className="text-center">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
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
                  <h3 className="text-lg font-semibold mb-2">Audited Security</h3>
                  <p className="text-sm text-gray-600">Smart contracts audited by leading security firms</p>
                </div>
              </div>
            </div>
            <p>
              The LUXE token is built on the Ethereum blockchain as an ERC-20 token, ensuring compatibility with the
              largest ecosystem of wallets, exchanges, and DeFi protocols. Our smart contracts are audited by leading
              security firms to ensure the highest standards of security and reliability.
            </p>
            <p>
              Our digital verification system uses blockchain technology to create tamper-proof records of product
              authenticity, with metadata stored on IPFS for decentralization and permanence. Each product contains
              detailed information, including materials, manufacturing details, and ownership history.
            </p>
            <p>
              Our platform leverages a hybrid architecture that combines the security and transparency of blockchain
              with the performance and user experience of traditional web technologies, creating a seamless experience
              for both crypto-native users and those new to blockchain.
            </p>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-8">
              <h3 className="text-lg font-semibold mb-4">Contract Details</h3>

              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between bg-white p-4 rounded border">
                  <span className="font-medium mr-2">Contract Address:</span>
                  <div className="flex items-center">
                    <CopyToClipboard text="0x7b21111d70c8617e982da9934e20049b8b134db4" />
                  </div>
                </div>

                <div className="flex items-center justify-between bg-white p-4 rounded border">
                  <span className="font-medium">Chain:</span>
                  <span>Ethereum Mainnet</span>
                </div>

                <div className="flex items-center justify-between bg-white p-4 rounded border">
                  <span className="font-medium">Decimals:</span>
                  <span>18</span>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <a
                    href="https://etherscan.io/token/0x7b21111d70c8617e982da9934e20049b8b134db4"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-primary hover:text-primary/80 text-sm flex items-center"
                  >
                    View on Etherscan
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-1"
                    >
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </a>

                  <a
                    href="https://www.dextools.io/app/en/ether/pair-explorer/0xd4eafecfc222ef72246b3145c61d6e65ef021fd8?t=1747201473074"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-primary hover:text-primary/80 text-sm flex items-center"
                  >
                    View on Dextools
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="ml-1"
                    >
                      <path d="M7 17L17 7M17 7H8M17 7V16" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-6">Conclusion</h2>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
              <p className="text-lg leading-relaxed">
                The LUXE token represents a significant innovation in the luxury fashion industry, creating a bridge
                between traditional retail and the emerging web3 economy. By addressing key challenges such as
                authenticity, customer engagement, and value creation, LUXE is positioned to transform how luxury
                products are bought, sold, and experienced through the ETHER LUXE platform.
              </p>
              <p className="text-lg leading-relaxed mb-0">
                With a clear roadmap, strong tokenomics, and multiple utility functions, LUXE offers value to both
                consumers and investors while building a sustainable ecosystem that benefits all participants. We invite
                you to join us on this journey to redefine luxury in the digital age.
              </p>
            </div>

            <div className="flex flex-col md:flex-row gap-6 justify-center mt-12">
              <div className="text-center">
                <h4 className="font-semibold mb-3">Join our community</h4>
                <div className="flex justify-center gap-6">
                  <a
                    href="https://t.me/etherluxee"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors"
                  >
                    <Send className="h-8 w-8 mb-2" />
                    <span className="text-sm">Telegram</span>
                  </a>
                  <a
                    href="https://x.com/luxeether"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors"
                  >
                    <Twitter className="h-8 w-8 mb-2" />
                    <span className="text-sm">Twitter</span>
                  </a>
                  <a
                    href="https://www.dextools.io/app/en/ether/pair-explorer/0xd4eafecfc222ef72246b3145c61d6e65ef021fd8?t=1747201473074"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center text-gray-600 hover:text-primary transition-colors"
                  >
                    <BarChart2 className="h-8 w-8 mb-2" />
                    <span className="text-sm">Dextools</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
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
                    Leather
                  </Link>
                </li>
                <li>
                  <Link href="/products/denim" className="text-sm text-gray-600 hover:text-primary">
                    Denim
                  </Link>
                </li>
                <li>
                  <Link href="/products/winter" className="text-sm text-gray-600 hover:text-primary">
                    Winter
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

function CopyToClipboard({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  // Function to copy text to clipboard
  const copyToClipboard = () => {
    // Since this is a client component, we need to check if window is defined
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true)

        // Reset copied state after 2 seconds
        setTimeout(() => {
          setCopied(false)
        }, 2000)
      })
    }
  }

  return (
    <div className="flex items-center bg-gray-100 rounded-md overflow-hidden">
      <code className="px-3 py-1">{text}</code>
      <button
        onClick={copyToClipboard}
        className="flex items-center justify-center h-full bg-gray-200 hover:bg-gray-300 transition-colors px-3 py-1"
        aria-label="Copy to clipboard"
      >
        {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4 text-gray-600" />}
      </button>
    </div>
  )
}
