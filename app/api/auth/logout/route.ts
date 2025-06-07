import { NextResponse } from "next/server"
import { clearAuthCookie } from "@/lib/auth"

/**
 * @swagger
 * /api/auth/logout:
 *   post:
 *     summary: Logout a user
 *     description: Clears the session cookie and logs out the current user
 *     tags: [Authentication]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Logout successful, session cookie cleared
 *         headers:
 *           Set-Cookie:
 *             description: Session cookie cleared
 *             schema:
 *               type: string
 *               example: session=; HttpOnly; Secure; SameSite=Strict; Max-Age=0
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Logout successful
 *       401:
 *         description: Unauthorized - no valid session
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
export async function POST() {
  await clearAuthCookie()

  return NextResponse.json({
    message: "Logout successful",
  })
}
