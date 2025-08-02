"use client"

import { useState, useRef, useEffect } from "react"
import { User, LogOut, Settings, Heart, Clock, ShoppingBag, ChevronDown } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useLikedProducts } from "@/contexts/liked-products-context"
import { useCart } from "@/contexts/cart-context"

interface UserMenuProps {
  onOpenLikedProducts?: () => void
  onOpenRecentlyViewed?: () => void
}

export function UserMenu({ onOpenLikedProducts, onOpenRecentlyViewed }: UserMenuProps) {
  const { user, logout } = useAuth()
  const { likedProducts } = useLikedProducts()
  const { getTotalItems } = useCart()
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (!user) return null

  const handleLogout = () => {
    logout()
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={menuRef}>
      {/* User Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-label="Menú de usuario"
      >
        <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {user.firstName.charAt(0).toUpperCase()}
            {user.lastName.charAt(0).toUpperCase()}
          </span>
        </div>
        <div className="hidden sm:block text-left">
          <div className="text-sm font-medium text-gray-800">
            {user.firstName} {user.lastName}
          </div>
          <div className="text-xs text-gray-600">{user.email}</div>
        </div>
        <ChevronDown className={`h-4 w-4 text-gray-600 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-3">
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
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
              <User className="h-4 w-4" />
              <span className="text-sm">Mi Perfil</span>
            </button>

            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
              <ShoppingBag className="h-4 w-4" />
              <span className="text-sm">Mis Pedidos</span>
              {getTotalItems() > 0 && (
                <span className="ml-auto bg-pink-500 text-white text-xs rounded-full px-2 py-1">{getTotalItems()}</span>
              )}
            </button>

            {onOpenLikedProducts && (
              <button
                onClick={() => {
                  onOpenLikedProducts()
                  setIsOpen(false)
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Heart className="h-4 w-4" />
                <span className="text-sm">Mis Favoritos</span>
                {likedProducts.length > 0 && (
                  <span className="ml-auto bg-pink-500 text-white text-xs rounded-full px-2 py-1">
                    {likedProducts.length}
                  </span>
                )}
              </button>
            )}

            {onOpenRecentlyViewed && (
              <button
                onClick={() => {
                  onOpenRecentlyViewed()
                  setIsOpen(false)
                }}
                className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Clock className="h-4 w-4" />
                <span className="text-sm">Vistos Recientemente</span>
              </button>
            )}

            <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
              <Settings className="h-4 w-4" />
              <span className="text-sm">Configuración</span>
            </button>
          </div>

          {/* Logout */}
          <div className="border-t border-gray-100 pt-2">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
