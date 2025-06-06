import { db } from "@/lib/db";
import { posts, users } from "@/lib/schema";
import { desc, eq, SQL, ilike, arrayContains, and, count, or } from "drizzle-orm";

export interface PostCreateData {
  title: string;
  content: string;
  userId: number;
  tags?: string[];
  imageUrl?: string;
}

export interface PostUpdateData {
  title?: string;
  content?: string;
  tags?: string[];
  imageUrl?: string;
}

export interface PostFilters {
  tag?: string;
  search?: string;
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

export class PostService {
  static async getAllPosts(
    filters: PostFilters = {},
    pagination: PaginationOptions = { page: 1, limit: 10 }
  ) {
    const { tag, search } = filters;
    const { page, limit } = pagination;
    const offset = (page - 1) * limit;

    // Create conditions array using SQL filters
    const conditions: SQL[] = [];
    
    if (tag) {
      conditions.push(arrayContains(posts.tags, [tag]));
    }
    
    // Add search condition if search parameter is provided
    if (search && search.trim() !== '') {
      conditions.push(
        or(
          ilike(posts.title, `%${search}%`),
          ilike(posts.content, `%${search}%`)
        )!
      );
    }

    // Apply conditions with query
    const postsResult = await db
      .select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        createdAt: posts.createdAt,
        updatedAt: posts.updatedAt,
        tags: posts.tags,
        imageUrl: posts.imageUrl,
        userId: users.id,
        userName: users.name,
      })
      .from(posts)
      .innerJoin(users, eq(posts.userId, users.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(posts.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count for pagination
    const countResult = await db
      .select({ value: count() })
      .from(posts)
      .where(conditions.length > 0 ? and(...conditions) : undefined);
    
    const total = countResult[0].value;

    return {
      posts: postsResult,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async getPostById(id: number) {
    const result = await db.query.posts.findFirst({
      where: eq(posts.id, id),
      with: {
        user: true,
        comments: {
          with: {
            user: true,
          },
          orderBy: desc(posts.createdAt),
        },
      },
    });

    return result;
  }

  static async createPost(data: PostCreateData) {
    const result = await db.insert(posts)
      .values({
        title: data.title,
        content: data.content,
        userId: data.userId,
        tags: data.tags || [],
        imageUrl: data.imageUrl || null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return result[0];
  }

  static async updatePost(id: number, data: PostUpdateData) {
    const result = await db
      .update(posts)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(posts.id, id))
      .returning();

    return result[0];
  }

  static async deletePost(id: number) {
    const result = await db
      .delete(posts)
      .where(eq(posts.id, id))
      .returning();

    return result[0];
  }

  static async getPostsByUserId(userId: number) {
    return await db.query.posts.findMany({
      where: eq(posts.userId, userId),
      with: {
        user: true,
      },
      orderBy: desc(posts.createdAt),
    });
  }
}