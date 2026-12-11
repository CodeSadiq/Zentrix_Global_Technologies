import { NextResponse } from "next/server";
import { getMongoDb, isMongoConfigured } from "@/backend/db/mongodb";

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({
      connected: false,
      mode: "json-fallback",
      reason: "MONGODB_URI is missing or still contains <db_password>.",
    });
  }

  try {
    const db = await getMongoDb();
    await db.command({ ping: 1 });
    return NextResponse.json({
      connected: true,
      mode: "mongodb",
      database: db.databaseName,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        connected: false,
        mode: "json-fallback",
        error: message,
      },
      { status: 500 }
    );
  }
}
