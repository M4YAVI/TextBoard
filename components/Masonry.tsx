"use client"

import { useStore } from "@/lib/store"
import { useSearchParams } from "next/navigation"
import { Card } from "./Card"
import { EmptyState } from "./EmptyState"
import type { Category } from "@/lib/store"

export function Masonry() {
  const searchParams = useSearchParams()
  const activeCategory = (searchParams.get("category") as Category) || "phrase"
  const getByCategory = useStore((state) => state.getByCategory)

  const items = getByCategory(activeCategory)

  if (items.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="masonry columns-1 sm:columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
      {items.map((item) => (
        <div key={item.id} className="masonry-item">
          <Card item={item} />
        </div>
      ))}
    </div>
  )
}
