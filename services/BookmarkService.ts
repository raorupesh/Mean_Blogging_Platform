import { db } from "@/lib/db";
import { bookmarks } from "@/lib/schema";
import { eq, and } from "drizzle-orm";

export interface BookmarkCreateData {
  userId: number;
  postId: number;
}

export class BookmarkService {
  static async getUserBookmarks(userId: number) {
    return await db.query.bookmarks.findMany({
      where: eq(bookmarks.userId, userId),
      with: {
        post: {
          with: {
            user: true
          }
        }
      }
    });
  }

  static async createBookmark(userId: number, postId: number) {
    const result = await db.insert(bookmarks)
      .values({
        userId,
        postId,
        createdAt: new Date(),
      })
      .returning();

    return result[0];
  }

  static async deleteBookmark(userId: number, postId: number) {
    const result = await db
      .delete(bookmarks)
      .where(and(
        eq(bookmarks.userId, userId),
        eq(bookmarks.postId, postId)
      ))
      .returning();

    return result[0];
  }

  static async isBookmarked(userId: number, postId: number) {
    const bookmark = await db.query.bookmarks.findFirst({
      where: and(
        eq(bookmarks.userId, userId),
        eq(bookmarks.postId, postId)
      )
    });

    return !!bookmark;
  }

  static async toggleBookmark(userId: number, postId: number) {
    const isBookmarked = await this.isBookmarked(userId, postId);
    
    if (isBookmarked) {
      return await this.deleteBookmark(userId, postId);
    } else {
      return await this.createBookmark(userId, postId);
    }
  }
}