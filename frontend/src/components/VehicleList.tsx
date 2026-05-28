import { useState, useEffect, useCallback } from "react";
import { Vehicle, VehicleFormData } from "../types/vehicle";
import { vehicleApi } from "../services/api";
import VehicleForm from "./VehicleForm";

export default function VehicleList() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loadVehicles = useCallback(async () => {
    setLoading(true);
    try {
      const response = await vehicleApi.getAll();
      if (response.success && response.data) {
        setVehicles(response.data);
      }
    } catch {
      setMessage({ type: "error", text: "Error al cargar vehículos" });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVehicles();
  }, [loadVehicles]);

  async function handleDelete(id: string) {
    if (!window.confirm("¿Está seguro de eliminar este vehículo?")) return;
    try {
      const response = await vehicleApi.delete(id);
      if (response.success) {
        setMessage({ type: "success", text: "Vehículo eliminado" });
        loadVehicles();
      }
    } catch {
      setMessage({ type: "error", text: "Error al eliminar" });
    }
  }

  async function handleUpdate(data: VehicleFormData) {
    if (!editingVehicle) return;
    const response = await vehicleApi.update(editingVehicle.id, data);
    if (response.success) {
      setEditingVehicle(null);
      loadVehicles();
    } else {
      throw new Error("Update failed");
    }
  }

  if (editingVehicle) {
    return (
      <VehicleForm
        initialData={editingVehicle}
        onSubmit={handleUpdate}
        onCancel={() => setEditingVehicle(null)}
      />
    );
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: 16 }}>Vehículos Registrados</h2>

      {message && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      {loading ? (
        <div className="loading">Cargando vehículos...</div>
      ) : vehicles.length === 0 ? (
        <div className="empty-state">
          <p>No hay vehículos registrados</p>
          <span>Use el formulario para registrar el primer vehículo</span>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Placa</th>
                <th>Marca</th>
                <th>Modelo</th>
                <th>Año</th>
                <th>Tipo</th>
                <th>Propietario</th>
                <th>Fecha Ingreso</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((v) => (
                <tr key={v.id}>
                  <td>
                    <strong>{v.placa}</strong>
                  </td>
                  <td>{v.marca}</td>
                  <td>{v.modelo}</td>
                  <td>{v.anio}</td>
                  <td>
                    <span className="badge">{v.tipo}</span>
                  </td>
                  <td>{v.propietario}</td>
                  <td>{v.fechaIngreso}</td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setEditingVehicle(v)}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(v.id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
