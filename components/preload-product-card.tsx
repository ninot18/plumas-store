"use client"

import type React from "react"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Heart, Star } from "lucide-react"
import { LoadingButton } from "./loading-spinner"
import { usePreload } from "@/hooks/use-preload"
import { useRecentlyViewed } from "@/contexts/recently-viewed-context"
import { useLikedProducts } from "@/contexts/liked-products-context"
import { useState, useRef } from "react"

interface Product {
  id: number
  name: string
  price: string
  image: string
  rating: number
  reviews: number
  category?: string
  description?: string
}

interface PreloadProductCardProps {
  product: Product
  onAddToCart: (product: Omit<Product, "quantity">) => void
  isLoading: boolean
  loadingItemId: number | null
}

export function PreloadProductCard({ product, onAddToCart, isLoading, loadingItemId }: PreloadProductCardProps) {
  const { preloadImage } = usePreload()
  const { addToRecentlyViewed } = useRecentlyViewed()
  const { isLiked, toggleLike } = useLikedProducts()
  const [imagePreloaded, setImagePreloaded] = useState(false)
  const [isLikeAnimating, setIsLikeAnimating] = useState(false)
  const viewTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const hasBeenViewed = useRef(false)

  const productIsLiked = isLiked(product.id)

  const handleMouseEnter = () => {
    // Preload image
    if (!imagePreloaded && product.image) {
      preloadImage(product.image)
      setImagePreloaded(true)
    }

    // Track as recently viewed after a short delay (to avoid tracking quick hovers)
    if (!hasBeenViewed.current) {
      viewTimeoutRef.current = setTimeout(() => {
        addToRecentlyViewed({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          rating: product.rating,
          reviews: product.reviews,
          category: product.category,
          description: product.description,
        })
        hasBeenViewed.current = true
      }, 1000) // 1 second delay before marking as viewed
    }
  }

  const handleMouseLeave = () => {
    // Clear the timeout if user leaves before the delay
    if (viewTimeoutRef.current) {
      clearTimeout(viewTimeoutRef.current)
      viewTimeoutRef.current = null
    }
  }

  const handleClick = () => {
    // Immediately mark as viewed when clicked
    if (!hasBeenViewed.current) {
      addToRecentlyViewed({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        rating: product.rating,
        reviews: product.reviews,
        category: product.category,
        description: product.description,
      })
      hasBeenViewed.current = true
    }
  }

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation() // Prevent card click when clicking heart

    setIsLikeAnimating(true)
    toggleLike({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      rating: product.rating,
      reviews: product.reviews,
      category: product.category,
      description: product.description,
    })

    // Reset animation after a short delay
    setTimeout(() => setIsLikeAnimating(false), 300)
  }

  return (
    <Card
      className="group hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm hover:scale-105"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <CardContent className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={300}
            height={300}
            className="w-full h-48 sm:h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            priority={false}
            loading="lazy"
          />

          {/* Like Button */}
          <button
            onClick={handleLikeClick}
            className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
              productIsLiked
                ? "bg-pink-500 text-white shadow-lg scale-110"
                : "bg-white/80 text-gray-600 hover:bg-white hover:scale-110"
            } ${isLikeAnimating ? "animate-pulse scale-125" : ""}`}
            aria-label={productIsLiked ? "Quitar de favoritos" : "Agregar a favoritos"}
          >
            <Heart
              className={`h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 ${productIsLiked ? "fill-current" : ""}`}
            />
          </button>

          {/* Category Badge */}
          {product.category && (
            <div className="absolute top-4 left-4 bg-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              {product.category}
            </div>
          )}

          {/* Liked Badge */}
          {productIsLiked && (
            <div className="absolute bottom-4 left-4 bg-pink-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
              <Heart className="h-3 w-3 fill-current" />
              Me gusta
            </div>
          )}
        </div>

        <div className="p-4 sm:p-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
          {product.description && <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>}

          <div className="flex items-center mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 sm:h-4 sm:w-4 transition-colors ${
                    i < product.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs sm:text-sm text-gray-600 ml-2">({product.reviews})</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xl sm:text-2xl font-bold text-pink-600">{product.price}</span>
            <LoadingButton
              className="bg-pink-500 hover:bg-pink-600 text-white px-3 sm:px-4 py-2 rounded-md text-sm flex items-center gap-2 transform hover:scale-105 transition-all duration-200"
              isLoading={loadingItemId === product.id}
              onClick={(e) => {
                e.stopPropagation() // Prevent card click when clicking button
                onAddToCart({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  rating: product.rating,
                  reviews: product.reviews,
                  category: product.category,
                  description: product.description,
                })
              }}
            >
              {loadingItemId !== product.id && <ShoppingCart className="h-4 w-4" />}
              <span className="hidden sm:inline">{loadingItemId === product.id ? "Agregando..." : "Agregar"}</span>
              <span className="sm:hidden">{loadingItemId === product.id ? "..." : "+"}</span>
            </LoadingButton>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
