import { getCurrentUser } from "@/lib/auth"
import { notFound, redirect } from "next/navigation"
import { PostService } from "@/services/PostService"

export const dynamic = "force-dynamic"

export default async function DeletePostPage({ params }: { params: { id: string } }) {
    const { id } = await params

    const postId = Number.parseInt(id)

    if (isNaN(postId)) {
        notFound()
    }

    const currentUser = await getCurrentUser()

    if (!currentUser) {
        redirect("/auth")
    }

    const post = await PostService.getPostById(postId)
    if (!post || post.userId !== currentUser.id) {
        notFound()
    }

    await PostService.deletePost(postId);
    redirect(`/users/${currentUser.id}`);    

    return (
        <div className="max-w-3xl mx-auto py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Deleting Post</h1>
            <p className="text-center">This shouldnt take long.</p>
        </div>
    )
}
