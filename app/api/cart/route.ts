import { type NextRequest, NextResponse } from "next/server"
import { query, transaction } from "@/lib/database"
import { withAuth, type AuthenticatedRequest } from "@/lib/middleware"

// Get user's cart
export async function GET(request: NextRequest) {
  return withAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const result = await query(
        `SELECT 
           ci.id,
           ci.quantity,
           ci.price,
           p.id as product_id,
           p.name as product_name,
           p.description as product_description,
           p.image_url as product_image,
           p.stock_quantity
         FROM cart_items ci
         JOIN shopping_carts sc ON ci.cart_id = sc.id
         JOIN products p ON ci.product_id = p.id
         WHERE sc.user_id = $1 AND p.is_active = true
         ORDER BY ci.created_at DESC`,
        [req.user!.id],
      )

      const items = result.rows.map((row) => ({
        id: row.id,
        productId: row.product_id,
        name: row.product_name,
        description: row.product_description,
        price: `$${Number.parseFloat(row.price).toFixed(2)}`,
        image: row.product_image,
        quantity: row.quantity,
        stockQuantity: row.stock_quantity,
      }))

      const totalPrice = result.rows.reduce((sum, row) => {
        return sum + Number.parseFloat(row.price) * row.quantity
      }, 0)

      return NextResponse.json({
        success: true,
        items,
        totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
        totalPrice: totalPrice.toFixed(2),
      })
    } catch (error) {
      console.error("Cart fetch error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}

// Add item to cart
export async function POST(request: NextRequest) {
  return withAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const body = await request.json()
      const { productId, quantity = 1 } = body

      if (!productId || quantity < 1) {
        return NextResponse.json({ error: "Invalid product ID or quantity" }, { status: 400 })
      }

      await transaction(async (client) => {
        // Get or create cart
        const cartResult = await client.query("SELECT id FROM shopping_carts WHERE user_id = $1", [req.user!.id])

        let cartId
        if (cartResult.rows.length === 0) {
          const newCartResult = await client.query("INSERT INTO shopping_carts (user_id) VALUES ($1) RETURNING id", [
            req.user!.id,
          ])
          cartId = newCartResult.rows[0].id
        } else {
          cartId = cartResult.rows[0].id
        }

        // Get product details
        const productResult = await client.query(
          "SELECT price, stock_quantity FROM products WHERE id = $1 AND is_active = true",
          [productId],
        )

        if (productResult.rows.length === 0) {
          throw new Error("Product not found")
        }

        const product = productResult.rows[0]
        if (product.stock_quantity < quantity) {
          throw new Error("Insufficient stock")
        }

        // Check if item already exists in cart
        const existingItemResult = await client.query(
          "SELECT id, quantity FROM cart_items WHERE cart_id = $1 AND product_id = $2",
          [cartId, productId],
        )

        if (existingItemResult.rows.length > 0) {
          // Update existing item
          const existingItem = existingItemResult.rows[0]
          const newQuantity = existingItem.quantity + quantity

          if (newQuantity > product.stock_quantity) {
            throw new Error("Insufficient stock")
          }

          await client.query("UPDATE cart_items SET quantity = $1 WHERE id = $2", [newQuantity, existingItem.id])
        } else {
          // Add new item
          await client.query("INSERT INTO cart_items (cart_id, product_id, quantity, price) VALUES ($1, $2, $3, $4)", [
            cartId,
            productId,
            quantity,
            product.price,
          ])
        }
      })

      return NextResponse.json({
        success: true,
        message: "Item added to cart successfully",
      })
    } catch (error) {
      console.error("Add to cart error:", error)
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Internal server error" },
        { status: 500 },
      )
    }
  })
}
