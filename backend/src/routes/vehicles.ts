import { Router, Request, Response } from "express";
import { body, param, validationResult } from "express-validator";
import { DatabaseService } from "../services/database.interface";
import { CreateVehicleDTO } from "../models/vehicle";

export function createVehicleRouter(db: DatabaseService): Router {
  const router = Router();

  const vehicleValidation = [
    body("placa").trim().notEmpty().withMessage("La placa es requerida"),
    body("marca").trim().notEmpty().withMessage("La marca es requerida"),
    body("modelo").trim().notEmpty().withMessage("El modelo es requerido"),
    body("anio")
      .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
      .withMessage("El año debe ser válido"),
    body("color").trim().notEmpty().withMessage("El color es requerido"),
    body("tipo")
      .isIn(["sedan", "suv", "camioneta", "camion", "motocicleta", "bus", "otro"])
      .withMessage("El tipo de vehículo no es válido"),
    body("propietario")
      .trim()
      .notEmpty()
      .withMessage("El propietario es requerido"),
    body("cedula").trim().notEmpty().withMessage("La cédula es requerida"),
    body("telefono").trim().notEmpty().withMessage("El teléfono es requerido"),
    body("fechaIngreso")
      .trim()
      .notEmpty()
      .withMessage("La fecha de ingreso es requerida"),
    body("observaciones").optional().trim(),
  ];

  router.get("/", async (_req: Request, res: Response) => {
    try {
      const vehicles = await db.getAllVehicles();
      res.json({ success: true, data: vehicles });
    } catch (error) {
      console.error("Error fetching vehicles:", error);
      res.status(500).json({ success: false, message: "Error al obtener vehículos" });
    }
  });

  router.get("/:id", [param("id").notEmpty()], async (req: Request<{ id: string }>, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }
      const vehicle = await db.getVehicle(req.params.id);
      if (!vehicle) {
        res.status(404).json({ success: false, message: "Vehículo no encontrado" });
        return;
      }
      res.json({ success: true, data: vehicle });
    } catch (error) {
      console.error("Error fetching vehicle:", error);
      res.status(500).json({ success: false, message: "Error al obtener vehículo" });
    }
  });

  router.post("/", vehicleValidation, async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }
      const vehicleData: CreateVehicleDTO = {
        placa: req.body.placa,
        marca: req.body.marca,
        modelo: req.body.modelo,
        anio: req.body.anio,
        color: req.body.color,
        tipo: req.body.tipo,
        propietario: req.body.propietario,
        cedula: req.body.cedula,
        telefono: req.body.telefono,
        fechaIngreso: req.body.fechaIngreso,
        observaciones: req.body.observaciones || "",
      };
      const vehicle = await db.createVehicle(vehicleData);
      res.status(201).json({ success: true, data: vehicle });
    } catch (error) {
      console.error("Error creating vehicle:", error);
      res.status(500).json({ success: false, message: "Error al crear vehículo" });
    }
  });

  router.put(
    "/:id",
    [param("id").notEmpty(), ...vehicleValidation],
    async (req: Request<{ id: string }>, res: Response) => {
      try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
          res.status(400).json({ success: false, errors: errors.array() });
          return;
        }
        const vehicle = await db.updateVehicle(req.params.id, req.body);
        if (!vehicle) {
          res.status(404).json({ success: false, message: "Vehículo no encontrado" });
          return;
        }
        res.json({ success: true, data: vehicle });
      } catch (error) {
        console.error("Error updating vehicle:", error);
        res.status(500).json({ success: false, message: "Error al actualizar vehículo" });
      }
    }
  );

  router.delete("/:id", [param("id").notEmpty()], async (req: Request<{ id: string }>, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ success: false, errors: errors.array() });
        return;
      }
      const deleted = await db.deleteVehicle(req.params.id);
      if (!deleted) {
        res.status(404).json({ success: false, message: "Vehículo no encontrado" });
        return;
      }
      res.json({ success: true, message: "Vehículo eliminado correctamente" });
    } catch (error) {
      console.error("Error deleting vehicle:", error);
      res.status(500).json({ success: false, message: "Error al eliminar vehículo" });
    }
  });

  router.get("/search/:field/:value", async (req: Request<{ field: string; value: string }>, res: Response) => {
    try {
      const { field, value } = req.params;
      const vehicles = await db.searchVehicles(field, value);
      res.json({ success: true, data: vehicles });
    } catch (error) {
      console.error("Error searching vehicles:", error);
      res.status(500).json({ success: false, message: "Error al buscar vehículos" });
    }
  });

  return router;
}
