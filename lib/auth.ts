"use server"

import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { db } from "./db"
import * as schema from "./schema"
import { eq } from "drizzle-orm"

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key"
const TOKEN_EXPIRY = "7d"

// Generate JWT token
export async function generateToken(userId: number) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY })
}

// Verify JWT token
export async function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET) as { userId: number }
  } catch (error) {
    return null
  }
}

// Hash password
export async function hashPassword(password: string) {
  return await bcrypt.hash(password, 10)
}

// Compare password with hash
export async function comparePassword(password: string, hash: string) {
  return await bcrypt.compare(password, hash)
}

// Get current user from cookies
export async function getCurrentUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")
  if (!token) return null

  const decoded = await verifyToken(token.value)
  if (!decoded) return null

  try {
    const result = await db.query.users.findFirst({
      where: eq(schema.users.id, decoded.userId),
    })

    return result || null
  } catch (error) {
    console.error("Error getting current user:", error)
    return null
  }
}

// Set auth cookie
export async function setAuthCookie(token: string) {
  const cookieStore = await cookies()
  cookieStore.set({
    name: "token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: "/",
  })
}

// Clear auth cookie
export async function clearAuthCookie() {
  const cookieStore = await cookies()
  cookieStore.delete("token")
}
