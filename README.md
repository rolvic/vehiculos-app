# Sistema de Registro de Vehículos

Aplicación web para el registro y gestión de vehículos con backend en Node.js/Express y frontend en React.

## Arquitectura

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: React + TypeScript + Vite
- **Base de datos**: Google Cloud Firestore (con compatibilidad MongoDB)
- **Despliegue**: Google Cloud Run

## Estructura del Proyecto

```
vehiculos-app/
├── backend/          # API REST con Express
│   ├── src/
│   │   ├── models/       # Modelos de datos
│   │   ├── routes/       # Rutas de la API
│   │   ├── services/     # Servicios de base de datos
│   │   └── index.ts      # Punto de entrada
│   ├── Dockerfile
│   └── package.json
├── frontend/         # Aplicación React
│   ├── src/
│   │   ├── components/   # Componentes React
│   │   ├── services/     # Cliente API
│   │   ├── types/        # Tipos TypeScript
│   │   └── App.tsx       # Componente principal
│   ├── Dockerfile
│   └── package.json
└── README.md
```

## Compatibilidad de Base de Datos

El proyecto incluye una capa de abstracción (`DatabaseService`) que permite cambiar entre Firestore y MongoDB configurando la variable de entorno `DB_PROVIDER`:

- `DB_PROVIDER=firestore` (por defecto) — Usa Google Cloud Firestore
- `DB_PROVIDER=mongodb` — Usa MongoDB

## Desarrollo Local

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Editar .env con las credenciales de GCP
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET    | /api/vehiculos | Listar todos los vehículos |
| GET    | /api/vehiculos/:id | Obtener un vehículo |
| POST   | /api/vehiculos | Crear un vehículo |
| PUT    | /api/vehiculos/:id | Actualizar un vehículo |
| DELETE | /api/vehiculos/:id | Eliminar un vehículo |
| GET    | /api/vehiculos/search/:field/:value | Buscar vehículos |
| GET    | /api/health | Health check |

## Variables de Entorno

### Backend
- `PORT` — Puerto del servidor (default: 8080)
- `DB_PROVIDER` — Proveedor de base de datos: `firestore` o `mongodb`
- `GCP_PROJECT_ID` — ID del proyecto en GCP
- `GOOGLE_APPLICATION_CREDENTIALS` — Ruta al archivo de credenciales
- `MONGODB_URI` — URI de conexión MongoDB (si `DB_PROVIDER=mongodb`)

### Frontend
- `VITE_API_URL` — URL base de la API
