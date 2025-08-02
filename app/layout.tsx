import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/contexts/cart-context"
import { RecentlyViewedProvider } from "@/contexts/recently-viewed-context"
import { LikedProductsProvider } from "@/contexts/liked-products-context"
import { AuthProvider } from "@/contexts/auth-context"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Plumas de Colores - E-commerce",
  description: "Descubre nuestra colección única de plumas artesanales",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <RecentlyViewedProvider>
              <LikedProductsProvider>{children}</LikedProductsProvider>
            </RecentlyViewedProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
