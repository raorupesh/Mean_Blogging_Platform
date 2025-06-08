import Link from "next/link"
import { PostCard } from "@/components/posts/post-card"
import { Search } from "@/components/ui/search"
import { ClearSearchButton } from "@/components/clear-search-button"
import { PostService } from "@/services/PostService"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"
export const dynamic = "force-dynamic"

interface HomeProps {
  searchParams: {
    search?: string;
    page?: string;
    tag?: string;
  }
}

export default async function Home({ searchParams }: HomeProps) {
  const { search, page, tag } = await searchParams;
  const pageNumber = Number.parseInt(page || "1")
  const limit = 9

  // Get posts with filtering and pagination
  const result = await PostService.getAllPosts(
    { search, tag },
    { page: pageNumber, limit }
  )

  const { posts, pagination } = result
  const { total, totalPages } = pagination

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-bold">Welcome to Mean Inc</h1>
        <p className="text-xl text-muted-foreground">A place to share your knowledge and connect with others</p>
      </div>

      <div className="flex justify-center my-8">
        <Search />
      </div>      {search && (
        <div className="text-center">
          <p className="text-muted-foreground">
            {total} results found for "{search}"
            {tag && <span> in tag "{tag}"</span>}
            {' '}
            <ClearSearchButton />
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.length > 0 ? (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={{
                id: post.id,
                title: post.title,
                content: post.content,
                created_at: post.createdAt || new Date(),
                tags: post.tags || [],
                user_id: post.userId,
                user_name: post.userName || "Unknown",
                imageUrl: post.imageUrl ?? undefined
              }}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <h2 className="text-2xl font-semibold mb-4">No posts found</h2>
            <p className="text-muted-foreground mb-6">
              {search ? 
                `No posts matched your search for "${search}". Try a different search term.` : 
                'Be the first to share your thoughts!'}
            </p>
            {!search && (
              <Link href="/posts/new">
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md">Create a Post</button>
              </Link>
            )}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <Pagination className="my-8">
          <PaginationContent>
            {pageNumber > 1 && (
              <PaginationItem>
                <PaginationPrevious href={`/?${new URLSearchParams({
                  ...(search ? { search } : {}),
                  ...(tag ? { tag } : {}),
                  page: (pageNumber - 1).toString()
                })}`} />
              </PaginationItem>
            )}
            
            {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
              const pageNumber = i + 1;
              // For pages > 5, show different numbers based on current page
              let displayPage = pageNumber;
              if (totalPages > 5 && pageNumber > 3) {
                // Show pages around the current page
                displayPage = pageNumber - 3 + i;
                if (displayPage > totalPages) {
                  displayPage = totalPages - (4 - i);
                }
              }
              
              return displayPage > 0 && displayPage <= totalPages ? (
                <PaginationItem key={displayPage}>
                  <PaginationLink 
                    href={`/?${new URLSearchParams({
                      ...(search ? { search } : {}),
                      ...(tag ? { tag } : {}),
                      page: displayPage.toString()
                    })}`} 
                    isActive={pageNumber === displayPage}
                  >
                    {displayPage}
                  </PaginationLink>
                </PaginationItem>
              ) : null;
            })}
            
            {pageNumber < totalPages && (
              <PaginationItem>
                <PaginationNext href={`/?${new URLSearchParams({
                  ...(search ? { search } : {}),
                  ...(tag ? { tag } : {}),
                  page: (pageNumber + 1).toString()
                })}`} />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}