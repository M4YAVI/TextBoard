'use client';

import { type Category } from '@/db/schema';
import { useToast } from '@/hooks/use-toast';
import { addItem } from '@/lib/actions';
import type React from 'react';
import { useEffect, useRef, useState, useTransition } from 'react';

interface CommandAddProps {
  onClose: () => void;
}

const categories: { key: Category; label: string }[] = [
  { key: 'phrase', label: 'Phrase' },
  { key: 'quote', label: 'Quote' },
  { key: 'tweet', label: 'Tweet' },
  { key: 'paragraph', label: 'Paragraph' },
  { key: 'monologue', label: 'Monologue' },
  { key: 'speech', label: 'Speech' },
];

export function CommandAdd({ onClose }: CommandAddProps) {
  const [text, setText] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % categories.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + categories.length) % categories.length
      );
    } else if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  const handleSave = () => {
    const trimmedText = text.trim();
    if (!trimmedText || isPending) return;

    startTransition(async () => {
      const result = await addItem(trimmedText, categories[selectedIndex].key);
      if (result.success) {
        toast({
          title: 'Saved',
          description: 'Your content has been added to TextBoard',
        });
        onClose();
      } else {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-lg shadow-2xl w-full max-w-2xl command-enter border border-gray-700">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-green-400 mb-4 font-mono">
            command k
          </h2>

          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add Content"
            className="w-full h-32 bg-black border border-green-500/30 rounded-none p-4 text-green-400 placeholder-green-500/50 resize-none focus:outline-none focus:ring-1 focus:ring-green-400 focus:border-green-400 font-mono text-sm"
          />

          <div className="mt-4">
            <h3 className="text-sm font-medium text-green-500 mb-2 font-mono">
              category
            </h3>
            <div className="space-y-1">
              {categories.map((category, index) => (
                <button
                  key={category.key}
                  onClick={() => setSelectedIndex(index)}
                  className={`w-full text-left px-3 py-2 rounded-none text-sm transition-colors font-mono ${
                    selectedIndex === index
                      ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                      : 'text-green-500/70 hover:bg-green-500/10 border border-green-500/20 hover:border-green-500/40'
                  }`}
                >
                  {category.label.toLowerCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-xs text-green-500/60 font-mono">
              ctrl+enter → save • esc → close
            </div>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 text-green-500/70 hover:text-green-400 transition-colors focus-ring rounded-none font-mono text-sm border border-green-500/30 hover:border-green-500/50"
              >
                cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!text.trim() || isPending}
                className="px-4 py-2 bg-green-600/20 hover:bg-green-600/30 disabled:bg-gray-700/50 disabled:text-gray-500 text-green-400 rounded-none transition-colors focus-ring font-mono text-sm border border-green-500/50 hover:border-green-400"
              >
                {isPending ? 'saving...' : 'save'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
