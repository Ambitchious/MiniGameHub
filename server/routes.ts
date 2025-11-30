import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertScoreSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/games", async (_req, res) => {
    try {
      const games = await storage.getGames();
      res.json(games);
    } catch (error) {
      console.error("Error fetching games:", error);
      res.status(500).json({ error: "Failed to fetch games" });
    }
  });

  app.get("/api/games/:id", async (req, res) => {
    try {
      const game = await storage.getGame(req.params.id);
      if (!game) {
        return res.status(404).json({ error: "Game not found" });
      }
      res.json(game);
    } catch (error) {
      console.error("Error fetching game:", error);
      res.status(500).json({ error: "Failed to fetch game" });
    }
  });

  app.get("/api/scores", async (req, res) => {
    try {
      const gameId = req.query.gameId as string;
      const limit = parseInt(req.query.limit as string) || 10;
      
      if (!gameId) {
        return res.status(400).json({ error: "gameId is required" });
      }
      
      if (limit < 1 || limit > 100) {
        return res.status(400).json({ error: "limit must be between 1 and 100" });
      }
      
      const scores = await storage.getScores(gameId, limit);
      
      const rankedScores = scores.map((score, index) => ({
        ...score,
        rank: index + 1,
      }));
      
      res.json(rankedScores);
    } catch (error) {
      console.error("Error fetching scores:", error);
      res.status(500).json({ error: "Failed to fetch scores" });
    }
  });

  app.post("/api/scores", async (req, res) => {
    try {
      const validationResult = insertScoreSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid score data", 
          details: validationResult.error.errors 
        });
      }
      
      const { gameId, playerName, score, level } = validationResult.data;
      
      if (playerName.length < 1 || playerName.length > 20) {
        return res.status(400).json({ error: "Player name must be 1-20 characters" });
      }
      
      if (score < 0 || score > 1000000) {
        return res.status(400).json({ error: "Invalid score value" });
      }
      
      if (level < 1 || level > 100) {
        return res.status(400).json({ error: "Invalid level value" });
      }
      
      const game = await storage.getGame(gameId);
      if (!game) {
        return res.status(400).json({ error: "Invalid gameId" });
      }
      
      const newScore = await storage.createScore({
        gameId,
        playerName,
        score,
        level,
      });
      
      res.status(201).json(newScore);
    } catch (error) {
      console.error("Error creating score:", error);
      res.status(500).json({ error: "Failed to create score" });
    }
  });

  return httpServer;
}
