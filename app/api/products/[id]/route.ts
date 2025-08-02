import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/database"
import { withOptionalAuth, type AuthenticatedRequest } from "@/lib/middleware"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  return withOptionalAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const productId = params.id

      // Get product details
      const result = await query(
        `SELECT p.*, c.name as category_name
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.id = $1 AND p.is_active = true`,
        [productId],
      )

      if (result.rows.length === 0) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 })
      }

      const row = result.rows[0]
      const product = {
        id: row.id,
        name: row.name,
        description: row.description,
        price: `$${Number.parseFloat(row.price).toFixed(2)}`,
        category: row.category_name,
        image: row.image_url,
        rating: Number.parseFloat(row.rating),
        reviews: row.review_count,
        stockQuantity: row.stock_quantity,
        createdAt: row.created_at,
      }

      // Track recently viewed if user is authenticated
      if (req.user) {
        await query(
          `INSERT INTO recently_viewed (user_id, product_id, viewed_at)
           VALUES ($1, $2, CURRENT_TIMESTAMP)
           ON CONFLICT (user_id, product_id)
           DO UPDATE SET viewed_at = CURRENT_TIMESTAMP`,
          [req.user.id, productId],
        )
      }

      return NextResponse.json({
        success: true,
        product,
      })
    } catch (error) {
      console.error("Product fetch error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
