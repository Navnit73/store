import "server-only";
import { MongoClient, type Db } from "mongodb";

export type OrderStatus = "checkout_created" | "paid" | "failed" | "cancelled" | "fulfilled";

/** A purchase of one app, from the moment the buyer is sent to Dodo until their licence key is issued. */
export type Order = {
  checkoutSessionId: string;
  /** The app's slug, e.g. "mymacstorage". Null only for a payment whose product no app claims. */
  appSlug: string | null;
  productId: string;
  status: OrderStatus;
  country: string | null;
  paymentId?: string;
  customerId?: string;
  email?: string;
  name?: string | null;
  amount?: number;
  currency?: string;
  grantId?: string;
  licenseKeyId?: string;
  createdAt: Date;
  updatedAt: Date;
};

/** Every verified Dodo webhook, keyed by its webhook-id so a retry is recognised. */
export type WebhookEvent = {
  _id: string;
  type: string;
  payload: unknown;
  receivedAt: Date;
  processedAt?: Date;
  error?: string;
};

export type LogEntry = {
  at: Date;
  level: "info" | "warn" | "error";
  scope: string;
  message: string;
  data?: Record<string, unknown>;
};

/** Someone who asked to hear about new apps and releases. */
export type Subscriber = {
  email: string;
  /** The app page they signed up on, or null for the site-wide form. */
  appSlug: string | null;
  createdAt: Date;
};

type Collections = {
  orders: Order;
  webhook_events: WebhookEvent;
  logs: LogEntry;
  subscribers: Subscriber;
};

// Kept on globalThis so dev-mode hot reloads reuse one connection pool instead of opening a new one per edit.
const cache = globalThis as unknown as { mongo?: Promise<Db> };

/** The database, connected on first use. Reads MONGODB_URI; the database name comes from the URI path. */
export function db() {
  return (cache.mongo ??= connect().catch((error) => {
    cache.mongo = undefined;
    throw error;
  }));
}

export async function collection<K extends keyof Collections>(name: K) {
  return (await db()).collection<Collections[K]>(name);
}

async function connect() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  const client = await new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 5000 }).connect();
  const database = client.db();
  try {
    await ensureIndexes(database);
  } catch (error) {
    await client.close().catch(() => {});
    throw error;
  }
  return database;
}

async function ensureIndexes(database: Db) {
  const ninetyDays = 60 * 60 * 24 * 90;
  await Promise.all([
    database.collection("orders").createIndex({ checkoutSessionId: 1 }, { unique: true }),
    database.collection("orders").createIndex({ paymentId: 1 }, { sparse: true }),
    database.collection("orders").createIndex({ customerId: 1, createdAt: -1 }),
    database.collection("orders").createIndex({ grantId: 1 }, { sparse: true }),
    database.collection("orders").createIndex({ appSlug: 1, createdAt: -1 }),
    database.collection("webhook_events").createIndex({ "payload.data.customer_id": 1, receivedAt: -1 }),
    database.collection("logs").createIndex({ at: 1 }, { expireAfterSeconds: ninetyDays }),
    database.collection("subscribers").createIndex({ email: 1, appSlug: 1 }, { unique: true }),
  ]);
}
