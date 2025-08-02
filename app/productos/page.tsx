"use client"

import { ShoppingCart, Menu, Search, User, Filter, ArrowLeft } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { useState } from "react"
import { CheckoutModal } from "@/components/checkout-modal"
import { CartSuccessAnimation } from "@/components/celebration-animations"
import { SearchModal } from "@/components/search-modal"
import { MobileMenu } from "@/components/mobile-menu"
import { PreloadLink } from "@/components/preload-link"
import { PreloadProductCard } from "@/components/preload-product-card"

export default function ProductosPage() {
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
  const [selectedCategory, setSelectedCategory] = useState("Todas")
  const [sortBy, setSortBy] = useState("name")

  const allProducts = [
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
    {
      id: 7,
      name: "Pluma Plateada",
      price: "$29.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4,
      reviews: 20,
      category: "Elegante",
      description: "Pluma plateada con acabado metálico brillante",
    },
    {
      id: 8,
      name: "Pluma Coral",
      price: "$24.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 5,
      reviews: 16,
      category: "Suave",
      description: "Hermosa pluma en tono coral suave y cálido",
    },
    {
      id: 9,
      name: "Pluma Turquesa",
      price: "$26.99",
      image: "/placeholder.svg?height=300&width=300",
      rating: 4,
      reviews: 22,
      category: "Natural",
      description: "Pluma turquesa que evoca las aguas cristalinas del mar",
    },
  ]

  const categories = ["Todas", "Colorida", "Elegante", "Suave", "Natural", "Mística", "Lujosa"]

  const filteredProducts = allProducts.filter(
    (product) => selectedCategory === "Todas" || product.category === selectedCategory,
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return Number.parseFloat(a.price.replace("$", "")) - Number.parseFloat(b.price.replace("$", ""))
      case "price-high":
        return Number.parseFloat(b.price.replace("$", "")) - Number.parseFloat(a.price.replace("$", ""))
      case "rating":
        return b.rating - a.rating
      case "name":
      default:
        return a.name.localeCompare(b.name)
    }
  })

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
                  <PreloadLink href="/">
                    <h1 className="text-lg font-bold text-gray-800">Plumas</h1>
                  </PreloadLink>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex space-x-8">
                  <PreloadLink href="/" className="text-gray-700 hover:text-pink-600 transition-colors font-medium">
                    Inicio
                  </PreloadLink>
                  <PreloadLink href="/productos" className="text-pink-600 font-medium">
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
                  className="hidden sm:block h-6 w-6 text-gray-600 cursor-pointer hover:text-pink-600 transition-colors"
                  aria-label="Mi cuenta"
                >
                  <User className="h-6 w-6" />
                </button>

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

        {/* Page Header */}
        <section className="py-8 sm:py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center mb-6">
              <PreloadLink
                href="/"
                className="flex items-center text-gray-600 hover:text-pink-600 transition-colors mr-4"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Volver al Inicio
              </PreloadLink>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Todos Nuestros Productos</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explora nuestra colección completa de plumas artesanales, cada una única y especial
              </p>
            </div>

            {/* Filters and Sort */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? "bg-pink-500 text-white"
                        : "bg-white/80 text-gray-700 hover:bg-pink-100"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-gray-600" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white/80 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  <option value="name">Ordenar por Nombre</option>
                  <option value="price-low">Precio: Menor a Mayor</option>
                  <option value="price-high">Precio: Mayor a Menor</option>
                  <option value="rating">Mejor Calificación</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {sortedProducts.map((product) => (
                <PreloadProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  isLoading={isLoading}
                  loadingItemId={loadingItemId}
                />
              ))}
            </div>

            {/* Results Info */}
            <div className="text-center mt-12">
              <p className="text-gray-600">
                Mostrando {sortedProducts.length} de {allProducts.length} productos
                {selectedCategory !== "Todas" && ` en la categoría "${selectedCategory}"`}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Modals */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />
      <CartSidebar onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} products={allProducts} />
    </div>
  )
}
