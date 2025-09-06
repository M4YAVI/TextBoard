'use client';

import { ContentItem } from '@/db/schema';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';
import { ArrowLeft, Copy } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface DetailViewProps {
  item: ContentItem;
  recommendations: ContentItem[];
}

export function DetailView({ item, recommendations }: DetailViewProps) {
  const router = useRouter();
  const { toast } = useToast();

  const handleRecommendationClick = (id: string) => {
    router.push(`/item/${id}`);
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(item.text);
      toast({
        title: 'copied to clipboard',
        description: 'text has been copied successfully',
      });
    } catch (err) {
      toast({
        title: 'failed to copy',
        description: 'could not copy text to clipboard',
        variant: 'destructive',
      });
    }
  };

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
              <span className="text-green-400 font-mono text-sm">
                {item.category}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-sm text-green-600 font-mono">
                  {formatDistanceToNow(new Date(item.createdAt), {
                    addSuffix: true,
                  })}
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
                  {item.text}
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Recommendations with independent scroll */}
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-green-400 font-mono mb-6 flex-shrink-0">
              recommendations
            </h2>

            <div className="flex-1 overflow-hidden">
              <div className="h-full overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-green-500/30 hover:scrollbar-thumb-green-500/50 pr-2">
                <div className="grid gap-4">
                  {recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="terminal-grid bg-black p-4 cursor-pointer transition-all duration-200 hover:bg-gray-900/20 border border-green-500/30 hover:border-green-500/50 rounded"
                      onClick={() => handleRecommendationClick(rec.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-green-400 font-mono text-xs">
                          {rec.category}
                        </span>
                        <span className="text-xs text-green-600 font-mono">
                          {formatDistanceToNow(new Date(rec.createdAt), {
                            addSuffix: true,
                          })}
                        </span>
                      </div>
                      <p className="text-green-400 text-sm line-clamp-3 font-mono leading-relaxed">
                        {rec.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
