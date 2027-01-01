import { promises as fs } from "fs";
import path from "path";
import { Db } from "mongodb";
import {
  EnquiryItem,
  ProjectItem,
  ReviewItem,
  ServiceItem,
  SiteSettings,
  TicketMessage,
} from "@/types";
import { getMongoDb, isMongoConfigured } from "@/backend/db/mongodb";
import { createInitialData, DatabaseSchema } from "@/backend/db/seed";
import { SERVICES } from "@/frontend/data";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "db.json");

const SETTINGS_DOC_KEY = "site_settings";

type SettingsDocument = SiteSettings & { key: string };

const globalForSeed = globalThis as unknown as {
  __gentrixSeedPromise?: Promise<void>;
  __gentrixSeedUri?: string;
};

async function ensureLocalDb(): Promise<DatabaseSchema> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as DatabaseSchema;
    if (!Array.isArray(parsed.services)) {
      parsed.services = [...SERVICES];
      await writeLocalDb(parsed);
    }
    return parsed;
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const initial = createInitialData();
    await fs.writeFile(DB_PATH, JSON.stringify(initial, null, 2), "utf-8");
    return initial;
  }
}

async function writeLocalDb(data: DatabaseSchema): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

async function ensureMongoSeeded(db: Db): Promise<void> {
  const currentUri = process.env.MONGODB_URI?.trim();
  if (!globalForSeed.__gentrixSeedPromise || globalForSeed.__gentrixSeedUri !== currentUri) {
    globalForSeed.__gentrixSeedUri = currentUri;
    globalForSeed.__gentrixSeedPromise = (async () => {
      const projectsCol = db.collection<ProjectItem>("projects");
      const reviewsCol = db.collection<ReviewItem>("reviews");
      const servicesCol = db.collection<ServiceItem>("services");
      const settingsCol = db.collection<SettingsDocument>("settings");

      const [projectCount, reviewCount, serviceCount, existingSettings] = await Promise.all([
        projectsCol.countDocuments(),
        reviewsCol.countDocuments(),
        servicesCol.countDocuments(),
        settingsCol.findOne({ key: SETTINGS_DOC_KEY }),
      ]);

      if (projectCount === 0 || reviewCount === 0 || serviceCount === 0 || !existingSettings) {
        const seed = createInitialData();
        if (projectCount === 0 && seed.projects.length > 0) {
          await projectsCol.insertMany(seed.projects);
        }
        if (reviewCount === 0 && seed.reviews.length > 0) {
          await reviewsCol.insertMany(seed.reviews);
        }
        if (serviceCount === 0 && !existingSettings && seed.services && seed.services.length > 0) {
          await servicesCol.insertMany(seed.services);
        }
        if (!existingSettings) {
          await settingsCol.insertOne({ key: SETTINGS_DOC_KEY, ...seed.settings });
        }
      }
    })().catch((err) => {
      globalForSeed.__gentrixSeedPromise = undefined;
      globalForSeed.__gentrixSeedUri = undefined;
      throw err;
    });
  }

  await globalForSeed.__gentrixSeedPromise;
}

async function getReadyMongoDb(): Promise<Db> {
  const db = await getMongoDb();
  await ensureMongoSeeded(db);
  return db;
}

async function withMongoOrLocal<T>(
  mongoOp: (db: Db) => Promise<T>,
  localOp: () => Promise<T>
): Promise<T> {
  if (isMongoConfigured()) {
    try {
      const db = await getReadyMongoDb();
      return await mongoOp(db);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[MongoDB] Falling back to data/db.json (${message})`);
    }
  }
  return localOp();
}

export async function getProjects(onlyPublished = false): Promise<ProjectItem[]> {
  return withMongoOrLocal(
    (db) => {
      const filter = onlyPublished ? { published: true } : {};
      return db
        .collection<ProjectItem>("projects")
        .find(filter, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
    },
    async () => {
      const db = await ensureLocalDb();
      return onlyPublished ? db.projects.filter((p) => p.published) : db.projects;
    }
  );
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  return withMongoOrLocal(
    (db) =>
      db
        .collection<ProjectItem>("projects")
        .findOne({ slug }, { projection: { _id: 0 } }),
    async () => {
      const db = await ensureLocalDb();
      return db.projects.find((p) => p.slug === slug) ?? null;
    }
  );
}

export async function saveProject(project: ProjectItem): Promise<ProjectItem> {
  return withMongoOrLocal(
    async (db) => {
      await db
        .collection<ProjectItem>("projects")
        .updateOne({ id: project.id }, { $set: project }, { upsert: true });
      return project;
    },
    async () => {
      const db = await ensureLocalDb();
      const idx = db.projects.findIndex((p) => p.id === project.id);
      if (idx >= 0) {
        db.projects[idx] = project;
      } else {
        db.projects.unshift(project);
      }
      await writeLocalDb(db);
      return project;
    }
  );
}

export async function deleteProject(id: string): Promise<void> {
  return withMongoOrLocal(
    async (db) => {
      await db.collection<ProjectItem>("projects").deleteOne({ id });
    },
    async () => {
      const db = await ensureLocalDb();
      db.projects = db.projects.filter((p) => p.id !== id);
      await writeLocalDb(db);
    }
  );
}

export async function getReviews(onlyApproved = false): Promise<ReviewItem[]> {
  return withMongoOrLocal(
    (db) => {
      const filter = onlyApproved ? { status: "approved" as const } : {};
      return db
        .collection<ReviewItem>("reviews")
        .find(filter, { projection: { _id: 0 } })
        .sort({ reviewDate: -1 })
        .toArray();
    },
    async () => {
      const db = await ensureLocalDb();
      return onlyApproved ? db.reviews.filter((r) => r.status === "approved") : db.reviews;
    }
  );
}

export async function saveReview(review: ReviewItem): Promise<ReviewItem> {
  return withMongoOrLocal(
    async (db) => {
      await db
        .collection<ReviewItem>("reviews")
        .updateOne({ id: review.id }, { $set: review }, { upsert: true });
      return review;
    },
    async () => {
      const db = await ensureLocalDb();
      const idx = db.reviews.findIndex((r) => r.id === review.id);
      if (idx >= 0) {
        db.reviews[idx] = review;
      } else {
        db.reviews.unshift(review);
      }
      await writeLocalDb(db);
      return review;
    }
  );
}

export async function deleteReview(id: string): Promise<void> {
  return withMongoOrLocal(
    async (db) => {
      await db.collection<ReviewItem>("reviews").deleteOne({ id });
    },
    async () => {
      const db = await ensureLocalDb();
      db.reviews = db.reviews.filter((r) => r.id !== id);
      await writeLocalDb(db);
    }
  );
}

export async function getEnquiries(): Promise<EnquiryItem[]> {
  return withMongoOrLocal(
    (db) =>
      db
        .collection<EnquiryItem>("enquiries")
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray(),
    async () => {
      const db = await ensureLocalDb();
      return db.enquiries;
    }
  );
}

export async function saveEnquiry(enquiry: EnquiryItem): Promise<EnquiryItem> {
  return withMongoOrLocal(
    async (db) => {
      await db
        .collection<EnquiryItem>("enquiries")
        .updateOne({ id: enquiry.id }, { $set: enquiry }, { upsert: true });
      return enquiry;
    },
    async () => {
      const db = await ensureLocalDb();
      if (!Array.isArray(db.enquiries)) {
        db.enquiries = [];
      }
      const idx = db.enquiries.findIndex((e) => e.id === enquiry.id);
      if (idx >= 0) {
        db.enquiries[idx] = enquiry;
      } else {
        db.enquiries.unshift(enquiry);
      }
      await writeLocalDb(db);
      return enquiry;
    }
  );
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryItem["status"]
): Promise<boolean> {
  return withMongoOrLocal(
    async (db) => {
      const res = await db
        .collection<EnquiryItem>("enquiries")
        .updateOne({ id }, { $set: { status } });
      return res.matchedCount > 0;
    },
    async () => {
      const db = await ensureLocalDb();
      if (!Array.isArray(db.enquiries)) return false;
      const target = db.enquiries.find((e) => e.id === id);
      if (!target) return false;
      target.status = status;
      await writeLocalDb(db);
      return true;
    }
  );
}

export async function deleteEnquiry(id: string): Promise<void> {
  return withMongoOrLocal(
    async (db) => {
      await db.collection<EnquiryItem>("enquiries").deleteOne({ id });
    },
    async () => {
      const db = await ensureLocalDb();
      db.enquiries = (db.enquiries ?? []).filter((e) => e.id !== id);
      await writeLocalDb(db);
    }
  );
}

export async function getEnquiryByTicketNumber(
  ticketNumber: string
): Promise<EnquiryItem | null> {
  const normalized = ticketNumber.trim().toUpperCase();
  if (!normalized) return null;

  return withMongoOrLocal(
    async (db) => {
      const found = await db
        .collection<EnquiryItem>("enquiries")
        .findOne(
          { $or: [{ ticketNumber: normalized }, { id: ticketNumber.trim() }] },
          { projection: { _id: 0 } }
        );
      return found ?? null;
    },
    async () => {
      const db = await ensureLocalDb();
      return (
        (db.enquiries ?? []).find(
          (e) =>
            e.ticketNumber?.toUpperCase() === normalized ||
            e.id === ticketNumber.trim()
        ) ?? null
      );
    }
  );
}

export async function addTicketMessage(
  ticketNumber: string,
  message: TicketMessage
): Promise<EnquiryItem | null> {
  const normalized = ticketNumber.trim().toUpperCase();
  if (!normalized) return null;

  return withMongoOrLocal(
    async (db) => {
      const col = db.collection<EnquiryItem>("enquiries");
      const existing = await col.findOne(
        { $or: [{ ticketNumber: normalized }, { id: ticketNumber.trim() }] },
        { projection: { _id: 0 } }
      );
      if (!existing) return null;
      const messages = [...(existing.messages ?? []), message];
      await col.updateOne({ id: existing.id }, { $set: { messages } });
      return { ...existing, messages };
    },
    async () => {
      const db = await ensureLocalDb();
      const target = (db.enquiries ?? []).find(
        (e) =>
          e.ticketNumber?.toUpperCase() === normalized ||
          e.id === ticketNumber.trim()
      );
      if (!target) return null;
      target.messages = [...(target.messages ?? []), message];
      await writeLocalDb(db);
      return target;
    }
  );
}

export async function getSettings(): Promise<SiteSettings> {
  return withMongoOrLocal(
    async (db) => {
      const doc = await db
        .collection<SettingsDocument>("settings")
        .findOne({ key: SETTINGS_DOC_KEY }, { projection: { _id: 0, key: 0 } });
      return doc ?? createInitialData().settings;
    },
    async () => {
      const db = await ensureLocalDb();
      return db.settings;
    }
  );
}

export async function updateSettings(settings: SiteSettings): Promise<SiteSettings> {
  return withMongoOrLocal(
    async (db) => {
      await db
        .collection<SettingsDocument>("settings")
        .updateOne(
          { key: SETTINGS_DOC_KEY },
          { $set: { key: SETTINGS_DOC_KEY, ...settings } },
          { upsert: true }
        );
      return settings;
    },
    async () => {
      const db = await ensureLocalDb();
      db.settings = settings;
      await writeLocalDb(db);
      return settings;
    }
  );
}


export async function getServices(): Promise<ServiceItem[]> {
  return withMongoOrLocal(
    (db) =>
      db
        .collection<ServiceItem>("services")
        .find({}, { projection: { _id: 0 } })
        .toArray(),
    async () => {
      const db = await ensureLocalDb();
      return db.services ?? [...SERVICES];
    }
  );
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  return withMongoOrLocal(
    (db) =>
      db
        .collection<ServiceItem>("services")
        .findOne({ slug }, { projection: { _id: 0 } }),
    async () => {
      const db = await ensureLocalDb();
      return (db.services ?? SERVICES).find((s) => s.slug === slug) ?? null;
    }
  );
}

export async function saveService(service: ServiceItem): Promise<ServiceItem> {
  return withMongoOrLocal(
    async (db) => {
      await db
        .collection<ServiceItem>("services")
        .updateOne({ slug: service.slug }, { $set: service }, { upsert: true });
      return service;
    },
    async () => {
      const db = await ensureLocalDb();
      const list = db.services ?? [...SERVICES];
      const idx = list.findIndex((s) => s.slug === service.slug);
      if (idx >= 0) {
        list[idx] = service;
      } else {
        list.push(service);
      }
      db.services = list;
      await writeLocalDb(db);
      return service;
    }
  );
}

export async function deleteService(slug: string): Promise<void> {
  return withMongoOrLocal(
    async (db) => {
      await db.collection<ServiceItem>("services").deleteOne({ slug });
    },
    async () => {
      const db = await ensureLocalDb();
      db.services = (db.services ?? [...SERVICES]).filter((s) => s.slug !== slug);
      await writeLocalDb(db);
    }
  );
}
