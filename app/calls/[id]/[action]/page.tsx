import { CallService } from "@/services/CallService";
import { redirect, notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function CallActionPage({
  params,
}: {
  params: { id: string; action: string }
}) {
  const { id, action } = await params
  const callId = Number.parseInt(id)

  if (isNaN(callId) || (action !== "confirmed" && action !== "declined")) {
    notFound()
  }

  CallService.updateCallRequestStatus(callId, action)

  redirect(`/calls`)

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-lg">Processing your request...</p>
    </div>
  )

}
