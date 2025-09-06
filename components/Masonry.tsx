import type { ContentItem } from '@/db/schema';
import { Card } from './Card';
import { EmptyState } from './EmptyState';

interface MasonryProps {
  items: ContentItem[];
}

export function Masonry({ items }: MasonryProps) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="masonry columns-1 sm:columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4">
      {items.map((item) => (
        <div key={item.id} className="masonry-item">
          <Card item={item} />
        </div>
      ))}
    </div>
  );
}
