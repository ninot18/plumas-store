"use client"

import { useEffect, useState } from "react"
import { Check, ShoppingCart, Sparkles, Heart } from "lucide-react"

interface ConfettiProps {
  isActive: boolean
  onComplete: () => void
}

export function Confetti({ isActive, onComplete }: ConfettiProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>(
    [],
  )

  useEffect(() => {
    if (isActive) {
      const colors = ["#ec4899", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6"]
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
      }))
      setParticles(newParticles)

      const timer = setTimeout(() => {
        setParticles([])
        onComplete()
      }, 2000) // Changed from 3000 to 2000 to match order complete timing

      return () => clearTimeout(timer)
    }
  }, [isActive, onComplete])

  if (!isActive) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full animate-bounce"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: "2s",
          }}
        />
      ))}
    </div>
  )
}

interface CartSuccessAnimationProps {
  isVisible: boolean
  productName: string
  onComplete: () => void
}

export function CartSuccessAnimation({ isVisible, productName, onComplete }: CartSuccessAnimationProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onComplete, 1000)
      return () => clearTimeout(timer)
    }
  }, [isVisible, onComplete])

  if (!isVisible) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center z-[90] pointer-events-none">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-4 transform animate-bounce border-4 border-pink-200">
        <div className="text-center">
          <div className="relative mb-4">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto animate-pulse">
              <ShoppingCart className="h-8 w-8 text-pink-500" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center animate-ping">
              <Check className="h-4 w-4 text-white" />
            </div>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 mb-2">¡Agregado al carrito!</h3>
          <p className="text-sm text-gray-600 mb-4">{productName}</p>

          <div className="flex justify-center space-x-1">
            {[...Array(3)].map((_, i) => (
              <Sparkles
                key={i}
                className="h-4 w-4 text-pink-400 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

interface OrderCompleteAnimationProps {
  isVisible: boolean
  onComplete: () => void
}

export function OrderCompleteAnimation({ isVisible, onComplete }: OrderCompleteAnimationProps) {
  const [showHearts, setShowHearts] = useState(false)

  useEffect(() => {
    if (isVisible) {
      const heartsTimer = setTimeout(() => setShowHearts(true), 200) // Start hearts earlier
      const completeTimer = setTimeout(() => {
        setShowHearts(false)
        onComplete()
      }, 2000) // Changed from 4000 to 2000 for 2 seconds total

      return () => {
        clearTimeout(heartsTimer)
        clearTimeout(completeTimer)
      }
    }
  }, [isVisible, onComplete])

  if (!isVisible) return null

  return (
    <>
      {/* Floating Hearts */}
      {showHearts && (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-pink-400 animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 20 + 10}px`,
                animationDelay: `${Math.random() * 1}s`, // Reduced delay for faster start
                animationDuration: `${Math.random() * 1 + 1.5}s`, // Shorter duration
              }}
            />
          ))}
        </div>
      )}

      {/* Success Message */}
      <div className="fixed inset-0 flex items-center justify-center z-[90] pointer-events-none">
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl shadow-2xl p-12 max-w-md mx-4 transform animate-pulse text-white text-center">
          <div className="relative mb-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto animate-spin">
              <Check className="h-12 w-12 text-white" />
            </div>
            <div className="absolute inset-0 w-24 h-24 border-4 border-white/30 rounded-full mx-auto animate-ping" />
          </div>

          <h2 className="text-2xl font-bold mb-4">¡Pedido Exitoso!</h2>
          <p className="text-lg opacity-90 mb-6">Tu compra ha sido procesada</p>

          <div className="flex justify-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 bg-white rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.1}s` }}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

interface FloatingCartIconProps {
  isActive: boolean
  startPosition: { x: number; y: number }
  onComplete: () => void
}

export function FloatingCartIcon({ isActive, startPosition, onComplete }: FloatingCartIconProps) {
  useEffect(() => {
    if (isActive) {
      const timer = setTimeout(onComplete, 1000)
      return () => clearTimeout(timer)
    }
  }, [isActive, onComplete])

  if (!isActive) return null

  return (
    <div
      className="fixed z-[80] pointer-events-none"
      style={{
        left: startPosition.x,
        top: startPosition.y,
      }}
    >
      <div className="animate-ping">
        <ShoppingCart className="h-8 w-8 text-pink-500" />
      </div>
    </div>
  )
}
