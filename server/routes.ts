import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Set up authentication
  setupAuth(app);

  // --- Tasks API ---

  // List tasks
  app.get(api.tasks.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const tasks = await storage.getTasks(req.user!.id);
    res.json(tasks);
  });

  // Create task
  app.post(api.tasks.create.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    try {
      const input = api.tasks.create.input.parse(req.body);
      const task = await storage.createTask({
        ...input,
        userId: req.user!.id,
      });
      res.status(201).json(task);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Get task
  app.get(api.tasks.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    const id = parseInt(req.params.id);
    const task = await storage.getTask(id);
    
    if (!task) return res.sendStatus(404);
    if (task.userId !== req.user!.id) return res.sendStatus(403);
    
    res.json(task);
  });

  // Update task
  app.patch(api.tasks.update.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    const id = parseInt(req.params.id);
    const task = await storage.getTask(id);
    
    if (!task) return res.sendStatus(404);
    if (task.userId !== req.user!.id) return res.sendStatus(403);

    try {
      const input = api.tasks.update.input.parse(req.body);
      const updatedTask = await storage.updateTask(id, input);
      res.json(updatedTask);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Delete task
  app.delete(api.tasks.delete.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    const id = parseInt(req.params.id);
    const task = await storage.getTask(id);
    
    if (!task) return res.sendStatus(404);
    if (task.userId !== req.user!.id) return res.sendStatus(403);

    await storage.deleteTask(id);
    res.sendStatus(204);
  });

  return httpServer;
}
