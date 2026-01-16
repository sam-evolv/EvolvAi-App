import type { Express } from "express";
import { createServer, type Server } from "node:http";
import { storage } from "./storage";
import { insertDemoRequestSchema, insertPricingInquirySchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Demo Request endpoints
  app.post("/api/demo-requests", async (req, res) => {
    try {
      const validatedData = insertDemoRequestSchema.parse(req.body);
      const demoRequest = await storage.createDemoRequest(validatedData);
      res.status(201).json(demoRequest);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        console.error("Error creating demo request:", error);
        res.status(500).json({ error: "Failed to create demo request" });
      }
    }
  });

  app.get("/api/demo-requests", async (req, res) => {
    try {
      const requests = await storage.getDemoRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching demo requests:", error);
      res.status(500).json({ error: "Failed to fetch demo requests" });
    }
  });

  app.get("/api/demo-requests/:id", async (req, res) => {
    try {
      const request = await storage.getDemoRequest(req.params.id);
      if (!request) {
        res.status(404).json({ error: "Demo request not found" });
        return;
      }
      res.json(request);
    } catch (error) {
      console.error("Error fetching demo request:", error);
      res.status(500).json({ error: "Failed to fetch demo request" });
    }
  });

  // Pricing Inquiry endpoints
  app.post("/api/pricing-inquiries", async (req, res) => {
    try {
      const validatedData = insertPricingInquirySchema.parse(req.body);
      const inquiry = await storage.createPricingInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({ error: validationError.message });
      } else {
        console.error("Error creating pricing inquiry:", error);
        res.status(500).json({ error: "Failed to create pricing inquiry" });
      }
    }
  });

  app.get("/api/pricing-inquiries", async (req, res) => {
    try {
      const inquiries = await storage.getPricingInquiries();
      res.json(inquiries);
    } catch (error) {
      console.error("Error fetching pricing inquiries:", error);
      res.status(500).json({ error: "Failed to fetch pricing inquiries" });
    }
  });

  app.get("/api/pricing-inquiries/:id", async (req, res) => {
    try {
      const inquiry = await storage.getPricingInquiry(req.params.id);
      if (!inquiry) {
        res.status(404).json({ error: "Pricing inquiry not found" });
        return;
      }
      res.json(inquiry);
    } catch (error) {
      console.error("Error fetching pricing inquiry:", error);
      res.status(500).json({ error: "Failed to fetch pricing inquiry" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
