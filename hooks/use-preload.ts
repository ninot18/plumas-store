"use client"

import { useCallback } from "react"

export function usePreload() {
  const preloadImage = useCallback((src: string) => {
    if (typeof window !== "undefined") {
      const img = new Image()
      img.src = src
    }
  }, [])

  const preloadImages = useCallback((sources: string[]) => {
    if (typeof window !== "undefined") {
      sources.forEach((src) => {
        const img = new Image()
        img.src = src
      })
    }
  }, [])

  const preloadRoute = useCallback((href: string) => {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(() => {
        const link = document.createElement("link")
        link.rel = "prefetch"
        link.href = href
        document.head.appendChild(link)
      })
    }
  }, [])

  return { preloadImage, preloadImages, preloadRoute }
}
