import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { CallService } from "@/services/CallService"
import { AuthService } from "@/services/AuthService"
import { EmailService } from "@/services/EmailService"

/**
 * @swagger
 * /api/calls:
 *   post:
 *     summary: Create a new call request
 *     tags: [Calls]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - authorId
 *               - scheduledDate
 *               - scheduledTime
 *             properties:
 *               authorId:
 *                 type: integer
 *               scheduledDate:
 *                 type: string
 *                 format: date
 *               scheduledTime:
 *                 type: string
 *                 format: time
 *               message:
 *                 type: string
 *     responses:
 *       201:
 *         description: Call request created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                 callRequest:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     authorId:
 *                       type: integer
 *                     requesterId:
 *                       type: integer
 *                     requesterEmail:
 *                       type: string
 *                     scheduledDate:
 *                       type: string
 *                       format: date
 *                     scheduledTime:
 *                       type: string
 *                     message:
 *                       type: string
 *                     status:
 *                       type: string
 *                       enum: [pending, confirmed, declined]
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Author not found
 *       500:
 *         description: Server error
 */
export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { authorId, scheduledDate, scheduledTime, message } = await request.json()

    if (!authorId || !scheduledDate || !scheduledTime) {
      return NextResponse.json({ error: "Author ID, date, and time are required" }, { status: 400 })
    }

    // Check if author exists
    const author = await AuthService.getUserById(authorId);

    if (!author) {
      return NextResponse.json({ error: "Author not found" }, { status: 404 })
    }

    // Create call request
    const callRequest = await CallService.createCallRequest({
      authorId,
      requesterId: currentUser.id,
      requesterEmail: currentUser.email,
      scheduledDate: scheduledDate,
      scheduledTime,
      message: message || null,
    });

    // Send email notification to author using EmailService
    await EmailService.sendCallRequestEmail({
      requesterName: currentUser.name,
      requesterEmail: currentUser.email,
      authorName: author.name,
      authorEmail: author.email,
      scheduledDate,
      scheduledTime,
      message: message || "",
    });

    return NextResponse.json(
      {
        message: "Call request created successfully",
        callRequest,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error creating call request:", error)
    return NextResponse.json({ error: "Failed to create call request" }, { status: 500 })
  }
}

/**
 * @swagger
 * /api/calls:
 *   get:
 *     summary: Get all call requests for the current user
 *     tags: [Calls]
 *     responses:
 *       200:
 *         description: List of call requests
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 callRequests:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: integer
 *                       authorId:
 *                         type: integer
 *                       requesterId:
 *                         type: integer
 *                       requesterEmail:
 *                         type: string
 *                       scheduledDate:
 *                         type: string
 *                         format: date
 *                       scheduledTime:
 *                         type: string
 *                       message:
 *                         type: string
 *                       status:
 *                         type: string
 *                         enum: [pending, confirmed, declined]
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       author:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: integer
 *                           name:
 *                             type: string
 *                           email:
 *                             type: string
 *                       requester:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: integer
 *                           name:
 *                             type: string
 *                           email:
 *                             type: string
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get call requests where user is either author or requester
    const callRequests = await CallService.getAllCallRequestsForUser(currentUser.id);

    return NextResponse.json({ callRequests })
  } catch (error) {
    console.error("Error getting call requests:", error)
    return NextResponse.json({ error: "Failed to get call requests" }, { status: 500 })
  }
}
