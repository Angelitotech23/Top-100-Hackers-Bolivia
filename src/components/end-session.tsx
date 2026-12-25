"use client"

import { useAuth } from "@clerk/nextjs"
import { useEffect } from "react"

export function EndSession() {
  const { isLoaded, isSignedIn, signOut } = useAuth()

  useEffect(() => {
    if (!isLoaded || !isSignedIn) return
    signOut({ redirectUrl: "/cuenta-borrada" }).catch(() => undefined)
  }, [isLoaded, isSignedIn, signOut])

  return null
}
