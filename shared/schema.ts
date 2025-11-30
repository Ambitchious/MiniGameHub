import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const scores = pgTable("scores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  gameId: text("game_id").notNull(),
  playerName: text("player_name").notNull(),
  score: integer("score").notNull(),
  level: integer("level").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertScoreSchema = createInsertSchema(scores).omit({
  id: true,
  timestamp: true,
});

export type InsertScore = z.infer<typeof insertScoreSchema>;
export type Score = typeof scores.$inferSelect;

export const games = [
  {
    id: "simon",
    name: "Simon Says",
    description: "Test your memory by repeating increasingly longer sequences of colors and sounds.",
    difficulty: "Medium",
    available: true,
  },
  {
    id: "memory",
    name: "Memory Match",
    description: "Find matching pairs of cards in this classic memory game.",
    difficulty: "Easy",
    available: false,
  },
  {
    id: "reaction",
    name: "Reaction Timer",
    description: "Test your reflexes! Click as fast as you can when the color changes.",
    difficulty: "Hard",
    available: false,
  },
] as const;

export type Game = typeof games[number];
