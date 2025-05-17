"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface User {
  id: number
  name: string
  email: string
}

export function Header() {
  // const user = await getCurrentUser()
  const toast = useToast()

  // temp user
  const user: User = {
    id: 1,
    name: "nandan",
    email: "contact@nandan.fyi"
  }

  const handleLogout = () => {
    // logic to handle logout
    // e.g., clear session, redirect to login page, etc.
    toast.toast({
      title: "Logged out",
      description: "You have been logged out successfully."
  });
  }

  return (
    <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur-sm shadow-sm">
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
                  <Button variant="ghost" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              </>
            ) : (
              <Link href="/auth">
                <Button className="shadow-sm hover:shadow transition-shadow">Sign In</Button>
              </Link>
            )}

          </div>
        </nav>
      </div>
    </header>
  )
}
