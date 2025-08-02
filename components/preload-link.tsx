"use client"

import type React from "react"

import Link from "next/link"
import { usePreload } from "@/hooks/use-preload"
import type { ComponentProps } from "react"

interface PreloadLinkProps extends ComponentProps<typeof Link> {
  preloadImages?: string[]
  children: React.ReactNode
}

export function PreloadLink({ href, preloadImages = [], children, ...props }: PreloadLinkProps) {
  const { preloadImages: preloadImagesHook } = usePreload()

  const handleMouseEnter = () => {
    if (preloadImages.length > 0) {
      preloadImagesHook(preloadImages)
    }
  }

  return (
    <Link href={href} prefetch={true} onMouseEnter={handleMouseEnter} {...props}>
      {children}
    </Link>
  )
}
