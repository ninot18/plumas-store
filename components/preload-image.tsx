"use client"

import Image from "next/image"
import { useState, useCallback } from "react"
import { usePreload } from "@/hooks/use-preload"

interface PreloadImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean
  loading?: "lazy" | "eager"
  preloadOnHover?: boolean
  [key: string]: any
}

export function PreloadImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  loading = "lazy",
  preloadOnHover = true,
  ...props
}: PreloadImageProps) {
  const { preloadImage } = usePreload()
  const [isPreloaded, setIsPreloaded] = useState(false)

  const handleMouseEnter = useCallback(() => {
    if (preloadOnHover && !isPreloaded && src) {
      preloadImage(src)
      setIsPreloaded(true)
    }
  }, [preloadOnHover, isPreloaded, src, preloadImage])

  return (
    <Image
      src={src || "/placeholder.svg"}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      loading={loading}
      onMouseEnter={handleMouseEnter}
      {...props}
    />
  )
}
