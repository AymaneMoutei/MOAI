import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '@shared/schema';

// For serverless environments, we use the Neon serverless driver
const getDatabaseUrl = () => {
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL not set, using in-memory storage');
    return null;
  }
  return process.env.DATABASE_URL;
};

const databaseUrl = getDatabaseUrl();

export const db = databaseUrl 
  ? drizzle(neon(databaseUrl), { schema })
  : null;

export const isUsingDatabase = !!databaseUrl;