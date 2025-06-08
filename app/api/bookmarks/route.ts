"use server"

import { NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { BookmarkService } from "@/services/BookmarkService"

/**
 * @swagger
 * /api/bookmarks:
 *   get:
 *     summary: Get all bookmarks for the current user
 *     description: Retrieve all bookmarks created by the authenticated user
 *     tags: [Bookmarks]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: List of user bookmarks retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 bookmarks:
 *                   type: array
 *                   items:
 *                     allOf:
 *                       - $ref: '#/components/schemas/Bookmark'
 *                       - type: object
 *                         properties:
 *                           post:
 *                             $ref: '#/components/schemas/Post'
 *       401:
 *         description: Unauthorized - authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// GET /api/bookmarks - Get all bookmarks for the current user
export async function GET() {
  try {
    const currentUser = await getCurrentUser()
    
    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const bookmarks = await BookmarkService.getUserBookmarks(currentUser.id);

    return NextResponse.json({ bookmarks })
  } catch (error) {
    console.error("Error fetching bookmarks:", error)
    return NextResponse.json(
      { error: "Failed to fetch bookmarks" },
      { status: 500 }
    )
  }
}

/**
 * @swagger
 * /api/bookmarks:
 *   post:
 *     summary: Create a new bookmark
 *     description: Bookmark a post for the authenticated user
 *     tags: [Bookmarks]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - postId
 *             properties:
 *               postId:
 *                 type: string
 *                 description: ID of the post to bookmark
 *                 example: "123"
 *     responses:
 *       201:
 *         description: Post bookmarked successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Post bookmarked successfully
 *       400:
 *         description: Invalid input or post already bookmarked
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized - authentication required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// POST /api/bookmarks - Create a new bookmark
export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()
    
    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const { postId } = await request.json()

    if (!postId) {
      return NextResponse.json(
        { error: "Post ID is required" },
        { status: 400 }
      )
    }

    // Check if already bookmarked
    const isBookmarked = await BookmarkService.isBookmarked(currentUser.id, postId);

    if (isBookmarked) {
      return NextResponse.json(
        { error: "Post already bookmarked" },
        { status: 400 }
      )
    }

    // Create bookmark
    await BookmarkService.createBookmark(currentUser.id, postId);

    return NextResponse.json({ 
      message: "Post bookmarked successfully" 
    }, { status: 201 })
  } catch (error) {
    console.error("Error creating bookmark:", error)
    return NextResponse.json(
      { error: "Failed to bookmark post" },
      { status: 500 }
    )
  }
}
