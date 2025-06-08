import { redirect, notFound } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { CallRequestForm } from "@/components/calls/call-request-form"
import { AuthService } from "@/services/AuthService"

export const dynamic = "force-dynamic"

export default async function ScheduleCallPage({ params }: { params: { id: string } }) {
  const { id } = await params
  const authorId = Number.parseInt(id)

  if (isNaN(authorId)) {
    notFound()
  }

  const currentUser = await getCurrentUser()

  if (!currentUser) {
    redirect("/auth")
  }

  // Don't allow scheduling calls with yourself
  if (currentUser.id === authorId) {
    redirect(`/users/${authorId}`)
  }

  const authors = await AuthService.getUserById(authorId)

  if (!authors) {
    notFound()
  }

  return (
    <div className="max-w-md mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Schedule a Call</h1>
      <CallRequestForm authorId={authors.id} authorName={authors.name} />
    </div>
  )
}
