"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type WalletContextType = {
  isMetaMaskAvailable: boolean
  isConnecting: boolean
  account: string | null
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export function WalletProvider({ children }: { children: ReactNode }) {
  const [isMounted, setIsMounted] = useState(false)
  const [isMetaMaskAvailable, setIsMetaMaskAvailable] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [account, setAccount] = useState<string | null>(null)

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

  // Connect wallet function
  const connectWallet = async () => {
    if (!isMounted || !isMetaMaskAvailable) return

    try {
      setIsConnecting(true)

      // Safely access ethereum object
      const ethereum = window?.ethereum
      if (!ethereum || typeof ethereum.request !== "function") {
        throw new Error("Ethereum provider not properly initialized")
      }

      // Request accounts
      const accounts = await ethereum.request({ method: "eth_requestAccounts" })

      if (accounts && Array.isArray(accounts) && accounts.length > 0) {
        setAccount(accounts[0])
      }
    } catch (error) {
      console.error("Error connecting wallet:", error)
      // Silently handle user rejection
    } finally {
      setIsConnecting(false)
    }
  }

  // Disconnect wallet
  const disconnectWallet = () => {
    setAccount(null)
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

  return (
    <WalletContext.Provider
      value={{
        isMetaMaskAvailable,
        isConnecting,
        account,
        connectWallet,
        disconnectWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}

export function useWallet() {
  const context = useContext(WalletContext)
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider")
  }
  return context
}
