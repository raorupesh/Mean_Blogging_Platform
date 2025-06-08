import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { CallList, CallListSkeleton } from "@/components/calls/call-list"
import { Suspense } from "react"

export const dynamic = "force-dynamic"

export default async function CallsPage() {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect("/auth")
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your Call Requests</h1>
      <Suspense fallback={<CallListSkeleton />}>
        <CallList currentUserId={currentUser.id} />
      </Suspense>
    </div>
  )
}
