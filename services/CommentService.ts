import { db } from "@/lib/db";
import { comments } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";

export interface CommentCreateData {
  postId: number;
  userId: number;
  content: string;
}

export interface CommentUpdateData {
  content: string;
}

export interface CommentUser {
  id: number;
  name: string;
  email: string;
  bio?: string | null;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface CommentWithUser {
  id: number;
  postId: number;
  userId: number;
  content: string;
  createdAt: Date | null;
  updatedAt: Date | null;
  user: CommentUser;
}

export interface CommentPost {
  id: number;
  title: string;
  content: string;
  userId: number;
  createdAt: Date | null;
  updatedAt: Date | null;
  tags: string[] | null;
  imageUrl: string | null;
}

export interface CommentWithUserAndPost extends CommentWithUser {
  post: CommentPost;
}

export class CommentService {
  static async getCommentsByPostId(postId: number) {
    return await db.query.comments.findMany({
      where: eq(comments.postId, postId),
      with: {
        user: true,
      },
      orderBy: desc(comments.createdAt),
    });
  }

  static async getCommentById(id: number) {
    return await db.query.comments.findFirst({
      where: eq(comments.id, id),
      with: {
        user: true,
        post: true,
      },
    });
  }

  static async createComment(data: CommentCreateData) {
    const result = await db.insert(comments)
      .values({
        postId: data.postId,
        userId: data.userId,
        content: data.content,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return result[0];
  }

  static async updateComment(id: number, data: CommentUpdateData) {
    const result = await db
      .update(comments)
      .set({
        content: data.content,
        updatedAt: new Date(),
      })
      .where(eq(comments.id, id))
      .returning();

    return result[0];
  }

  static async deleteComment(id: number) {
    const result = await db
      .delete(comments)
      .where(eq(comments.id, id))
      .returning();

    return result[0];
  }
}