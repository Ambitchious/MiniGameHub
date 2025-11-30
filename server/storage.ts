import { type User, type InsertUser, type Score, type InsertScore, games, type Game, scores, users } from "@shared/schema";
import { db } from "./db";
import { desc, eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getGames(): Promise<Game[]>;
  getGame(id: string): Promise<Game | undefined>;
  
  getScores(gameId: string, limit?: number): Promise<Score[]>;
  createScore(score: InsertScore): Promise<Score>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.query.users.findFirst({
      where: (users, { eq }) => eq(users.id, id),
    });
    return result;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.query.users.findFirst({
      where: (users, { eq }) => eq(users.username, username),
    });
    return result;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getGames(): Promise<Game[]> {
    return [...games];
  }

  async getGame(id: string): Promise<Game | undefined> {
    return games.find(game => game.id === id);
  }

  async getScores(gameId: string, limit: number = 10): Promise<Score[]> {
    const result = await db.query.scores.findMany({
      where: eq(scores.gameId, gameId),
      orderBy: [desc(scores.score)],
      limit: limit,
    });
    return result;
  }

  async createScore(insertScore: InsertScore): Promise<Score> {
    const result = await db.insert(scores).values(insertScore).returning();
    return result[0];
  }
}

export const storage = new DatabaseStorage();
