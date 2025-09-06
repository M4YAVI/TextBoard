"use client"

import { useStore } from "@/lib/store"
import { notFound, useRouter } from "next/navigation"
import { formatDistanceToNow } from "date-fns"
import { ArrowLeft, Copy } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

interface DetailViewProps {
  itemId: string
}

export function DetailView({ itemId }: DetailViewProps) {
  const router = useRouter()
  const { toast } = useToast()
  const getById = useStore((state) => state.getById)
  const random = useStore((state) => state.random)

  const [currentItem, setCurrentItem] = useState(() => getById(itemId))
  const [recommendations, setRecommendations] = useState(() =>
    random(6, { excludeId: itemId, preferCategory: currentItem?.category }),
  )

  useEffect(() => {
    const item = getById(itemId)
    if (!item) {
      notFound()
    }
    setCurrentItem(item)
    setRecommendations(random(6, { excludeId: itemId, preferCategory: item.category }))
  }, [itemId, getById, random])

  if (!currentItem) {
    notFound()
  }

  const handleRecommendationClick = (id: string) => {
    router.push(`/item/${id}`)
  }

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(currentItem.text)
      toast({
        title: "copied to clipboard",
        description: "text has been copied successfully",
      })
    } catch (err) {
      toast({
        title: "failed to copy",
        description: "could not copy text to clipboard",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-green-400 hover:text-green-300 mb-8 focus-ring rounded-lg p-2 -ml-2 font-mono text-sm"
        >
          <ArrowLeft size={16} />
          back to feed
        </button>

        <div className="grid lg:grid-cols-2 gap-8 h-[calc(100vh-12rem)]">
          {/* Left side - Selected content with independent scroll */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between mb-4 flex-shrink-0">
              <span className="text-green-400 font-mono text-sm">{currentItem.category}</span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-green-600 font-mono">
                  {formatDistanceToNow(currentItem.createdAt, { addSuffix: true })}
                </span>
                <button
                  onClick={handleCopyText}
                  className="flex items-center gap-2 px-3 py-1 bg-black hover:bg-gray-900 rounded border border-green-500/30 text-sm text-green-400 hover:text-green-300 transition-colors focus-ring font-mono"
                >
                  <Copy size={14} />
                  copy
                </button>
              </div>
            </div>

            <div className="terminal-grid bg-black border border-green-500/30 rounded flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto p-6 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-green-500/30 hover:scrollbar-thumb-green-500/50">
                <p className="text-green-400 leading-relaxed whitespace-pre-wrap font-mono text-sm">
                  {currentItem.text}
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Recommendations with independent scroll */}
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-green-400 font-mono mb-6 flex-shrink-0">recommendations</h2>

            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-green-500/30 hover:scrollbar-thumb-green-500/50 pr-2">
                <div className="grid gap-4">
                  {recommendations.map((item) => (
                    <div
                      key={item.id}
                      className="terminal-grid bg-black p-4 cursor-pointer transition-all duration-200 hover:bg-gray-900/20 border border-green-500/30 hover:border-green-500/50 rounded"
                      onClick={() => handleRecommendationClick(item.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-400 font-mono text-xs">{item.category}</span>
                        <span className="text-xs text-green-600 font-mono">
                          {formatDistanceToNow(item.createdAt, { addSuffix: true })}
                        </span>
                      </div>
                      <p className="text-green-400 text-sm line-clamp-3 font-mono leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
