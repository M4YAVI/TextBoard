import { CategoryTabs } from '@/components/CategoryTabs';
import { Header } from '@/components/Header';
import { Masonry } from '@/components/Masonry';
import { Category } from '@/db/schema';
import { getItemsByCategory } from '@/lib/actions';
import { Suspense } from 'react';

export default async function HomePage({
  // In Next.js 15, searchParams is async; annotate as a Promise to avoid sync access.
  searchParams,
}: {
  searchParams: Promise<{ category?: Category }>;
}) {
  const { category } = await searchParams;
  const activeCategory: Category | 'phrase' = category ?? 'phrase';

  const items = await getItemsByCategory(activeCategory);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Suspense fallback={<div>Loading...</div>}>
          <CategoryTabs />
          <div className="mt-8">
            <Masonry items={items} />
          </div>
        </Suspense>
      </main>
    </div>
  );
}
