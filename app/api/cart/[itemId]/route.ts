import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/database"
import { withAuth, type AuthenticatedRequest } from "@/lib/middleware"

// Update cart item quantity
export async function PUT(request: NextRequest, { params }: { params: { itemId: string } }) {
  return withAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const body = await request.json()
      const { quantity } = body
      const itemId = params.itemId

      if (quantity < 1) {
        return NextResponse.json({ error: "Quantity must be at least 1" }, { status: 400 })
      }

      // Verify item belongs to user and get product info
      const result = await query(
        `SELECT ci.id, p.stock_quantity
         FROM cart_items ci
         JOIN shopping_carts sc ON ci.cart_id = sc.id
         JOIN products p ON ci.product_id = p.id
         WHERE ci.id = $1 AND sc.user_id = $2`,
        [itemId, req.user!.id],
      )

      if (result.rows.length === 0) {
        return NextResponse.json({ error: "Cart item not found" }, { status: 404 })
      }

      const item = result.rows[0]
      if (quantity > item.stock_quantity) {
        return NextResponse.json({ error: "Insufficient stock" }, { status: 400 })
      }

      // Update quantity
      await query("UPDATE cart_items SET quantity = $1 WHERE id = $2", [quantity, itemId])

      return NextResponse.json({
        success: true,
        message: "Cart item updated successfully",
      })
    } catch (error) {
      console.error("Update cart item error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}

// Remove cart item
export async function DELETE(request: NextRequest, { params }: { params: { itemId: string } }) {
  return withAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const itemId = params.itemId

      // Verify item belongs to user and delete
      const result = await query(
        `DELETE FROM cart_items 
         WHERE id = $1 AND cart_id IN (
           SELECT id FROM shopping_carts WHERE user_id = $2
         )`,
        [itemId, req.user!.id],
      )

      if (result.rowCount === 0) {
        return NextResponse.json({ error: "Cart item not found" }, { status: 404 })
      }

      return NextResponse.json({
        success: true,
        message: "Item removed from cart successfully",
      })
    } catch (error) {
      console.error("Remove cart item error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
