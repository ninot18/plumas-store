"use client"

import { useRecentlyViewed } from "@/contexts/recently-viewed-context"
import { useCart } from "@/contexts/cart-context"
import { PreloadProductCard } from "./preload-product-card"
import { Button } from "@/components/ui/button"
import { Clock, X } from "lucide-react"

interface RecentlyViewedSectionProps {
  title?: string
  limit?: number
  showClearButton?: boolean
  className?: string
}

export function RecentlyViewedSection({
  title = "Productos Vistos Recientemente",
  limit = 6,
  showClearButton = true,
  className = "",
}: RecentlyViewedSectionProps) {
  const { getRecentlyViewed, clearRecentlyViewed } = useRecentlyViewed()
  const { addToCart, isLoading, loadingItemId } = useCart()

  const recentlyViewedItems = getRecentlyViewed(limit)

  if (recentlyViewedItems.length === 0) {
    return null
  }

  const handleClearAll = () => {
    if (window.confirm("¿Estás seguro de que quieres limpiar tu historial de productos vistos?")) {
      clearRecentlyViewed()
    }
  }

  return (
    <section className={`py-12 sm:py-16 px-4 ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-12 gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-pink-100 rounded-full w-10 h-10 flex items-center justify-center">
              <Clock className="h-5 w-5 text-pink-600" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">{title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                {recentlyViewedItems.length} producto{recentlyViewedItems.length !== 1 ? "s" : ""} visto
                {recentlyViewedItems.length !== 1 ? "s" : ""} recientemente
              </p>
            </div>
          </div>

          {showClearButton && (
            <Button
              variant="outline"
              onClick={handleClearAll}
              className="border-gray-300 text-gray-600 hover:bg-gray-50 flex items-center gap-2 w-full sm:w-auto bg-transparent"
            >
              <X className="h-4 w-4" />
              Limpiar Historial
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {recentlyViewedItems.map((item) => (
            <div key={`${item.id}-${item.viewedAt}`} className="relative">
              <PreloadProductCard
                product={item}
                onAddToCart={addToCart}
                isLoading={isLoading}
                loadingItemId={loadingItemId}
              />

              {/* Recently viewed badge */}
              <div className="absolute top-2 left-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-medium z-10">
                Visto recientemente
              </div>

              {/* Time ago indicator */}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs z-10">
                {getTimeAgo(item.viewedAt)}
              </div>
            </div>
          ))}
        </div>

        {recentlyViewedItems.length >= limit && (
          <div className="text-center mt-8">
            <p className="text-gray-600 text-sm">
              Mostrando los {limit} productos más recientes.
              {recentlyViewedItems.length > limit &&
                ` Tienes ${recentlyViewedItems.length - limit} más en tu historial.`}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function getTimeAgo(timestamp: number): string {
  const now = Date.now()
  const diff = now - timestamp

  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) return "Ahora"
  if (minutes < 60) return `${minutes}m`
  if (hours < 24) return `${hours}h`
  if (days < 7) return `${days}d`

  return new Date(timestamp).toLocaleDateString("es-ES", {
    month: "short",
    day: "numeric",
  })
}
