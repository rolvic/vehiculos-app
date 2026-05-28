import { MongoClient, Db, Collection } from "mongodb";
import { v4 as uuidv4 } from "uuid";
import { Vehicle, CreateVehicleDTO, UpdateVehicleDTO } from "../models/vehicle";
import { DatabaseService } from "./database.interface";

const COLLECTION_NAME = "vehiculos";

export class MongoDBService implements DatabaseService {
  private client: MongoClient;
  private db!: Db;
  private collection!: Collection<Vehicle>;

  constructor() {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";
    this.client = new MongoClient(uri);
  }

  async initialize(): Promise<void> {
    await this.client.connect();
    const dbName = process.env.MONGODB_DB_NAME || "vehiculos_db";
    this.db = this.client.db(dbName);
    this.collection = this.db.collection<Vehicle>(COLLECTION_NAME);

    await this.collection.createIndex({ placa: 1 }, { unique: true });
    await this.collection.createIndex({ cedula: 1 });
    console.log("MongoDB initialized successfully");
  }

  async createVehicle(data: CreateVehicleDTO): Promise<Vehicle> {
    const id = uuidv4();
    const now = new Date().toISOString();
    const vehicle: Vehicle = {
      ...data,
      id,
      createdAt: now,
      updatedAt: now,
    };

    await this.collection.insertOne(vehicle);
    return vehicle;
  }

  async getVehicle(id: string): Promise<Vehicle | null> {
    return this.collection.findOne({ id }) as Promise<Vehicle | null>;
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    return this.collection
      .find()
      .sort({ createdAt: -1 })
      .toArray() as Promise<Vehicle[]>;
  }

  async updateVehicle(
    id: string,
    data: UpdateVehicleDTO
  ): Promise<Vehicle | null> {
    const result = await this.collection.findOneAndUpdate(
      { id },
      { $set: { ...data, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result as Vehicle | null;
  }

  async deleteVehicle(id: string): Promise<boolean> {
    const result = await this.collection.deleteOne({ id });
    return result.deletedCount === 1;
  }

  async searchVehicles(field: string, value: string): Promise<Vehicle[]> {
    return this.collection
      .find({ [field]: value })
      .toArray() as Promise<Vehicle[]>;
  }
}
