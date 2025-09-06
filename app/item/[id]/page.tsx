import { DetailView } from '@/components/DetailView';
import { notFound } from 'next/navigation';

type PageProps = {
  // In Next.js 15, params is async. Let Next infer types, or explicitly type it as a Promise.
  params: Promise<{ id?: string }>;
};

export default async function ItemPage({ params }: PageProps) {
  const { id } = await params;
  if (!id) {
    notFound();
  }
  return <DetailView itemId={id} />;
}
