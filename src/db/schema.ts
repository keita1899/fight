import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const scenarios = sqliteTable('scenarios', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  type: text('type').notNull(),
  setting: text('setting').notNull(),
  relation: text('relation').notNull(),
  description: text('description').notNull(),
  systemPrompt: text('system_prompt').notNull(),
  openingLine: text('opening_line').notNull(),
  difficulty: integer('difficulty').notNull().default(1),
  createdAt: text('created_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
})

export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  scenarioId: integer('scenario_id')
    .notNull()
    .references(() => scenarios.id),
  messages: text('messages', { mode: 'json' }).notNull(),
  evaluation: text('evaluation'),
  score: integer('score'),
  createdAt: text('created_at')
    .notNull()
    .$defaultFn(() => new Date().toISOString()),
})
