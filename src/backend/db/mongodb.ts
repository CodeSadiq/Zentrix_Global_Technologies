import { Db, MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  __gentrixMongoClientPromise?: Promise<MongoClient>;
  __gentrixMongoUri?: string;
};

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
    !globalForMongo.__gentrixMongoClientPromise ||
    globalForMongo.__gentrixMongoUri !== uri
  ) {
    const client = new MongoClient(uri);
    globalForMongo.__gentrixMongoUri = uri;
    globalForMongo.__gentrixMongoClientPromise = client.connect().catch((err) => {
      globalForMongo.__gentrixMongoClientPromise = undefined;
      globalForMongo.__gentrixMongoUri = undefined;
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
