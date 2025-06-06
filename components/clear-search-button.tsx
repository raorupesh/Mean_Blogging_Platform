"use client"

import React from "react"
import { useRouter } from "next/navigation"

export function ClearSearchButton() {
  const router = useRouter()
  
  const handleClearSearch = () => {
    router.push('/')
  }
  
  return (
    <button 
      onClick={handleClearSearch}
      className="text-primary hover:underline"
    >
      Clear search
    </button>
  )
}
