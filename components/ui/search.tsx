"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Search as SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Search() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [searchTerm, setSearchTerm] = React.useState(
    searchParams.get("search") || ""
  )

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Create a new URLSearchParams object with the current search params
    const params = new URLSearchParams(searchParams.toString())
    
    // Update or remove the search parameter based on the search term
    if (searchTerm.trim()) {
      params.set("search", searchTerm.trim())
    } else {
      params.delete("search")
    }
    
    // Reset to page 1 when searching
    params.set("page", "1")
    
    // Navigate to the search results page
    router.push(`/?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSearch} className="flex gap-2 w-full max-w-md">
      <div className="relative flex-grow">
        <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search posts..."
          className="pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <Button type="submit">Search</Button>
    </form>
  )
}
