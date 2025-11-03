"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Wallet } from "lucide-react"

export default function WalletErrorBoundary({ children }: { children: React.ReactNode }) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    // Check if there are any window.ethereum related errors
    const handleError = (event: ErrorEvent) => {
      // Only catch ethereum-related errors
      if (
        event.message &&
        (event.message.includes("ethereum") || event.message.includes("MetaMask") || event.message.includes("wallet"))
      ) {
        console.error("Caught wallet-related error:", event.message)
        setHasError(true)
        // Prevent the error from bubbling up
        event.preventDefault()
      }
    }

    // Add the event listener
    window.addEventListener("error", handleError as EventListener)

    return () => {
      window.removeEventListener("error", handleError as EventListener)
    }
  }, [])

  if (hasError) {
    return (
      <Button variant="outline" className="flex items-center gap-2">
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </Button>
    )
  }

  return <>{children}</>
}
