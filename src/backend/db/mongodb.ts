import { Db, MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  __gentrixMongoClientPromise?: Promise<MongoClient>;
  __gentrixMongoUri?: string;
  __gentrixMongoFailedAt?: number;
  __gentrixMongoLastError?: string;
};

const MONGO_RETRY_COOLDOWN_MS = 60_000;

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim();
  return Boolean(uri && !uri.includes("<db_password>"));
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri || uri.includes("<db_password>")) {
    throw new Error(
      "MONGODB_URI is missing or still contains the <db_password> placeholder."
    );
  }

  if (
    globalForMongo.__gentrixMongoUri === uri &&
    globalForMongo.__gentrixMongoFailedAt &&
    Date.now() - globalForMongo.__gentrixMongoFailedAt < MONGO_RETRY_COOLDOWN_MS
  ) {
    throw new Error(
      globalForMongo.__gentrixMongoLastError ||
        "MongoDB temporarily unavailable; using local fallback."
    );
  }

  if (
    !globalForMongo.__gentrixMongoClientPromise ||
    globalForMongo.__gentrixMongoUri !== uri
  ) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 2500,
      connectTimeoutMS: 2500,
    });
    globalForMongo.__gentrixMongoUri = uri;
    globalForMongo.__gentrixMongoFailedAt = undefined;
    globalForMongo.__gentrixMongoClientPromise = client.connect().catch((err) => {
      globalForMongo.__gentrixMongoClientPromise = undefined;
      globalForMongo.__gentrixMongoFailedAt = Date.now();
      globalForMongo.__gentrixMongoLastError =
        err instanceof Error ? err.message : String(err);
      throw err;
    });
  }

  return globalForMongo.__gentrixMongoClientPromise;
}

export async function getMongoDb(): Promise<Db> {
  const client = await getMongoClient();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || "zentrix";
  return client.db(dbName);
}
