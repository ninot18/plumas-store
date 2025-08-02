import { type NextRequest, NextResponse } from "next/server"
import { query } from "@/lib/database"
import { withOptionalAuth, type AuthenticatedRequest } from "@/lib/middleware"

export async function GET(request: NextRequest) {
  return withOptionalAuth(request, async (req: AuthenticatedRequest) => {
    try {
      const { searchParams } = new URL(req.url)
      const category = searchParams.get("category")
      const search = searchParams.get("search")
      const limit = Number.parseInt(searchParams.get("limit") || "20")
      const offset = Number.parseInt(searchParams.get("offset") || "0")
      const sortBy = searchParams.get("sortBy") || "name"
      const sortOrder = searchParams.get("sortOrder") || "asc"

      let queryText = `
        SELECT p.*, c.name as category_name
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.is_active = true
      `
      const queryParams: any[] = []
      let paramCount = 0

      // Add category filter
      if (category && category !== "Todas") {
        paramCount++
        queryText += ` AND c.name = $${paramCount}`
        queryParams.push(category)
      }

      // Add search filter
      if (search) {
        paramCount++
        queryText += ` AND (p.name ILIKE $${paramCount} OR p.description ILIKE $${paramCount})`
        queryParams.push(`%${search}%`)
      }

      // Add sorting
      const validSortFields = ["name", "price", "rating", "created_at"]
      const validSortOrders = ["asc", "desc"]

      if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder)) {
        queryText += ` ORDER BY p.${sortBy} ${sortOrder.toUpperCase()}`
      } else {
        queryText += ` ORDER BY p.name ASC`
      }

      // Add pagination
      paramCount++
      queryText += ` LIMIT $${paramCount}`
      queryParams.push(limit)

      paramCount++
      queryText += ` OFFSET $${paramCount}`
      queryParams.push(offset)

      const result = await query(queryText, queryParams)

      // Get total count for pagination
      let countQuery = `
        SELECT COUNT(*) as total
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE p.is_active = true
      `
      const countParams: any[] = []
      let countParamCount = 0

      if (category && category !== "Todas") {
        countParamCount++
        countQuery += ` AND c.name = $${countParamCount}`
        countParams.push(category)
      }

      if (search) {
        countParamCount++
        countQuery += ` AND (p.name ILIKE $${countParamCount} OR p.description ILIKE $${countParamCount})`
        countParams.push(`%${search}%`)
      }

      const countResult = await query(countQuery, countParams)
      const total = Number.parseInt(countResult.rows[0].total)

      // Format products
      const products = result.rows.map((row) => ({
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
      }))

      return NextResponse.json({
        success: true,
        products,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total,
        },
      })
    } catch (error) {
      console.error("Products fetch error:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  })
}
