import { type NextRequest, NextResponse } from "next/server"
import { verifyToken, getUserById } from "./auth"

export interface AuthenticatedRequest extends NextRequest {
  user?: {
    id: string
    email: string
    firstName: string
    lastName: string
    phone?: string
  }
}

// Authentication middleware
export async function withAuth(
  request: NextRequest,
  handler: (req: AuthenticatedRequest) => Promise<NextResponse>,
): Promise<NextResponse> {
  try {
    const authHeader = request.headers.get("authorization")

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const payload = verifyToken(token)
    const user = await getUserById(payload.userId)

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 401 })
    }

    // Add user to request
    const authenticatedRequest = request as AuthenticatedRequest
    authenticatedRequest.user = user

    return handler(authenticatedRequest)
  } catch (error) {
    console.error("Auth middleware error:", error)
    return NextResponse.json({ error: "Invalid token" }, { status: 401 })
  }
}

// Optional authentication middleware (doesn't fail if no token)
export async function withOptionalAuth(
  request: NextRequest,
  handler: (req: AuthenticatedRequest) => Promise<NextResponse>,
): Promise<NextResponse> {
  try {
    const authHeader = request.headers.get("authorization")

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.substring(7)
      const payload = verifyToken(token)
      const user = await getUserById(payload.userId)

      if (user) {
        const authenticatedRequest = request as AuthenticatedRequest
        authenticatedRequest.user = user
      }
    }

    return handler(request as AuthenticatedRequest)
  } catch (error) {
    // Continue without authentication if token is invalid
    return handler(request as AuthenticatedRequest)
  }
}
