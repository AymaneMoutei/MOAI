import { eq } from 'drizzle-orm';
import { db } from './db';
import { 
  users, 
  registrations, 
  news, 
  partners,
  type User, 
  type InsertUser, 
  type Registration, 
  type InsertRegistration,
  type News,
  type InsertNews,
  type Partner,
  type InsertPartner
} from '@shared/schema';
import type { IStorage } from './storage';

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    if (!db) throw new Error('Database not configured');
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    if (!db) throw new Error('Database not configured');
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(user: InsertUser): Promise<User> {
    if (!db) throw new Error('Database not configured');
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }

  async createRegistration(registration: InsertRegistration): Promise<Registration> {
    if (!db) throw new Error('Database not configured');
    const result = await db.insert(registrations).values(registration).returning();
    return result[0];
  }

  async getRegistrations(): Promise<Registration[]> {
    if (!db) throw new Error('Database not configured');
    return await db.select().from(registrations);
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    if (!db) throw new Error('Database not configured');
    const result = await db.select().from(registrations).where(eq(registrations.id, id));
    return result[0];
  }

  async getNews(): Promise<News[]> {
    if (!db) throw new Error('Database not configured');
    const result = await db.select()
      .from(news)
      .where(eq(news.published, 1))
      .orderBy(news.createdAt);
    return result;
  }

  async getNewsItem(id: string): Promise<News | undefined> {
    if (!db) throw new Error('Database not configured');
    const result = await db.select().from(news).where(eq(news.id, id));
    return result[0];
  }

  async createNews(newsItem: InsertNews): Promise<News> {
    if (!db) throw new Error('Database not configured');
    const result = await db.insert(news).values(newsItem).returning();
    return result[0];
  }

  async getPartners(): Promise<Partner[]> {
    if (!db) throw new Error('Database not configured');
    return await db.select().from(partners);
  }

  async getFeaturedPartners(): Promise<Partner[]> {
    if (!db) throw new Error('Database not configured');
    return await db.select()
      .from(partners)
      .where(eq(partners.featured, 1));
  }

  async createPartner(partner: InsertPartner): Promise<Partner> {
    if (!db) throw new Error('Database not configured');
    const result = await db.insert(partners).values(partner).returning();
    return result[0];
  }
}