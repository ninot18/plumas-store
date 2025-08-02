"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ShoppingCart, Menu, Search, User, ArrowLeft, MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { CartSidebar } from "@/components/cart-sidebar"
import { useState } from "react"
import { CheckoutModal } from "@/components/checkout-modal"
import { CartSuccessAnimation } from "@/components/celebration-animations"
import { SearchModal } from "@/components/search-modal"
import { MobileMenu } from "@/components/mobile-menu"
import { LoadingButton } from "@/components/loading-spinner"
import { PreloadLink } from "@/components/preload-link"

export default function ContactoPage() {
  const { getTotalItems, setIsCartOpen, showCelebration, celebrationProduct, resetCelebration } = useCart()
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setFormSubmitted(true)
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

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
                  <PreloadLink
                    href="/sobre-nosotros"
                    className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
                  >
                    Sobre Nosotros
                  </PreloadLink>
                  <PreloadLink href="/contacto" className="text-pink-600 font-medium">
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
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">Contáctanos</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Estamos aquí para ayudarte. Ponte en contacto con nosotros y te responderemos lo antes posible
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-8 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="bg-pink-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-6 w-6 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Dirección</h3>
                  <p className="text-gray-600 text-sm">
                    Calle de los Colores 123
                    <br />
                    Bogotá, Colombia
                    <br />
                    CP 110111
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="bg-pink-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-6 w-6 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Teléfono</h3>
                  <p className="text-gray-600 text-sm">
                    +57 1 234 5678
                    <br />
                    +57 300 123 4567
                    <br />
                    Lun - Vie: 9AM - 6PM
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="bg-pink-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-6 w-6 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Email</h3>
                  <p className="text-gray-600 text-sm">
                    info@plumasdecolores.com
                    <br />
                    ventas@plumasdecolores.com
                    <br />
                    soporte@plumasdecolores.com
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="bg-pink-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                    <Clock className="h-6 w-6 text-pink-500" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Horarios</h3>
                  <p className="text-gray-600 text-sm">
                    Lunes - Viernes
                    <br />
                    9:00 AM - 6:00 PM
                    <br />
                    Sábados: 10:00 AM - 2:00 PM
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Form and Map */}
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card className="bg-white/90 backdrop-blur-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Envíanos un Mensaje</h2>

                  {formSubmitted ? (
                    <div className="text-center py-8">
                      <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <Send className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">¡Mensaje Enviado!</h3>
                      <p className="text-gray-600 mb-6">
                        Gracias por contactarnos. Te responderemos dentro de las próximas 24 horas.
                      </p>
                      <Button
                        onClick={() => setFormSubmitted(false)}
                        className="bg-pink-500 hover:bg-pink-600 text-white"
                      >
                        Enviar Otro Mensaje
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Nombre Completo *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            placeholder="Tu nombre completo"
                          />
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                            Email *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            placeholder="tu@email.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                            Teléfono
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            placeholder="+57 300 123 4567"
                          />
                        </div>

                        <div>
                          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                            Asunto *
                          </label>
                          <select
                            id="subject"
                            name="subject"
                            required
                            value={formData.subject}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                          >
                            <option value="">Selecciona un asunto</option>
                            <option value="consulta-producto">Consulta sobre Producto</option>
                            <option value="pedido">Información de Pedido</option>
                            <option value="soporte">Soporte Técnico</option>
                            <option value="colaboracion">Colaboración</option>
                            <option value="otro">Otro</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                          Mensaje *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent resize-none"
                          placeholder="Cuéntanos cómo podemos ayudarte..."
                        />
                      </div>

                      <LoadingButton
                        type="submit"
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-md text-lg font-medium flex items-center justify-center gap-2"
                        isLoading={isSubmitting}
                      >
                        {!isSubmitting && <Send className="h-5 w-5" />}
                        {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                      </LoadingButton>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Map and Additional Info */}
              <div className="space-y-8">
                <Card className="bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">Encuéntranos</h2>
                    <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center mb-6">
                      <div className="text-center text-gray-500">
                        <MapPin className="h-12 w-12 mx-auto mb-2" />
                        <p>Mapa Interactivo</p>
                        <p className="text-sm">Calle de los Colores 123, Bogotá</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-pink-500 mt-1" />
                        <div>
                          <p className="font-medium text-gray-800">Dirección Completa</p>
                          <p className="text-gray-600 text-sm">
                            Calle de los Colores 123, Barrio La Candelaria
                            <br />
                            Bogotá, Colombia, CP 110111
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Clock className="h-5 w-5 text-pink-500 mt-1" />
                        <div>
                          <p className="font-medium text-gray-800">Horarios de Atención</p>
                          <p className="text-gray-600 text-sm">
                            Lunes a Viernes: 9:00 AM - 6:00 PM
                            <br />
                            Sábados: 10:00 AM - 2:00 PM
                            <br />
                            Domingos: Cerrado
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/90 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Síguenos en Redes Sociales</h3>
                    <p className="text-gray-600 mb-6">
                      Mantente al día con nuestras últimas creaciones y ofertas especiales
                    </p>
                    <div className="flex space-x-4">
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                        <span className="text-white font-bold">f</span>
                      </div>
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                        <span className="text-white font-bold">@</span>
                      </div>
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                        <span className="text-white font-bold">in</span>
                      </div>
                      <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-600 transition-all duration-300 hover:scale-110">
                        <span className="text-white font-bold">YT</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Preguntas Frecuentes</h2>
              <p className="text-lg text-gray-600">Encuentra respuestas rápidas a las preguntas más comunes</p>
            </div>

            <div className="space-y-6">
              <Card className="bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">¿Cuánto tiempo tarda el envío?</h3>
                  <p className="text-gray-600">
                    Los envíos dentro de Bogotá tardan 1-2 días hábiles. Para otras ciudades de Colombia, el tiempo de
                    entrega es de 3-5 días hábiles.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">¿Ofrecen garantía en sus productos?</h3>
                  <p className="text-gray-600">
                    Sí, todos nuestros productos tienen garantía de calidad. Si no estás satisfecho con tu compra,
                    puedes devolverla dentro de los primeros 30 días para un reembolso completo.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">¿Las plumas son naturales?</h3>
                  <p className="text-gray-600">
                    Sí, todas nuestras plumas son 100% naturales y obtenidas de manera ética. Trabajamos con proveedores
                    certificados que garantizan el bienestar animal.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-white/90 backdrop-blur-sm">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-2">¿Hacen envíos internacionales?</h3>
                  <p className="text-gray-600">
                    Actualmente solo realizamos envíos dentro de Colombia. Estamos trabajando para expandir nuestros
                    servicios internacionalmente en el futuro cercano.
                  </p>
                </CardContent>
              </Card>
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
