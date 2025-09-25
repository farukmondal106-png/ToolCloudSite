import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      const user = await storage.createUser(userData);
      const session = await storage.createSession(user.id);
      
      res.cookie('session', session.sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.json({ user, sessionToken: session.sessionToken });
    } catch (error) {
      res.status(400).json({ message: "Invalid request data" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, firebaseUid } = req.body;
      
      let user = await storage.getUserByEmail(email);
      
      // If user doesn't exist and we have firebaseUid, create them
      if (!user && firebaseUid) {
        user = await storage.createUser({
          email,
          name: email.split('@')[0],
          firebaseUid
        });
      } else if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      const session = await storage.createSession(user.id);
      
      res.cookie('session', session.sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.json({ user, sessionToken: session.sessionToken });
    } catch (error) {
      res.status(400).json({ message: "Login failed" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    try {
      const sessionToken = req.cookies.session || req.headers.authorization?.replace('Bearer ', '');
      
      if (sessionToken) {
        await storage.deleteSession(sessionToken);
      }
      
      res.clearCookie('session');
      res.json({ message: "Logged out successfully" });
    } catch (error) {
      res.status(400).json({ message: "Logout failed" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const sessionToken = req.cookies.session || req.headers.authorization?.replace('Bearer ', '');
      
      if (!sessionToken) {
        return res.status(401).json({ message: "Not authenticated" });
      }

      const session = await storage.getSession(sessionToken);
      if (!session) {
        return res.status(401).json({ message: "Invalid session" });
      }

      const user = await storage.getUser(session.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      res.json({ user });
    } catch (error) {
      res.status(401).json({ message: "Authentication failed" });
    }
  });

  // Tools routes
  app.get("/api/tools", async (req, res) => {
    try {
      const { category, search, limit = "100" } = req.query;
      
      let tools = await storage.getAllTools();
      
      // Filter by category
      if (category && typeof category === 'string') {
        tools = await storage.getToolsByCategory(category);
      }
      
      // Search filter
      if (search && typeof search === 'string') {
        tools = await storage.searchTools(search);
      }
      
      // Apply limit
      const limitNum = parseInt(limit as string);
      if (limitNum > 0) {
        tools = tools.slice(0, limitNum);
      }
      
      res.json({ tools });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tools" });
    }
  });

  app.get("/api/tools/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const tool = await storage.getToolById(id);
      
      if (!tool) {
        return res.status(404).json({ message: "Tool not found" });
      }
      
      res.json({ tool });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tool" });
    }
  });

  app.get("/api/tools/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const tools = await storage.getToolsByCategory(category);
      
      res.json({ tools });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tools by category" });
    }
  });

  // Stats routes
  app.get("/api/stats", async (req, res) => {
    try {
      const allTools = await storage.getAllTools();
      const categories = new Set(allTools.map(tool => tool.category));
      
      const stats = {
        totalTools: allTools.length,
        totalCategories: categories.size,
        freeAccess: "100%",
        availability: "24/7"
      };
      
      res.json({ stats });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.get("/api/categories", async (req, res) => {
    try {
      const allTools = await storage.getAllTools();
      const categoryCount = new Map<string, number>();
      
      allTools.forEach(tool => {
        const count = categoryCount.get(tool.category) || 0;
        categoryCount.set(tool.category, count + 1);
      });
      
      const categories = Array.from(categoryCount.entries()).map(([name, count]) => ({
        name,
        count,
        displayName: name.charAt(0).toUpperCase() + name.slice(1)
      }));
      
      res.json({ categories });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
