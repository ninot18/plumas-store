"use client"

import { useEffect } from "react"
import { X, Home, Package, Info, Phone, Search, User, ShoppingCart, Clock, Heart, LogOut } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useLikedProducts } from "@/contexts/liked-products-context"
import { PreloadLink } from "@/components/preload-link"
import { useAuth } from "@/contexts/auth-context"

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  onOpenSearch: () => void
  onOpenCart: () => void
  onOpenRecentlyViewed?: () => void
  onOpenLikedProducts?: () => void
  onOpenAuth?: () => void
}

export function MobileMenu({
  isOpen,
  onClose,
  onOpenSearch,
  onOpenCart,
  onOpenRecentlyViewed,
  onOpenLikedProducts,
  onOpenAuth,
}: MobileMenuProps) {
  const { getTotalItems } = useCart()
  const { likedProducts } = useLikedProducts()
  const { user, isAuthenticated, logout } = useAuth()

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      return () => document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const menuItems = [
    { icon: Home, label: "Inicio", href: "/" },
    { icon: Package, label: "Productos", href: "/productos" },
    { icon: Info, label: "Sobre Nosotros", href: "/sobre-nosotros" },
    { icon: Phone, label: "Contacto", href: "/contacto" },
  ]

  const handleMenuItemClick = (href: string) => {
    // Close menu when item is clicked
    onClose()
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={onClose} />

      {/* Slide-out Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-pink-50">
            <h2 className="text-xl font-bold text-gray-800">Plumas de Colores</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-pink-100 rounded-full transition-colors"
              aria-label="Cerrar menú"
            >
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="p-6 border-b">
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  onOpenSearch()
                  onClose()
                }}
                className="flex flex-col items-center p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors"
              >
                <Search className="h-6 w-6 text-pink-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Buscar</span>
              </button>

              <button
                onClick={() => {
                  onOpenCart()
                  onClose()
                }}
                className="flex flex-col items-center p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors relative"
              >
                <ShoppingCart className="h-6 w-6 text-pink-600 mb-2" />
                <span className="text-sm font-medium text-gray-700">Carrito</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              {onOpenLikedProducts && (
                <button
                  onClick={() => {
                    onOpenLikedProducts()
                    onClose()
                  }}
                  className="flex flex-col items-center p-4 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors relative"
                >
                  <Heart className="h-6 w-6 text-pink-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Favoritos</span>
                  {likedProducts.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {likedProducts.length}
                    </span>
                  )}
                </button>
              )}

              {onOpenRecentlyViewed && (
                <button
                  onClick={() => {
                    onOpenRecentlyViewed()
                    onClose()
                  }}
                  className="flex flex-col items-center p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <Clock className="h-6 w-6 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-gray-700">Recientes</span>
                </button>
              )}
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 p-6">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.label}>
                  <PreloadLink
                    href={item.href}
                    onClick={() => handleMenuItemClick(item.href)}
                    className="w-full flex items-center space-x-3 p-3 text-gray-700 hover:bg-pink-50 hover:text-pink-600 rounded-lg transition-colors"
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </PreloadLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* User Section */}
          <div className="p-6 border-t bg-gray-50">
            {isAuthenticated && user ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {user.firstName.charAt(0).toUpperCase()}
                      {user.lastName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-800">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-sm text-gray-600">{user.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout()
                    onClose()
                  }}
                  className="w-full flex items-center space-x-3 p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="font-medium">Cerrar Sesión</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth?.()
                  onClose()
                }}
                className="w-full flex items-center space-x-3 p-3 text-gray-700 hover:bg-white hover:text-pink-600 rounded-lg transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="font-medium">Iniciar Sesión</span>
              </button>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-4">Síguenos en redes sociales</p>
              <div className="flex justify-center space-x-4">
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors">
                  <span className="text-white text-sm font-bold">f</span>
                </div>
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors">
                  <span className="text-white text-sm font-bold">@</span>
                </div>
                <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-colors">
                  <span className="text-white text-sm font-bold">in</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
