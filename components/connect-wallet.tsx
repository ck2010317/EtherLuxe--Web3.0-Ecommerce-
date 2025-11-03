"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function ConnectWallet() {
  const [account, setAccount] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Set mounted state
  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

  // Check if MetaMask is installed - only after component is mounted
  useEffect(() => {
    if (!isMounted) return

    const checkMetaMask = () => {
      try {
        // Only check for ethereum in the browser environment
        const ethereum = window?.ethereum
        const isAvailable = typeof ethereum !== "undefined" && ethereum !== null
        setIsMetaMaskAvailable(isAvailable)
      } catch (error) {
        console.error("Error checking for MetaMask:", error)
        setIsMetaMaskAvailable(false)
      }
    }

    // Delay the check to ensure it runs client-side only
    const timer = setTimeout(checkMetaMask, 1000)
    return () => clearTimeout(timer)
  }, [isMounted])

  // Format address for display
  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  // Connect wallet function - with safety checks
  const connectWallet = async () => {
    // Safety check - don't proceed if not mounted or MetaMask not available
    if (!isMounted || !isMetaMaskAvailable) {
      toast({
        title: "MetaMask not available",
        description: "Please install MetaMask to connect your wallet",
        variant: "destructive",
      })
      return
    }

    try {
      setConnecting(true)

      // Safely access ethereum object
      const ethereum = window?.ethereum
      if (!ethereum || typeof ethereum.request !== "function") {
        throw new Error("Ethereum provider not properly initialized")
      }

      // Request accounts
      const accounts = await ethereum.request({ method: "eth_requestAccounts" })

      if (accounts && Array.isArray(accounts) && accounts.length > 0) {
        setAccount(accounts[0])
        toast({
          title: "Wallet connected",
          description: "Your wallet has been successfully connected",
        })
      } else {
        // Handle case where no accounts were returned but no error was thrown
        toast({
          title: "Connection failed",
          description: "No accounts found. Please make sure MetaMask is unlocked.",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      console.error("Error connecting wallet:", error)

      // Silently handle user rejection
      if (error.code === 4001) {
        console.log("User rejected the connection request")
      } else {
        toast({
          title: "Connection failed",
          description: error.message || "Failed to connect your wallet. Please try again.",
          variant: "destructive",
        })
      }
    } finally {
      setConnecting(false)
    }
  }

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null)
    toast({
      title: "Wallet disconnected",
      description: "Your wallet has been disconnected",
    })
  }

  // Listen for account changes - only after component is mounted
  useEffect(() => {
    if (!isMounted || !isMetaMaskAvailable) return

    try {
      const ethereum = window?.ethereum
      if (!ethereum || typeof ethereum.on !== "function") return

      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length > 0) {
          setAccount(accounts[0])
        } else {
          setAccount(null)
        }
      }

      ethereum.on("accountsChanged", handleAccountsChanged)

      return () => {
        if (ethereum && typeof ethereum.removeListener === "function") {
          ethereum.removeListener("accountsChanged", handleAccountsChanged)
        }
      }
    } catch (error) {
      console.error("Error setting up account change listener:", error)
    }
  }, [isMounted, isMetaMaskAvailable])

  // Don't render anything until component is mounted
  if (!isMounted) {
    return (
      <Button disabled className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        Loading...
      </Button>
    )
  }

  if (account) {
    return (
      <Button variant="outline" onClick={disconnectWallet} className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        {formatAddress(account)}
      </Button>
    )
  }

  return (
    <Button onClick={connectWallet} disabled={connecting || !isMetaMaskAvailable} className="flex items-center gap-2">
      <Wallet className="h-4 w-4" />
      {connecting ? "Connecting..." : isMetaMaskAvailable ? "Connect Wallet" : "MetaMask Not Found"}
    </Button>
  )
}
