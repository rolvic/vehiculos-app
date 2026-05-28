import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createVehicleRouter } from "./routes/vehicles";
import { createDatabaseService } from "./services/database.factory";

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || "8080", 10);

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

async function startServer() {
  try {
    const db = createDatabaseService();
    await db.initialize();

    app.use("/api/vehiculos", createVehicleRouter(db));

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Database provider: ${process.env.DB_PROVIDER || "firestore"}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
