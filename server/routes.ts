import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateTradingResponse } from "./services/gemini";
import { chatRequestSchema } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Chat endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, sessionId } = chatRequestSchema.parse(req.body);
      
      const currentSessionId = sessionId || randomUUID();
      
      // Store user message
      await storage.addChatMessage({
        sessionId: currentSessionId,
        message,
        isUser: true,
      });

      // Generate AI response using Gemini
      const aiResponse = await generateTradingResponse(message);

      // Store AI response
      await storage.addChatMessage({
        sessionId: currentSessionId,
        message: aiResponse,
        isUser: false,
      });

      res.json({
        response: aiResponse,
        sessionId: currentSessionId,
      });
    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ 
        error: "Failed to process chat message",
        response: "I'm experiencing some technical difficulties. Please try again later."
      });
    }
  });

  // Get chat history
  app.get("/api/chat/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const messages = await storage.getChatHistory(sessionId);
      res.json({ messages });
    } catch (error) {
      console.error("Chat history error:", error);
      res.status(500).json({ error: "Failed to fetch chat history" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
