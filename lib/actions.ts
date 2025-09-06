'use server';

import { db } from '@/db';
import { items, NewContentItem } from '@/db/schema';
import { and, desc, eq, ilike, not, sql } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { Category, ContentItem } from './store';

export async function getItemsByCategory(
  category: Category
): Promise<ContentItem[]> {
  const data = await db.query.items.findMany({
    where: eq(items.category, category),
    orderBy: [desc(items.createdAt)],
  });
  return data;
}

export async function getItemById(
  id: string
): Promise<ContentItem | undefined> {
  const item = await db.query.items.findFirst({
    where: eq(items.id, id),
  });
  return item;
}

export async function searchItems(term: string): Promise<ContentItem[]> {
  if (!term.trim()) return [];
  const data = await db.query.items.findMany({
    where: ilike(items.text, `%${term}%`),
    orderBy: [desc(items.createdAt)],
    limit: 50,
  });
  return data;
}

export async function getRandomItems(
  n: number,
  opts?: { excludeId?: string; preferCategory?: Category }
): Promise<ContentItem[]> {
  let query = db.select().from(items);

  if (opts?.excludeId || opts?.preferCategory) {
    const conditions = [];
    if (opts.excludeId) {
      conditions.push(not(eq(items.id, opts.excludeId)));
    }
    if (opts.preferCategory) {
      conditions.push(eq(items.category, opts.preferCategory));
    }
    query.where(and(...conditions));
  }

  const data = await query.orderBy(sql`RANDOM()`).limit(n);
  return data;
}

export async function addItem(text: string, category: Category) {
  if (!text.trim()) {
    return { error: 'Content cannot be empty.' };
  }
  try {
    const newItem: NewContentItem = {
      id: crypto.randomUUID(),
      text: text.trim(),
      category,
    };
    await db.insert(items).values(newItem);
    revalidatePath('/');
    revalidatePath(`/item/${newItem.id}`);
    return { success: true, item: newItem };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to add item.' };
  }
}

export async function deleteItem(id: string) {
  try {
    await db.delete(items).where(eq(items.id, id));
    revalidatePath('/');
    revalidatePath(`/item/${id}`);
    return { success: true };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to delete item.' };
  }
}
