import { db } from "@/lib/db";
import { callRequests } from "@/lib/schema";
import { eq, and, or } from "drizzle-orm";

export interface CallRequestCreateData {
  authorId: number;
  requesterId: number;
  requesterEmail: string;
  scheduledDate: string;
  scheduledTime: string;
  message?: string;
}

export interface CallRequestUpdateData {
  status?: string;
  message?: string;
}

export class CallService {
  static async getAllCallRequests() {
    return await db.query.callRequests.findMany({
      with: {
        author: true,
        requester: true,
      },
      orderBy: (callRequests, { desc }) => [desc(callRequests.createdAt)],
    });
  }

  static async getCallRequestById(id: number) {
    return await db.query.callRequests.findFirst({
      where: eq(callRequests.id, id),
      with: {
        author: true,
        requester: true,
      },
    });
  }

  static async getCallRequestsByAuthorId(authorId: number) {
    return await db.query.callRequests.findMany({
      where: eq(callRequests.authorId, authorId),
      with: {
        author: true,
        requester: true,
      },
      orderBy: (callRequests, { desc }) => [desc(callRequests.createdAt)],
    });
  }

  static async getCallRequestsByRequesterId(requesterId: number) {
    return await db.query.callRequests.findMany({
      where: eq(callRequests.requesterId, requesterId),
      with: {
        author: true,
        requester: true,
      },
      orderBy: (callRequests, { desc }) => [desc(callRequests.createdAt)],
    });
  }

  static async getAllCallRequestsForUser(userId: number) {
    return await db.query.callRequests.findMany({
      where: or(
        eq(callRequests.authorId, userId),
        eq(callRequests.requesterId, userId)
      ),
      with: {
        author: true,
        requester: true,
      },
      orderBy: (callRequests, { desc }) => [desc(callRequests.createdAt)],
    });
  }

  static async createCallRequest(data: CallRequestCreateData) {
    const result = await db.insert(callRequests)
      .values({
        authorId: data.authorId,
        requesterId: data.requesterId,
        requesterEmail: data.requesterEmail,
        scheduledDate: data.scheduledDate,
        scheduledTime: data.scheduledTime,
        message: data.message,
        status: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();

    return result[0];
  }

  static async updateCallRequest(id: number, data: CallRequestUpdateData) {
    const result = await db
      .update(callRequests)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(callRequests.id, id))
      .returning();

    return result[0];
  }

  static async deleteCallRequest(id: number) {
    const result = await db
      .delete(callRequests)
      .where(eq(callRequests.id, id))
      .returning();

    return result[0];
  }

  static async updateCallRequestStatus(id: number, status: string) {
    return await this.updateCallRequest(id, { status });
  }
}