import { Firestore } from "@google-cloud/firestore";
import { v4 as uuidv4 } from "uuid";
import { Vehicle, CreateVehicleDTO, UpdateVehicleDTO } from "../models/vehicle";
import { DatabaseService } from "./database.interface";

const COLLECTION_NAME = "vehiculos";

export class FirestoreService implements DatabaseService {
  private db: Firestore;

  constructor() {
    this.db = new Firestore({
      projectId: process.env.GCP_PROJECT_ID,
    });
  }

  async initialize(): Promise<void> {
    console.log("Firestore initialized successfully");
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

    await this.db.collection(COLLECTION_NAME).doc(id).set(vehicle);
    return vehicle;
  }

  async getVehicle(id: string): Promise<Vehicle | null> {
    const doc = await this.db.collection(COLLECTION_NAME).doc(id).get();
    if (!doc.exists) return null;
    return doc.data() as Vehicle;
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    const snapshot = await this.db
      .collection(COLLECTION_NAME)
      .orderBy("createdAt", "desc")
      .get();
    return snapshot.docs.map((doc) => doc.data() as Vehicle);
  }

  async updateVehicle(
    id: string,
    data: UpdateVehicleDTO
  ): Promise<Vehicle | null> {
    const docRef = this.db.collection(COLLECTION_NAME).doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return null;

    const updatedData = {
      ...data,
      updatedAt: new Date().toISOString(),
    };

    await docRef.update(updatedData);
    const updated = await docRef.get();
    return updated.data() as Vehicle;
  }

  async deleteVehicle(id: string): Promise<boolean> {
    const docRef = this.db.collection(COLLECTION_NAME).doc(id);
    const doc = await docRef.get();
    if (!doc.exists) return false;

    await docRef.delete();
    return true;
  }

  async searchVehicles(field: string, value: string): Promise<Vehicle[]> {
    const snapshot = await this.db
      .collection(COLLECTION_NAME)
      .where(field, "==", value)
      .get();
    return snapshot.docs.map((doc) => doc.data() as Vehicle);
  }
}
