import { DetailView } from '@/components/DetailView';
import { getItemById, getRandomItems } from '@/lib/actions';
import { notFound } from 'next/navigation';

type PageProps = {
  params: { id?: string };
};

export default async function ItemPage({ params }: PageProps) {
  const { id } = params;
  if (!id) {
    notFound();
  }

  const item = await getItemById(id);

  if (!item) {
    notFound();
  }

  const recommendations = await getRandomItems(6, {
    excludeId: item.id,
    preferCategory: item.category,
  });

  return <DetailView item={item} recommendations={recommendations} />;
}
