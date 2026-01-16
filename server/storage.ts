import {
  users,
  demoRequests,
  pricingInquiries,
  type User,
  type InsertUser,
  type DemoRequest,
  type InsertDemoRequest,
  type PricingInquiry,
  type InsertPricingInquiry,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest>;
  getDemoRequests(): Promise<DemoRequest[]>;
  getDemoRequest(id: string): Promise<DemoRequest | undefined>;
  
  createPricingInquiry(inquiry: InsertPricingInquiry): Promise<PricingInquiry>;
  getPricingInquiries(): Promise<PricingInquiry[]>;
  getPricingInquiry(id: string): Promise<PricingInquiry | undefined>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest> {
    const [demoRequest] = await db.insert(demoRequests).values(request).returning();
    return demoRequest;
  }

  async getDemoRequests(): Promise<DemoRequest[]> {
    return db.select().from(demoRequests).orderBy(desc(demoRequests.createdAt));
  }

  async getDemoRequest(id: string): Promise<DemoRequest | undefined> {
    const [request] = await db.select().from(demoRequests).where(eq(demoRequests.id, id));
    return request || undefined;
  }

  async createPricingInquiry(inquiry: InsertPricingInquiry): Promise<PricingInquiry> {
    const [pricingInquiry] = await db.insert(pricingInquiries).values(inquiry).returning();
    return pricingInquiry;
  }

  async getPricingInquiries(): Promise<PricingInquiry[]> {
    return db.select().from(pricingInquiries).orderBy(desc(pricingInquiries.createdAt));
  }

  async getPricingInquiry(id: string): Promise<PricingInquiry | undefined> {
    const [inquiry] = await db.select().from(pricingInquiries).where(eq(pricingInquiries.id, id));
    return inquiry || undefined;
  }
}

export const storage = new DatabaseStorage();
