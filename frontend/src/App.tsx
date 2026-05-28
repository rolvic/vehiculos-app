import { useState } from "react";
import { VehicleFormData } from "./types/vehicle";
import { vehicleApi } from "./services/api";
import VehicleForm from "./components/VehicleForm";
import VehicleList from "./components/VehicleList";

type Tab = "form" | "list";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("form");
  const [refreshKey, setRefreshKey] = useState(0);

  async function handleCreate(data: VehicleFormData) {
    const response = await vehicleApi.create(data);
    if (!response.success) {
      throw new Error("Creation failed");
    }
    setRefreshKey((prev) => prev + 1);
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Sistema de Registro de Vehiculos</h1>
        <p>Gestión de ingreso y control vehicular</p>
      </header>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "form" ? "active" : ""}`}
          onClick={() => setActiveTab("form")}
        >
          Registrar Vehiculo
        </button>
        <button
          className={`tab-btn ${activeTab === "list" ? "active" : ""}`}
          onClick={() => setActiveTab("list")}
        >
          Ver Vehiculos
        </button>
      </div>

      {activeTab === "form" ? (
        <VehicleForm onSubmit={handleCreate} />
      ) : (
        <VehicleList key={refreshKey} />
      )}
    </div>
  );
}
