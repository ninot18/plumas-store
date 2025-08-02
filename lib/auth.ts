import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { query } from "./database"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
const JWT_EXPIRES_IN = "30d"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  createdAt: string
}

export interface JWTPayload {
  userId: string
  email: string
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Generate JWT token
export function generateToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN })
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload {
  return jwt.verify(token, JWT_SECRET) as JWTPayload
}

// Get user by ID
export async function getUserById(userId: string): Promise<User | null> {
  const result = await query("SELECT id, email, first_name, last_name, phone, created_at FROM users WHERE id = $1", [
    userId,
  ])

  if (result.rows.length === 0) return null

  const user = result.rows[0]
  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    phone: user.phone,
    createdAt: user.created_at,
  }
}

// Get user by email
export async function getUserByEmail(email: string): Promise<(User & { passwordHash: string }) | null> {
  const result = await query(
    "SELECT id, email, password_hash, first_name, last_name, phone, created_at FROM users WHERE email = $1",
    [email.toLowerCase()],
  )

  if (result.rows.length === 0) return null

  const user = result.rows[0]
  return {
    id: user.id,
    email: user.email,
    passwordHash: user.password_hash,
    firstName: user.first_name,
    lastName: user.last_name,
    phone: user.phone,
    createdAt: user.created_at,
  }
}

// Create user
export async function createUser(userData: {
  email: string
  password: string
  firstName: string
  lastName: string
  phone?: string
}): Promise<User> {
  const hashedPassword = await hashPassword(userData.password)

  const result = await query(
    `INSERT INTO users (email, password_hash, first_name, last_name, phone) 
     VALUES ($1, $2, $3, $4, $5) 
     RETURNING id, email, first_name, last_name, phone, created_at`,
    [userData.email.toLowerCase(), hashedPassword, userData.firstName, userData.lastName, userData.phone || null],
  )

  const user = result.rows[0]
  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    phone: user.phone,
    createdAt: user.created_at,
  }
}
