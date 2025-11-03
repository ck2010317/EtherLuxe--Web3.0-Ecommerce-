"use client"

import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"
import { useWallet } from "./wallet-provider"
import { toast } from "@/hooks/use-toast"
import { useState, useEffect } from "react"

export default function ConnectWalletButton() {
  const { isMetaMaskAvailable, isConnecting, account, connectWallet, disconnectWallet } = useWallet()
  const [isMounted, setIsMounted] = useState(false)

  // Set mounted state
  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

  // Format address for display
  const formatAddress = (address: string) => {
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
  }

  // Handle connect with toast notifications
  const handleConnect = async () => {
    try {
      await connectWallet()
      toast({
        title: "Wallet connected",
        description: "Your wallet has been successfully connected",
      })
    } catch (error: any) {
      if (error.code !== 4001) {
        // Don't show toast for user rejection
        toast({
          title: "Connection failed",
          description: error.message || "Failed to connect your wallet. Please try again.",
          variant: "destructive",
        })
      }
    }
  }

  // Handle disconnect with toast notification
  const handleDisconnect = () => {
    disconnectWallet()
    toast({
      title: "Wallet disconnected",
      description: "Your wallet has been disconnected",
    })
  }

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
      <Button variant="outline" onClick={handleDisconnect} className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        {formatAddress(account)}
      </Button>
    )
  }

  return (
    <Button onClick={handleConnect} disabled={isConnecting || !isMetaMaskAvailable} className="flex items-center gap-2">
      <Wallet className="h-4 w-4" />
      {isConnecting ? "Connecting..." : isMetaMaskAvailable ? "Connect Wallet" : "MetaMask Not Found"}
    </Button>
  )
}
