import { Header } from "@/components/Header"
import { CategoryTabs } from "@/components/CategoryTabs"
import { Masonry } from "@/components/Masonry"
import { Suspense } from "react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <CategoryTabs />
          <div className="mt-8">
            <Masonry />
          </div>
        </Suspense>
      </main>
    </div>
  )
}
