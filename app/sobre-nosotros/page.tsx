"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Heart, Menu, Search, User, ArrowLeft, Award, Users, Sparkles } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { useState } from "react"
import { CheckoutModal } from "@/components/checkout-modal"
import { CartSuccessAnimation } from "@/components/celebration-animations"
import { SearchModal } from "@/components/search-modal"
import { MobileMenu } from "@/components/mobile-menu"
import { PreloadLink } from "@/components/preload-link"

export default function SobreNosotrosPage() {
  const { getTotalItems, setIsCartOpen, showCelebration, celebrationProduct, resetCelebration } = useCart()
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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
                  <PreloadLink href="/">
                    <h1 className="text-lg font-bold text-gray-800">Plumas</h1>
                  </PreloadLink>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex space-x-8">
                  <PreloadLink href="/" className="text-gray-700 hover:text-pink-600 transition-colors font-medium">
                    Inicio
                  </PreloadLink>
                  <PreloadLink
                    href="/productos"
                    className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                  >
                    Productos
                  </PreloadLink>
                  <PreloadLink href="/sobre-nosotros" className="text-pink-600 font-medium">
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

            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Sobre Nosotros</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Conoce la historia detrás de Plumas de Colores y nuestra pasión por crear belleza
              </p>
            </div>
          </div>
        </section>

        {/* Hero Story Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Nuestra Historia</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Plumas de Colores nació de un sueño simple pero poderoso: llevar la magia y la belleza de la
                    naturaleza a cada hogar. Todo comenzó cuando nuestra fundadora, María Elena, descubrió su
                    fascinación por las plumas durante un viaje por los Andes colombianos.
                  </p>
                  <p>
                    Inspirada por la diversidad de colores y texturas que encontró, decidió crear una empresa que no
                    solo vendiera plumas, sino que contara historias a través de cada pieza. Cada pluma en nuestra
                    colección es cuidadosamente seleccionada y preparada con técnicas artesanales tradicionales.
                  </p>
                  <p>
                    Hoy, después de más de 5 años, seguimos comprometidos con la calidad, la sostenibilidad y la belleza
                    que nos caracteriza. Cada pluma que llega a tu hogar lleva consigo una historia de pasión y
                    dedicación.
                  </p>
                </div>
              </div>
              <div className="relative">
                <Image
                  src="/images/cora.png"
                  alt="Nuestra historia"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-lg w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-pink-500 text-white p-4 rounded-2xl shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold">5+</div>
                    <div className="text-sm">Años de experiencia</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Nuestros Valores</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Los principios que guían cada decisión que tomamos
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Pasión</h3>
                  <p className="text-gray-600">
                    Cada pluma es seleccionada con amor y dedicación. Nuestra pasión se refleja en la calidad y belleza
                    de cada pieza que ofrecemos.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Award className="h-8 w-8 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Calidad</h3>
                  <p className="text-gray-600">
                    Utilizamos solo los mejores materiales y técnicas artesanales para garantizar que cada producto
                    cumpla con nuestros altos estándares.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-8 text-center">
                  <div className="bg-pink-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="h-8 w-8 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Creatividad</h3>
                  <p className="text-gray-600">
                    Creemos que cada hogar merece un toque único. Nuestras plumas inspiran creatividad y añaden magia a
                    cualquier espacio.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Nuestro Equipo</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Las personas apasionadas que hacen posible la magia de Plumas de Colores
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-pink-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">María Elena</h3>
                  <p className="text-pink-600 font-medium mb-3">Fundadora & CEO</p>
                  <p className="text-gray-600 text-sm">
                    Visionaria y apasionada por la belleza natural. María Elena lidera con el corazón y la experiencia
                    de más de 5 años en el sector.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-pink-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Carlos Mendoza</h3>
                  <p className="text-pink-600 font-medium mb-3">Director de Calidad</p>
                  <p className="text-gray-600 text-sm">
                    Experto artesano con 15 años de experiencia. Carlos se asegura de que cada pluma cumpla con nuestros
                    estándares de excelencia.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 bg-pink-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-pink-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Ana Sofía</h3>
                  <p className="text-pink-600 font-medium mb-3">Diseñadora Creativa</p>
                  <p className="text-gray-600 text-sm">
                    Artista y diseñadora que aporta creatividad e innovación a cada nueva colección. Su ojo para el
                    detalle es incomparable.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 sm:p-12">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Nuestros Logros</h2>
                <p className="text-lg text-gray-600">Números que reflejan nuestro compromiso y crecimiento</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">1000+</div>
                  <div className="text-gray-600">Clientes Felices</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">50+</div>
                  <div className="text-gray-600">Variedades de Plumas</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">5</div>
                  <div className="text-gray-600">Años de Experiencia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl font-bold text-pink-600 mb-2">98%</div>
                  <div className="text-gray-600">Satisfacción del Cliente</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 sm:py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">¿Listo para Descubrir la Magia?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Únete a nuestra familia de clientes satisfechos y descubre cómo nuestras plumas pueden transformar tu
              espacio en algo verdaderamente especial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PreloadLink href="/productos">
                <Button
                  size="lg"
                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 text-lg w-full sm:w-auto"
                >
                  Ver Productos
                </Button>
              </PreloadLink>
              <PreloadLink href="/contacto">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-pink-500 text-pink-600 hover:bg-pink-50 px-8 py-3 text-lg w-full sm:w-auto bg-transparent"
                >
                  Contáctanos
                </Button>
              </PreloadLink>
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
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} products={products} />
    </div>
  )
}
