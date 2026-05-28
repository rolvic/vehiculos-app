import { Vehicle, CreateVehicleDTO, UpdateVehicleDTO } from "../models/vehicle";

export interface DatabaseService {
  initialize(): Promise<void>;
  createVehicle(data: CreateVehicleDTO): Promise<Vehicle>;
  getVehicle(id: string): Promise<Vehicle | null>;
  getAllVehicles(): Promise<Vehicle[]>;
  updateVehicle(id: string, data: UpdateVehicleDTO): Promise<Vehicle | null>;
  deleteVehicle(id: string): Promise<boolean>;
  searchVehicles(field: string, value: string): Promise<Vehicle[]>;
}
