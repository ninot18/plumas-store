"use client"

import type React from "react"

import { useState } from "react"
import { useCart } from "@/contexts/cart-context"
import { X, ChevronLeft, ChevronRight, Check, CreditCard, Truck, MapPin } from "lucide-react"
import Image from "next/image"
import { LoadingSpinner, LoadingButton } from "./loading-spinner"
import { Confetti, OrderCompleteAnimation } from "./celebration-animations"

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
}

interface ShippingInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

interface PaymentInfo {
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  billingAddress: string
  billingCity: string
  billingState: string
  billingZipCode: string
  sameAsShipping: boolean
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { items, getTotalPrice, clearCart } = useCart()
  const [currentStep, setCurrentStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [isStepLoading, setIsStepLoading] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [showOrderAnimation, setShowOrderAnimation] = useState(false)

  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "México",
  })

  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    billingAddress: "",
    billingCity: "",
    billingState: "",
    billingZipCode: "",
    sameAsShipping: true,
  })

  const shippingCost = 5.99
  const tax = getTotalPrice() * 0.16 // 16% IVA
  const totalWithShipping = getTotalPrice() + shippingCost + tax

  if (!isOpen) return null

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsStepLoading(true)

    try {
      // Simulate validation/processing
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setCurrentStep(2)
    } finally {
      setIsStepLoading(false)
    }
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    try {
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000))

      // Trigger celebrations
      setShowConfetti(true)
      setShowOrderAnimation(true)
      setOrderComplete(true)
      setCurrentStep(3)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleOrderComplete = async () => {
    setIsStepLoading(true)

    try {
      await clearCart()
      onClose()
      setCurrentStep(1)
      setOrderComplete(false)
      setShowConfetti(false)
      setShowOrderAnimation(false)
    } finally {
      setIsStepLoading(false)
    }
  }

  const handleStepBack = async () => {
    setIsStepLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 300))
      setCurrentStep(1)
    } finally {
      setIsStepLoading(false)
    }
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }

    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`
    }
    return v
  }

  return (
    <>
      {/* Celebration Animations */}
      <Confetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} />
      <OrderCompleteAnimation isVisible={showOrderAnimation} onComplete={() => setShowOrderAnimation(false)} />

      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <h2 className="text-2xl font-semibold text-gray-800">Finalizar Compra</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 border-b bg-gray-50">
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= 1 ? "bg-pink-500 text-white scale-110" : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {currentStep > 1 ? <Check className="h-4 w-4" /> : "1"}
                </div>
                <span className="ml-2 text-sm font-medium">Envío</span>
              </div>

              <div className="flex-1 h-px bg-gray-300" />

              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= 2 ? "bg-pink-500 text-white scale-110" : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {currentStep > 2 ? <Check className="h-4 w-4" /> : "2"}
                </div>
                <span className="ml-2 text-sm font-medium">Pago</span>
              </div>

              <div className="flex-1 h-px bg-gray-300" />

              <div className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                    currentStep >= 3 ? "bg-pink-500 text-white scale-110 animate-pulse" : "bg-gray-300 text-gray-600"
                  }`}
                >
                  {currentStep >= 3 ? <Check className="h-4 w-4" /> : "3"}
                </div>
                <span className="ml-2 text-sm font-medium">Confirmación</span>
              </div>
            </div>
          </div>

          <div className="flex max-h-[calc(90vh-200px)]">
            {/* Main Content */}
            <div className="flex-1 p-6 overflow-y-auto relative">
              {/* Step loading overlay */}
              {isStepLoading && (
                <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10">
                  <div className="text-center">
                    <LoadingSpinner size="lg" className="mx-auto mb-4" />
                    <p className="text-gray-600">Procesando...</p>
                  </div>
                </div>
              )}

              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Truck className="h-5 w-5 text-pink-500" />
                    <h3 className="text-lg font-semibold">Información de Envío</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Apellidos</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <input
                        type="email"
                        required
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                      <input
                        type="tel"
                        required
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Dirección</label>
                    <input
                      type="text"
                      required
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Ciudad</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Código Postal</label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.zipCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <LoadingButton
                      type="submit"
                      className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-md flex items-center gap-2"
                      isLoading={isStepLoading}
                    >
                      {isStepLoading ? "Validando..." : "Continuar al Pago"}
                      {!isStepLoading && <ChevronRight className="h-4 w-4" />}
                    </LoadingButton>
                  </div>
                </form>
              )}

              {/* Step 2: Payment Information */}
              {currentStep === 2 && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <CreditCard className="h-5 w-5 text-pink-500" />
                    <h3 className="text-lg font-semibold">Información de Pago</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Número de Tarjeta</label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        value={paymentInfo.cardNumber}
                        onChange={(e) =>
                          setPaymentInfo({ ...paymentInfo, cardNumber: formatCardNumber(e.target.value) })
                        }
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Vencimiento</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          value={paymentInfo.expiryDate}
                          onChange={(e) =>
                            setPaymentInfo({ ...paymentInfo, expiryDate: formatExpiryDate(e.target.value) })
                          }
                          placeholder="MM/AA"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                        <input
                          type="text"
                          required
                          maxLength={4}
                          value={paymentInfo.cvv}
                          onChange={(e) => setPaymentInfo({ ...paymentInfo, cvv: e.target.value.replace(/\D/g, "") })}
                          placeholder="123"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del Titular</label>
                      <input
                        type="text"
                        required
                        value={paymentInfo.cardholderName}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, cardholderName: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                      />
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="sameAsShipping"
                        checked={paymentInfo.sameAsShipping}
                        onChange={(e) => setPaymentInfo({ ...paymentInfo, sameAsShipping: e.target.checked })}
                        className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                      />
                      <label htmlFor="sameAsShipping" className="text-sm text-gray-700">
                        La dirección de facturación es la misma que la de envío
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <LoadingButton
                      type="button"
                      className="border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 px-6 py-2 rounded-md flex items-center gap-2"
                      isLoading={isStepLoading}
                      onClick={handleStepBack}
                    >
                      {!isStepLoading && <ChevronLeft className="h-4 w-4" />}
                      {isStepLoading ? "Cargando..." : "Volver"}
                    </LoadingButton>

                    <LoadingButton
                      type="submit"
                      className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-md"
                      isLoading={isProcessing}
                    >
                      {isProcessing ? "Procesando Pago..." : `Pagar $${totalWithShipping.toFixed(2)}`}
                    </LoadingButton>
                  </div>
                </form>
              )}

              {/* Step 3: Order Confirmation */}
              {currentStep === 3 && orderComplete && (
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <Check className="h-8 w-8 text-green-600" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-2">¡Pedido Confirmado!</h3>
                    <p className="text-gray-600">
                      Tu pedido ha sido procesado exitosamente. Recibirás un email de confirmación en breve.
                    </p>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm font-medium">Envío a:</span>
                    </div>
                    <p className="text-sm text-gray-600">
                      {shippingInfo.firstName} {shippingInfo.lastName}
                      <br />
                      {shippingInfo.address}
                      <br />
                      {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
                    </p>
                  </div>

                  <LoadingButton
                    className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-md"
                    isLoading={isStepLoading}
                    onClick={handleOrderComplete}
                  >
                    {isStepLoading ? "Finalizando..." : "Continuar Comprando"}
                  </LoadingButton>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="w-80 bg-gray-50 p-6 border-l overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Resumen del Pedido</h3>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={50}
                      height={50}
                      className="rounded-md object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      ${(Number.parseFloat(item.price.replace("$", "")) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Envío:</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>IVA (16%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold border-t pt-2">
                  <span>Total:</span>
                  <span className="text-pink-600">${totalWithShipping.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
