import Link from "next/link"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { clearAuthCookie, getCurrentUser } from "@/lib/auth"

interface User {
  id: number
  name: string
  email: string
}

export async function Header() {
  const user = await getCurrentUser()

  const handleLogout = async () => {
    "use server"
    await clearAuthCookie()
    redirect("/")
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur-xs shadow-xs">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">        <Link href="/" className="text-2xl font-bold">
        Mean
      </Link>

        <nav className="flex items-center gap-6">
          <div className="h-8 flex items-center">
            {user ? (
              <>
                <Link href="/posts/new" className="hover:text-gray-600">
                  Write
                </Link>
                <Link href="/calls" className="hover:text-gray-600 ml-6">
                  Calls
                </Link>
                <Link href="/bookmarks" className="hover:text-gray-600 ml-6">
                  Bookmarks
                </Link>
                <div className="flex items-center gap-4 ml-6">
                  <Link href={`/users/${user.id}`} className="hover:text-gray-600">
                    Profile
                  </Link>
                  <Button variant="neutral" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/auth">
                <Button>Sign In</Button>
              </Link>
            )}

          </div>
        </nav>
      </div>
    </header>
  )
}
