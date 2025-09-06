"use client"

import { useEffect, useState } from "react"
import { CommandAdd } from "./CommandAdd"
import { CommandSearch } from "./CommandSearch"

export function CommandPalettes() {
  const [showAdd, setShowAdd] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setShowAdd(true)
      }
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault()
        setShowSearch(true)
      }
      if (e.key === "Escape") {
        setShowAdd(false)
        setShowSearch(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      {showAdd && <CommandAdd onClose={() => setShowAdd(false)} />}
      {showSearch && <CommandSearch onClose={() => setShowSearch(false)} />}
    </>
  )
}
