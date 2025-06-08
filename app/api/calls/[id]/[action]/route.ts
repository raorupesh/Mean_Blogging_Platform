import { type NextRequest, NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth"
import { CallService } from "@/services/CallService"
import { EmailService } from "@/services/EmailService"

/**
 * @swagger
 * /api/calls/{id}/{action}:
 *   post:
 *     summary: Confirm or decline a call request
 *     tags: [Calls]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *       - in: path
 *         name: action
 *         required: true
 *         schema:
 *           type: string
 *           enum: [confirmed, declined]
 *     responses:
 *       200:
 *         description: Call request updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid call request ID or action
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Call request not found
 *       500:
 *         description: Server error
 */
export async function POST(request: NextRequest, { params }: { params: { id: string; action: string } }) {
  try {
    const { id, action } = await params
    const callId = Number.parseInt(id)

    if (isNaN(callId)) {
      return NextResponse.json({ error: "Invalid call request ID" }, { status: 400 })
    }

    if (action !== "confirmed" && action !== "declined") {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 })
    }

    // Check authentication
    const currentUser = await getCurrentUser()

    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if call request exists and belongs to user
    const callRequest = await CallService.getCallRequestById(callId)

    if (!callRequest) {
      return NextResponse.json({ error: "Call request not found" }, { status: 404 })
    }

    if (callRequest.authorId !== currentUser.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Update call request status
    const status = action === "confirmed" ? "confirmed" : "declined"

    const updatedCallRequest = await CallService.updateCallRequest(callId, {
      status,
    })

    if (!updatedCallRequest) {
      return NextResponse.json({ error: "Failed to update call request" }, { status: 500 })
    }

    // Send email notification
    await EmailService.sendCallStatusUpdateEmail(
      callRequest.requesterEmail,
      callRequest.requester?.name || "User",
      callRequest.author?.name || "Author",
      status as 'confirmed' | 'declined',
      callRequest.scheduledDate,
      callRequest.scheduledTime,
      callRequest.message || undefined
    )

    return NextResponse.json({
      message: `Call request ${status} successfully`,
    })
  } catch (error) {
    console.error("Error updating call request:", error)
    return NextResponse.json({ error: "Failed to update call request" }, { status: 500 })
  }
}
