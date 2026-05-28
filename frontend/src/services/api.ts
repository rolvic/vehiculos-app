import { Vehicle, VehicleFormData, ApiResponse } from "../types/vehicle";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  return response.json();
}

export const vehicleApi = {
  getAll: () => request<Vehicle[]>("/vehiculos"),

  getById: (id: string) => request<Vehicle>(`/vehiculos/${id}`),

  create: (data: VehicleFormData) =>
    request<Vehicle>("/vehiculos", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: VehicleFormData) =>
    request<Vehicle>(`/vehiculos/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    request<void>(`/vehiculos/${id}`, { method: "DELETE" }),
};
