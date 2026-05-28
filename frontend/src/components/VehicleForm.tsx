import { useState } from "react";
import { VehicleFormData, VehicleType, Vehicle } from "../types/vehicle";

interface VehicleFormProps {
  onSubmit: (data: VehicleFormData) => Promise<void>;
  initialData?: Vehicle;
  onCancel?: () => void;
}

const VEHICLE_TYPES: { value: VehicleType; label: string }[] = [
  { value: "sedan", label: "Sedán" },
  { value: "suv", label: "SUV" },
  { value: "camioneta", label: "Camioneta" },
  { value: "camion", label: "Camión" },
  { value: "motocicleta", label: "Motocicleta" },
  { value: "bus", label: "Bus" },
  { value: "otro", label: "Otro" },
];

const emptyForm: VehicleFormData = {
  placa: "",
  marca: "",
  modelo: "",
  anio: new Date().getFullYear(),
  color: "",
  tipo: "sedan",
  propietario: "",
  cedula: "",
  telefono: "",
  fechaIngreso: new Date().toISOString().split("T")[0],
  observaciones: "",
};

export default function VehicleForm({
  onSubmit,
  initialData,
  onCancel,
}: VehicleFormProps) {
  const [form, setForm] = useState<VehicleFormData>(
    initialData
      ? {
          placa: initialData.placa,
          marca: initialData.marca,
          modelo: initialData.modelo,
          anio: initialData.anio,
          color: initialData.color,
          tipo: initialData.tipo,
          propietario: initialData.propietario,
          cedula: initialData.cedula,
          telefono: initialData.telefono,
          fechaIngreso: initialData.fechaIngreso,
          observaciones: initialData.observaciones,
        }
      : emptyForm
  );
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "anio" ? parseInt(value, 10) || 0 : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await onSubmit(form);
      setMessage({
        type: "success",
        text: initialData
          ? "Vehículo actualizado exitosamente"
          : "Vehículo registrado exitosamente",
      });
      if (!initialData) {
        setForm(emptyForm);
      }
    } catch {
      setMessage({ type: "error", text: "Error al guardar el vehículo" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: 16 }}>
        {initialData ? "Editar Vehículo" : "Registrar Nuevo Vehículo"}
      </h2>

      {message && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="placa">Placa</label>
            <input
              id="placa"
              name="placa"
              value={form.placa}
              onChange={handleChange}
              placeholder="ABC-1234"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="marca">Marca</label>
            <input
              id="marca"
              name="marca"
              value={form.marca}
              onChange={handleChange}
              placeholder="Toyota"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="modelo">Modelo</label>
            <input
              id="modelo"
              name="modelo"
              value={form.modelo}
              onChange={handleChange}
              placeholder="Corolla"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="anio">Año</label>
            <input
              id="anio"
              name="anio"
              type="number"
              value={form.anio}
              onChange={handleChange}
              min="1900"
              max={new Date().getFullYear() + 1}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="color">Color</label>
            <input
              id="color"
              name="color"
              value={form.color}
              onChange={handleChange}
              placeholder="Blanco"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="tipo">Tipo de Vehículo</label>
            <select
              id="tipo"
              name="tipo"
              value={form.tipo}
              onChange={handleChange}
              required
            >
              {VEHICLE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="propietario">Propietario</label>
            <input
              id="propietario"
              name="propietario"
              value={form.propietario}
              onChange={handleChange}
              placeholder="Juan Pérez"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="cedula">Cédula</label>
            <input
              id="cedula"
              name="cedula"
              value={form.cedula}
              onChange={handleChange}
              placeholder="1234567890"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefono">Teléfono</label>
            <input
              id="telefono"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              placeholder="0991234567"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="fechaIngreso">Fecha de Ingreso</label>
            <input
              id="fechaIngreso"
              name="fechaIngreso"
              type="date"
              value={form.fechaIngreso}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group full-width">
            <label htmlFor="observaciones">Observaciones</label>
            <textarea
              id="observaciones"
              name="observaciones"
              value={form.observaciones}
              onChange={handleChange}
              placeholder="Notas adicionales sobre el vehículo..."
            />
          </div>
        </div>

        <div className="form-actions">
          {onCancel && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancelar
            </button>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading
              ? "Guardando..."
              : initialData
                ? "Actualizar"
                : "Registrar Vehículo"}
          </button>
        </div>
      </form>
    </div>
  );
}
