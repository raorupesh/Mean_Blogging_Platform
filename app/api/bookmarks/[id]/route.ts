"use server"

import { NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { BookmarkService } from "@/services/BookmarkService"

/**
 * @swagger
 * /api/bookmarks/{id}:
 *   get:
 *     summary: Check if a post is bookmarked by the current user
 *     tags: [Bookmarks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Post ID
 *     responses:
 *       200:
 *         description: Bookmark status
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 isBookmarked:
 *                   type: boolean
 *       400:
 *         description: Invalid post ID
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
// GET /api/bookmarks/[id] - Check if a post is bookmarked
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const postId = parseInt(id)

    if (isNaN(postId)) {
      return NextResponse.json(
        { error: "Invalid post ID" },
        { status: 400 }
      )
    }

    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    const isBookmarked = await BookmarkService.isBookmarked(currentUser.id, postId);

    return NextResponse.json({
      isBookmarked
    })
  } catch (error) {
    console.error("Error checking bookmark status:", error)
    return NextResponse.json(
      { error: "Failed to check bookmark status" },
      { status: 500 }
    )
  }
}

/**
 * @swagger
 * /api/bookmarks/{id}:
 *   delete:
 *     summary: Remove a bookmark
 *     tags: [Bookmarks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Post ID
 *     responses:
 *       200:
 *         description: Bookmark removed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid post ID
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
// DELETE /api/bookmarks/[id] - Remove a bookmark
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;
    const postId = parseInt(id)

    if (isNaN(postId)) {
      return NextResponse.json(
        { error: "Invalid post ID" },
        { status: 400 }
      )
    }

    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      )
    }

    await BookmarkService.deleteBookmark(currentUser.id, postId);

    return NextResponse.json({
      message: "Bookmark removed successfully"
    })
  } catch (error) {
    console.error("Error removing bookmark:", error)
    return NextResponse.json(
      { error: "Failed to remove bookmark" },
      { status: 500 }
    )
  }
}
