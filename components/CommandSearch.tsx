'use client';

import { ContentItem } from '@/db/schema';
import { useDebounce } from '@/hooks/use-debounce';
import { searchItems } from '@/lib/actions';
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';

interface CommandSearchProps {
  onClose: () => void;
}

export function CommandSearch({ onClose }: CommandSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ContentItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      searchItems(debouncedQuery).then(setResults);
    } else {
      setResults([]);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      router.push(`/item/${results[selectedIndex].id}`);
      onClose();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      phrase: 'bg-green-500/20 text-green-400',
      quote: 'bg-blue-500/20 text-blue-400',
      tweet: 'bg-purple-500/20 text-purple-400',
      paragraph: 'bg-orange-500/20 text-orange-400',
      monologue: 'bg-red-500/20 text-red-400',
      speech: 'bg-yellow-500/20 text-yellow-400',
    };
    return (
      colors[category as keyof typeof colors] || 'bg-gray-500/20 text-gray-400'
    );
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;

    const regex = new RegExp(
      `(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
      'gi'
    );
    const parts = text.split(regex);

    return parts.map((part, index) =>
      regex.test(part) ? (
        <mark key={index} className="bg-green-500/30 text-green-300">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-2xl command-enter border border-gray-700">
        <div className="p-6">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="search saved content..."
            className="w-full bg-black border border-green-500/30 rounded-none p-4 text-green-400 placeholder-green-500/50 focus:outline-none focus:ring-1 focus:ring-green-400 focus:border-green-400 font-mono text-sm"
          />

          <div className="mt-4 max-h-96 overflow-y-auto">
            {results.length > 0 ? (
              <div className="space-y-2">
                {results.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      router.push(`/item/${item.id}`);
                      onClose();
                    }}
                    className={`w-full text-left p-3 rounded-none transition-colors font-mono ${
                      selectedIndex === index
                        ? 'bg-green-500/20 border border-green-500/50'
                        : 'hover:bg-green-500/10 border border-green-500/20 hover:border-green-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`px-2 py-1 rounded-none text-xs font-mono ${getCategoryColor(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                      <span className="text-xs text-green-500/60 font-mono">
                        {formatDistanceToNow(new Date(item.createdAt), {
                          addSuffix: true,
                        })}
                      </span>
                    </div>
                    <p className="text-green-400 text-sm line-clamp-2 font-mono">
                      {highlightMatch(item.text, query)}
                    </p>
                  </button>
                ))}
              </div>
            ) : query.trim() ? (
              <div className="text-center py-8">
                <p className="text-green-500/60 mb-2 font-mono">
                  no matches — try another term
                </p>
                <p className="text-sm text-green-500/40 font-mono">
                  or press ctrl+k to add it.
                </p>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-green-500/60 font-mono">
                  start typing to search your content
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 text-xs text-green-500/60 font-mono">
            {results.length > 0
              ? '↑↓ navigate • enter → open • esc → close'
              : 'esc → close'}
          </div>
        </div>
      </div>
    </div>
  );
}
