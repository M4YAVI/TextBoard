'use client';

import type { ContentItem } from '@/db/schema';
import { useToast } from '@/hooks/use-toast';
import { deleteItem } from '@/lib/actions';
import { formatDistanceToNow } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import type React from 'react';
import { useState, useTransition } from 'react';

interface CardProps {
  item: ContentItem;
}

export function Card({ item }: CardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const isSelected = pathname === `/item/${item.id}`;

  const handleClick = () => {
    router.push(`/item/${item.id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    startTransition(async () => {
      const result = await deleteItem(item.id);
      if (result?.error) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div
      className={`relative group bg-black cursor-pointer transition-all duration-200 terminal-grid ${
        isSelected
          ? 'border-2 border-green-400 shadow-lg shadow-green-500/30'
          : 'border border-green-500/30 hover:border-green-400/60 hover:shadow-lg hover:shadow-green-500/20'
      } ${isPending ? 'opacity-50' : ''}`}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`absolute inset-0 terminal-grid-pattern ${
          isSelected ? 'opacity-40' : 'opacity-20'
        }`}
      />

      <div className="relative z-10 p-6">
        <div
          className={`leading-relaxed font-mono max-h-48 overflow-hidden ${
            isSelected ? 'text-green-300' : 'text-green-400'
          }`}
        >
          <p className="text-sm tracking-wide whitespace-pre-wrap break-words line-clamp-8">
            {item.text}
          </p>
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </div>

        <div className="mt-4 pt-3 border-t border-green-500/20">
          <span
            className={`text-xs font-mono tracking-wider ${
              isSelected ? 'text-green-400' : 'text-green-500/60'
            }`}
          >
            {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
          </span>
        </div>
      </div>

      {isHovered && (
        <button
          onClick={handleDelete}
          disabled={isPending}
          className="absolute top-3 right-3 p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-all duration-200 opacity-0 group-hover:opacity-100 border border-red-500/30 hover:border-red-500/50"
        >
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
}
