"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart, Star, Menu, Search, User, Clock } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { useState } from "react"
import { CheckoutModal } from "@/components/checkout-modal"
import { CartSuccessAnimation } from "@/components/celebration-animations"
import { SearchModal } from "@/components/search-modal"
import { MobileMenu } from "@/components/mobile-menu"
import { PreloadLink } from "@/components/preload-link"
import { PreloadProductCard } from "@/components/preload-product-card"
import { RecentlyViewedSection } from "@/components/recently-viewed-section"
import { RecentlyViewedModal } from "@/components/recently-viewed-modal"
import { LikedProductsSection } from "@/components/liked-products-section"
import { LikedProductsModal } from "@/components/liked-products-modal"
import { useAuth } from "@/contexts/auth-context"
import { AuthModal } from "@/components/auth-modal"
import { UserMenu } from "@/components/user-menu"

export default function EcommercePage() {
  const {
    addToCart,
    getTotalItems,
    setIsCartOpen,
    isLoading,
    loadingItemId,
    showCelebration,
    celebrationProduct,
    resetCelebration,
  } = useCart()
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isRecentlyViewedOpen, setIsRecentlyViewedOpen] = useState(false)
  const [isLikedProductsOpen, setIsLikedProductsOpen] = useState(false)
  const { isAuthenticated, isLoading: authLoading } = useAuth()
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)

  const products = [
    {
      id: 1,
      name: "Pluma Arcoíris",
      price: "$25.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 5,
      reviews: 24,
      category: "Colorida",
      description: "Una hermosa pluma con todos los colores del arcoíris, perfecta para decoración",
    },
    {
      id: 2,
      name: "Pluma Dorada",
      price: "$32.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4,
      reviews: 18,
      category: "Elegante",
      description: "Pluma dorada brillante que añade elegancia a cualquier espacio",
    },
    {
      id: 3,
      name: "Pluma Rosa Pastel",
      price: "$19.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 5,
      reviews: 31,
      category: "Suave",
      description: "Delicada pluma en tono rosa pastel, ideal para ambientes románticos",
    },
    {
      id: 4,
      name: "Pluma Azul Cielo",
      price: "$22.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4,
      reviews: 15,
      category: "Natural",
      description: "Pluma en hermoso tono azul cielo que evoca tranquilidad y paz",
    },
    {
      id: 5,
      name: "Pluma Violeta",
      price: "$28.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 5,
      reviews: 27,
      category: "Mística",
      description: "Pluma violeta con un toque místico y mágico para espacios especiales",
    },
    {
      id: 6,
      name: "Pluma Verde Esmeralda",
      price: "$35.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4,
      reviews: 12,
      category: "Lujosa",
      description: "Pluma verde esmeralda de lujo, perfecta para ocasiones especiales",
    },
  ]

  return (
    <div className="min-h-screen relative">
      {/* Celebration Animations */}
      <CartSuccessAnimation
        isVisible={showCelebration}
        productName={celebrationProduct}
        onComplete={resetCelebration}
      />

      {/* Background Grid Pattern */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundColor: "#f8b4d9",
          backgroundImage: `
      linear-gradient(rgba(219, 112, 147, 0.3) 1px, transparent 1px),
      linear-gradient(90deg, rgba(219, 112, 147, 0.3) 1px, transparent 1px)
    `,
          backgroundSize: "30px 30px",
        }}
      />

      {/* Content Overlay */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="bg-white/90 backdrop-blur-sm shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Left side - Logo and Menu */}
              <div className="flex items-center">
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="h-6 w-6 text-gray-600 lg:hidden mr-4 hover:text-pink-600 transition-colors"
                  aria-label="Abrir menú"
                >
                  <Menu className="h-6 w-6" />
                </button>

                {/* Logo - visible on mobile */}
                <div className="lg:hidden">
                  <h1 className="text-lg font-bold text-gray-800">Plumas</h1>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex space-x-8">
                  <PreloadLink href="/" className="text-pink-600 font-medium">
                    Inicio
                  </PreloadLink>
                  <PreloadLink
                    href="/productos"
                    className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                  >
                    Productos
                  </PreloadLink>
                  <PreloadLink
                    href="/sobre-nosotros"
                    className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                  >
                    Sobre Nosotros
                  </PreloadLink>
                  <PreloadLink
                    href="/contacto"
                    className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                  >
                    Contacto
                  </PreloadLink>
                </div>
              </div>

              {/* Right side - Actions */}
              <div className="flex items-center space-x-3 sm:space-x-4">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="h-6 w-6 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors"
                  aria-label="Buscar"
                >
                  <Search className="h-6 w-6" />
                </button>

                <button
                  onClick={() => setIsLikedProductsOpen(true)}
                  className="h-6 w-6 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors"
                  aria-label="Productos favoritos"
                >
                  <Heart className="h-6 w-6" />
                </button>

                <button
                  onClick={() => setIsRecentlyViewedOpen(true)}
                  className="h-6 w-6 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors"
                  aria-label="Productos vistos recientemente"
                >
                  <Clock className="h-6 w-6" />
                </button>

                {isAuthenticated ? (
                  <UserMenu
                    onOpenLikedProducts={() => setIsLikedProductsOpen(true)}
                    onOpenRecentlyViewed={() => setIsRecentlyViewedOpen(true)}
                  />
                ) : (
                  <button
                    onClick={() => setIsAuthModalOpen(true)}
                    className="hidden sm:block h-6 w-6 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors"
                    aria-label="Iniciar sesión"
                  >
                    <User className="h-6 w-6" />
                  </button>
                )}

                <button
                  onClick={() => setIsCartOpen(true)}
                  className="relative cursor-pointer"
                  aria-label="Carrito de compras"
                >
                  <ShoppingCart
                    className={`h-6 w-6 text-gray-600 hover:text-pink-600 transition-all duration-300 ${getTotalItems() > 0 ? "animate-pulse" : ""}`}
                  />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
                      {getTotalItems()}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="py-12 sm:py-16 lg:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 sm:mb-8">
              <Image
                src="/images/hero-logo.png"
                alt="Plumas de Colores Logo"
                width={600}
                height={400}
                className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-2xl"
                priority
              />
            </div>
            <p className="text-lg sm:text-xl text-gray-700 mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
              Descubre nuestra colección única de plumas artesanales, cada una creada con amor y dedicación para añadir
              magia a tu vida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4">
              <PreloadLink href="/productos">
                <Button
                  size="lg"
                  className="bg-pink-500 hover:bg-pink-600 text-white px-6 sm:px-8 py-3 text-base sm:text-lg w-full sm:w-auto"
                >
                  Explorar Colección
                </Button>
              </PreloadLink>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsSearchOpen(true)}
                className="border-pink-500 text-pink-600 hover:bg-pink-50 px-6 sm:px-8 py-3 text-base sm:text-lg flex items-center gap-2 w-full sm:w-auto"
              >
                <Search className="h-5 w-5" />
                Buscar Plumas
              </Button>
            </div>
          </div>
        </section>

        {/* Liked Products Section */}
        <LikedProductsSection limit={4} />

        {/* Recently Viewed Section */}
        <RecentlyViewedSection limit={4} />

        {/* Featured Products */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-12 gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Productos Destacados</h2>
              <PreloadLink href="/productos">
                <Button
                  variant="outline"
                  className="border-pink-500 text-pink-600 hover:bg-pink-50 flex items-center gap-2 w-full sm:w-auto bg-transparent"
                >
                  <Search className="h-4 w-4" />
                  Ver Todos
                </Button>
              </PreloadLink>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {products.map((product) => (
                <PreloadProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  isLoading={isLoading}
                  loadingItemId={loadingItemId}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">Nuestra Historia</h2>
            <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed px-4">
              En Plumas de Colores, creemos que cada pluma cuenta una historia única. Nuestras creaciones artesanales
              están diseñadas para inspirar creatividad y añadir un toque mágico a tu mundo. Cada pieza es
              cuidadosamente seleccionada y preparada con amor.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-pink-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Hecho con Amor</h3>
                <p className="text-sm sm:text-base text-gray-600 px-2">
                  Cada pluma es seleccionada y preparada con dedicación
                </p>
              </div>
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <Star className="h-6 w-6 sm:h-8 sm:w-8 text-pink-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Calidad Premium</h3>
                <p className="text-sm sm:text-base text-gray-600 px-2">
                  Solo utilizamos materiales de la más alta calidad
                </p>
              </div>
              <div className="text-center">
                <div className="bg-pink-100 rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                  <ShoppingCart className="h-6 w-6 sm:h-8 sm:w-8 text-pink-500" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Envío Rápido</h3>
                <p className="text-sm sm:text-base text-gray-600 px-2">Entrega segura y rápida a todo el país</p>
              </div>
            </div>
          </div>
        </section>

        {/* Cora Image Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Image
              src="/images/cora.png"
              alt="Cora"
              width={800}
              height={600}
              className="mx-auto rounded-2xl hover:scale-105 transition-transform duration-300 w-full max-w-2xl"
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-800/90 backdrop-blur-sm text-white py-8 sm:py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div className="sm:col-span-2 lg:col-span-1">
                <h3 className="text-lg sm:text-xl font-bold mb-4">Plumas de Colores</h3>
                <p className="text-gray-300 mb-4 text-sm sm:text-base">
                  Creando magia con cada pluma, inspirando creatividad en cada hogar.
                </p>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2">
                  <li>
                    <PreloadLink
                      href="/"
                      className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base"
                    >
                      Inicio
                    </PreloadLink>
                  </li>
                  <li>
                    <PreloadLink
                      href="/productos"
                      className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base"
                    >
                      Productos
                    </PreloadLink>
                  </li>
                  <li>
                    <PreloadLink
                      href="/sobre-nosotros"
                      className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base"
                    >
                      Sobre Nosotros
                    </PreloadLink>
                  </li>
                  <li>
                    <PreloadLink
                      href="/contacto"
                      className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base"
                    >
                      Contacto
                    </PreloadLink>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold mb-4">Atención al Cliente</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base">
                      Envíos
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base">
                      Devoluciones
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors text-sm sm:text-base">
                      Soporte
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="text-base sm:text-lg font-semibold mb-4">Síguenos</h4>
                <p className="text-gray-300 mb-4 text-sm sm:text-base">
                  Mantente al día con nuestras últimas creaciones
                </p>
                <div className="flex space-x-4">
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                    <span className="text-white text-sm font-bold">f</span>
                  </div>
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                    <span className="text-white text-sm font-bold">@</span>
                  </div>
                  <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                    <span className="text-white text-sm font-bold">in</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
              <p className="text-gray-300 text-sm sm:text-base">
                © 2024 Plumas de Colores. Todos los derechos reservados.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenRecentlyViewed={() => setIsRecentlyViewedOpen(true)}
        onOpenLikedProducts={() => setIsLikedProductsOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />
      <CartSidebar onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} products={products} />
      <RecentlyViewedModal isOpen={isRecentlyViewedOpen} onClose={() => setIsRecentlyViewedOpen(false)} />
      <LikedProductsModal isOpen={isLikedProductsOpen} onClose={() => setIsLikedProductsOpen(false)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  )
}
