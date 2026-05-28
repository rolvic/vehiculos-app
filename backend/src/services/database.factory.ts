import { DatabaseService } from "./database.interface";
import { FirestoreService } from "./firestore.service";
import { MongoDBService } from "./mongodb.service";

export type DatabaseProvider = "firestore" | "mongodb";

export function createDatabaseService(
  provider?: DatabaseProvider
): DatabaseService {
  const dbProvider = provider || (process.env.DB_PROVIDER as DatabaseProvider) || "firestore";

  switch (dbProvider) {
    case "firestore":
      return new FirestoreService();
    case "mongodb":
      return new MongoDBService();
    default:
      throw new Error(`Unknown database provider: ${dbProvider}`);
  }
}
