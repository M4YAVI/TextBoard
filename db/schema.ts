import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const categoryEnum = [
  'phrase',
  'quote',
  'tweet',
  'paragraph',
  'monologue',
  'speech',
] as const;

export const items = sqliteTable('items', {
  id: text('id').primaryKey(),
  text: text('text').notNull(),
  category: text('category', { enum: categoryEnum }).notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' })
    .notNull()
    .default(sql`(strftime('%s','now') * 1000)`),
});

export type ContentItem = typeof items.$inferSelect;
export type NewContentItem = typeof items.$inferInsert;
export type Category = (typeof items.category.enumValues)[number];
