export interface Vehicle {
  id: string;
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  tipo: VehicleType;
  propietario: string;
  cedula: string;
  telefono: string;
  fechaIngreso: string;
  observaciones: string;
  createdAt: string;
  updatedAt: string;
}

export type VehicleType =
  | "sedan"
  | "suv"
  | "camioneta"
  | "camion"
  | "motocicleta"
  | "bus"
  | "otro";

export interface VehicleFormData {
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  tipo: VehicleType;
  propietario: string;
  cedula: string;
  telefono: string;
  fechaIngreso: string;
  observaciones: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Array<{ msg: string; path: string }>;
}
