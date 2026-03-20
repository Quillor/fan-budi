import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { serveVideos } from "./videos";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  serveVideos(app);

  return httpServer;
}
