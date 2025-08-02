"use client"

import { useCart } from "@/contexts/cart-context"
import { X, Plus, Minus, ShoppingBag } from "lucide-react"
import Image from "next/image"
import { LoadingSpinner, LoadingButton } from "./loading-spinner"

interface CartSidebarProps {
  onOpenCheckout: () => void
}

export function CartSidebar({ onOpenCheckout }: CartSidebarProps) {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    getTotalPrice,
    clearCart,
    isLoading,
    loadingItemId,
  } = useCart()

  if (!isCartOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={() => setIsCartOpen(false)} />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-xl font-semibold text-gray-800">Carrito de Compras</h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-500 mb-2">Tu carrito está vacío</h3>
                <p className="text-gray-400">Agrega algunos productos para comenzar</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg relative">
                    {/* Loading overlay for individual items */}
                    {loadingItemId === item.id && (
                      <div className="absolute inset-0 bg-white/80 rounded-lg flex items-center justify-center z-10">
                        <LoadingSpinner size="md" />
                      </div>
                    )}

                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded-md object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="font-medium text-gray-800">{item.name}</h3>
                      <p className="text-pink-600 font-semibold">{item.price}</p>

                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={loadingItemId === item.id}
                          className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Minus className="h-4 w-4" />
                        </button>

                        <span className="w-8 text-center font-medium">{item.quantity}</span>

                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={loadingItemId === item.id}
                          className="p-1 hover:bg-gray-200 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          disabled={loadingItemId === item.id}
                          className="ml-auto p-1 hover:bg-red-100 text-red-500 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t p-6 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span className="text-pink-600">${getTotalPrice().toFixed(2)}</span>
              </div>

              <div className="space-y-2">
                <LoadingButton
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-md text-lg font-medium"
                  isLoading={false}
                  onClick={() => {
                    setIsCartOpen(false)
                    onOpenCheckout()
                  }}
                >
                  Proceder al Pago
                </LoadingButton>

                <LoadingButton
                  className="w-full border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 py-2 rounded-md"
                  isLoading={isLoading}
                  onClick={clearCart}
                >
                  {isLoading ? "Vaciando..." : "Vaciar Carrito"}
                </LoadingButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
