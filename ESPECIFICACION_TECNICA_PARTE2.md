# SECCIÓN 2: ARQUITECTURA TÉCNICA

## 2.1 Diagrama de Componentes

\\\
┌─────────────────────────────────────────────────────────────────────┐
│                           CLIENTE (Browser)                         │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  React SPA                                                     │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │ │
│  │  │   Form       │  │   Results    │  │   Project    │        │ │
│  │  │  Cotización  │  │    View      │  │    List      │        │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘        │ │
│  └────────────────────────────────────────────────────────────────┘ │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ HTTP REST API
┌──────────────────────────┴──────────────────────────────────────────┐
│                      API Gateway (Node/Python)                       │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Express/FastAPI Routes                                        │ │
│  │  ┌────────────┐  ┌────────────┐  ┌───────────┐              │ │
│  │  │  POST      │  │   GET      │  │  DELETE   │              │ │
│  │  │ /calculate │  │ /projects  │  │ /projects │              │ │
│  │  └────────────┘  └────────────┘  └───────────┘              │ │
│  └────────────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Business Logic Services                                       │ │
│  │  ┌────────────────┐  ┌────────────────┐  ┌──────────────┐   │ │
│  │  │ CalcEngine     │  │  ProjectMgr    │  │  Validation  │   │ │
│  │  │ (450+ fórmulas)│  │  (CRUD)        │  │  (Rules)     │   │ │
│  │  └────────────────┘  └────────────────┘  └──────────────┘   │ │
│  │  ┌────────────────┐  ┌────────────────┐                     │ │
│  │  │ ExcelGenerator │  │  AuditLogger   │                     │ │
│  │  │ (xl.js/openpyxl)│ │                │                     │ │
│  │  └────────────────┘  └────────────────┘                     │ │
│  └────────────────────────────────────────────────────────────────┘ │
└──────────────────────┬───────────────────────────┬───────────────────┘
                       │                           │
         ┌─────────────┴───────────────┐  ┌────────┴──────────────┐
         │                             │  │                       │
    ┌────▼──────────────┐      ┌──────▼─────────────┐      ┌──────▼────────┐
    │   PostgreSQL      │      │   File Storage    │      │  External API │
    │   (Projects DB)   │      │   (Excel output)  │      │   (Future)    │
    └───────────────────┘      └───────────────────┘      └───────────────┘
\\\

---

## 2.2 Stack Tecnológico Detallado

| Capa | Componente | Tecnología | Justificación |
|------|-----------|-----------|----------------|
| **Frontend** | SPA / UI | React 18 | Estándar, equipo familiarizado, componentes reutilizables |
| **Frontend** | Formularios | React Hook Form + Zod | Validación client-side + serialización |
| **Frontend** | Tablas/Datos | React Table (TanStack) | Filtros, sorting, paginación sin overhead |
| **Frontend** | Estilos | Tailwind CSS | Utility-first, rápido, responsive |
| **Frontend** | Generación Excel | exceljs (cliente) | Para preview sin ir a servidor (opcional) |
| **Backend** | Runtime | Node.js 20 O Python 3.11+ | Node = JS reutilizable; Python = numpy/pandas si complejidad |
| **Backend** | Framework | Express (Node) O FastAPI (Python) | Express = ligero; FastAPI = async + docs automática |
| **Backend** | Cálculos | Service Layer + DTO | Lógica separada, testeable, reutilizable |
| **Backend** | Generación Excel | exceljs (Node) O openpyxl (Python) | Manipulación de Excel sin Office |
| **Backend** | Validación | Zod (Node) O Pydantic (Python) | Schema validation, type-safe |
| **BD** | Motor | PostgreSQL 14+ | ACID, relaciones, escalable, open-source |
| **BD** | ORM | Prisma (Node) O SQLAlchemy (Python) | Migraciones automáticas, queries type-safe |
| **Infraestructura** | Contenedorización | Docker + Docker Compose | MVP local + AWS Fargate después |
| **Infraestructura** | Orquestación | Docker Compose (MVP) → ECS/EKS (producción) | Simple primero, escalable después |
| **Testing** | Unit/Integration | Jest (Node) O pytest (Python) | Estándar, cobertura, buena integración |
| **CI/CD** | Pipeline | GitHub Actions | GitHub nativo, simple, suficiente |
| **Logs/Monitoring** | (MVP) | Console + File Logging | CloudWatch / ELK después |
| **Docs API** | (OpenAPI) | Swagger / FastAPI docs | Auto-generada, siempre sincronizada |

---

## 2.3 Esquema de Base de Datos

### Tabla 1: \projects\
Almacena proyectos/cotizaciones principales.

\\\sql
CREATE TABLE projects (
  id UUID PRIMARY KEY,
  client_name VARCHAR(255) NOT NULL,
  client_email VARCHAR(255),
  client_phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'draft', -- draft, sent, accepted, rejected, cancelled
  created_by VARCHAR(100) NOT NULL, -- nombre vendedor (MVP sin login)
  notes TEXT,
  UNIQUE(client_name, created_at) -- permite múltiples por cliente
);
\\\

---

### Tabla 2: \project_versions\
Histórico de versiones de cada proyecto.

\\\sql
CREATE TABLE project_versions (
  id UUID PRIMARY KEY,
  project_id UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  version_number INT NOT NULL, -- 1, 2, 3...
  calculation_data JSONB NOT NULL, -- todos los parámetros de entrada + resultados
  total_price DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by VARCHAR(100) NOT NULL,
  excel_file_path VARCHAR(500), -- ruta relativa del Excel generado
  UNIQUE(project_id, version_number)
);
\\\

---

### Tabla 3: \quote_parameters\
Parámetros de entrada (9 parámetros normalizados).

\\\sql
CREATE TABLE quote_parameters (
  id UUID PRIMARY KEY,
  version_id UUID NOT NULL REFERENCES project_versions(id) ON DELETE CASCADE,
  param_name VARCHAR(50) NOT NULL, -- 'width', 'length', 'height', etc
  param_value DECIMAL(10,4) NOT NULL,
  unit VARCHAR(20), -- 'meters', 'type', etc
  UNIQUE(version_id, param_name)
);
\\\

---

### Tabla 4: \component_calculations\
Desglose de 13 componentes modulares.

\\\sql
CREATE TABLE component_calculations (
  id UUID PRIMARY KEY,
  version_id UUID NOT NULL REFERENCES project_versions(id) ON DELETE CASCADE,
  component_name VARCHAR(100) NOT NULL, -- 'arcos', 'patas', 'estacas', etc
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  total_price DECIMAL(12,2) NOT NULL, -- quantity × unit_price
  specs JSONB, -- especificaciones adicionales del componente
  UNIQUE(version_id, component_name)
);
\\\

---

### Tabla 5: \calculations_log\
Auditoría de cálculos (para debugging y validación).

\\\sql
CREATE TABLE calculations_log (
  id UUID PRIMARY KEY,
  version_id UUID NOT NULL REFERENCES project_versions(id) ON DELETE CASCADE,
  formula_group VARCHAR(100), -- 'arcos_calcs', 'estructura_calcs', etc
  formula_name VARCHAR(100), -- nombre fórmula de Excel
  input_values JSONB, -- valores que entraron a fórmula
  output_value DECIMAL(12,4), -- resultado
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\\\

---

### Tabla 6: \xcel_files\
Metadatos de Excel generados (para descarga rápida).

\\\sql
CREATE TABLE excel_files (
  id UUID PRIMARY KEY,
  version_id UUID NOT NULL REFERENCES project_versions(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL, -- 'Cotizacion_ClienteXXX_v1.xlsx'
  file_size_bytes INT NOT NULL,
  file_path VARCHAR(500) NOT NULL, -- ruta en storage (S3/local)
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  downloaded_count INT DEFAULT 0,
  UNIQUE(version_id) -- un Excel por versión
);
\\\

---

### Tabla 7: \udit_log\
Registro completo de acciones (compliance + debugging).

\\\sql
CREATE TABLE audit_log (
  id UUID PRIMARY KEY,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  user_name VARCHAR(100) NOT NULL,
  action VARCHAR(50) NOT NULL, -- 'create_quote', 'download_excel', 'update_version', etc
  resource_type VARCHAR(50), -- 'project', 'version', 'excel'
  resource_id UUID,
  changes JSONB, -- {before: {...}, after: {...}}
  ip_address INET,
  success BOOLEAN DEFAULT TRUE,
  error_message TEXT
);
\\\

---

### Tabla 8: \alidation_rules\
Reglas de negocio + validaciones (mantenible desde BD).

\\\sql
CREATE TABLE validation_rules (
  id UUID PRIMARY KEY,
  rule_name VARCHAR(100) NOT NULL UNIQUE,
  rule_type VARCHAR(50), -- 'parameter_range', 'component_limit', 'combo_check'
  rule_condition JSONB, -- {param: 'width', min: 2, max: 10}
  rule_message VARCHAR(500),
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(rule_name)
);
\\\

---

## 2.4 Relaciones ERD (Entity Relationship Diagram)

\\\
projects (1) ──────────────── (N) project_versions
    │                               │
    │                               ├─→ (N) quote_parameters
    │                               ├─→ (N) component_calculations
    │                               ├─→ (N) calculations_log
    │                               └─→ (1) excel_files
    │
    └──→ (N) audit_log

validation_rules (independent, referenced in code)
\\\

---

## 2.5 API Endpoints Principales

### Autenticación (MVP: sin login, solo nombre)
\\\
POST /api/auth/set-user
  Request: { userName: string }
  Response: { userName: string }
  Nota: MVP simplificado, Fase 2 con JWT
\\\

### Cotizaciones
\\\
POST /api/quotes/calculate
  Request: {
    clientName: string,
    clientEmail: string,
    parameters: { width, length, height, plastic_type, ... } // 9 parámetros
  }
  Response: {
    versionId: UUID,
    totalPrice: decimal,
    components: [ {name, quantity, unitPrice, totalPrice} ],
    validations: { passed: bool, errors: [] }
  }
  Status: 200/400

GET /api/quotes/:versionId
  Response: Detalles completos de cotización (parámetros, componentes, cálculos)
  Status: 200/404

POST /api/quotes/:versionId/excel/download
  Response: File blob (application/vnd.openxmlformats-officedocument.spreadsheetml.sheet)
  Status: 200/404
\\\

### Proyectos
\\\
POST /api/projects
  Request: {
    clientName: string,
    clientEmail?: string,
    clientPhone?: string,
    notes?: string
  }
  Response: { projectId: UUID, createdAt: timestamp }
  Status: 201/400

GET /api/projects
  Query params: ?clientName=XXX&status=draft&limit=50&offset=0
  Response: { projects: [...], total: int, limit: int, offset: int }
  Status: 200

GET /api/projects/:projectId
  Response: {
    project: {...},
    versions: [ {...}, {...} ]
  }
  Status: 200/404

POST /api/projects/:projectId/versions
  Request: {
    parameters: { ... }, // parámetros modificados
    notes?: string
  }
  Response: { versionId: UUID, versionNumber: int }
  Status: 201/400

PATCH /api/projects/:projectId
  Request: { status: 'sent'|'accepted'|'rejected'|'cancelled', notes?: string }
  Response: { projectId: UUID, status: string }
  Status: 200/400

DELETE /api/projects/:projectId
  Response: { deleted: bool }
  Status: 204/404
\\\

### Auditoría (Fase 2 completa, MVP básico)
\\\
GET /api/audit/logs
  Query params: ?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD&user=XXX&action=create_quote
  Response: { logs: [...], total: int }
  Status: 200
\\\

---

## 2.6 Flujo de Datos Detallado

### ENTRADA (Parámetros)
\\\
User Input (Form)
    ↓
React Form State + Validation (client-side)
    ↓
POST /api/quotes/calculate
{
  "clientName": "AgriCorp SA",
  "clientEmail": "buyer@agricorp.com",
  "parameters": {
    "width_m": 10.5,              // 1. Ancho en metros
    "length_m": 50,               // 2. Largo en metros
    "height_m": 3.2,              // 3. Altura en metros
    "plastic_type": "400micron",  // 4. Tipo plástico (espesor)
    "frame_type": "galvanized",   // 5. Tipo estructura (galvanizado/pintado)
    "arcs_spacing_m": 2.0,        // 6. Espaciado arcos (metros)
    "puntals_qty": 1,             // 7. Puntales (cantidad adicional)
    "stakes_depth_m": 0.8,        // 8. Profundidad estacas
    "extras": "none"              // 9. Extras (ventilación, puertas)
  }
}
\\\

### PROCESAMIENTO (Cálculos Backend)
\\\
1. VALIDACIÓN
   - Rango de cada parámetro (width: 2-15m, length: 10-200m, etc)
   - Combinaciones permitidas (height vs arcs_spacing válidos)
   - Límites totales (volumen máximo, etc)
   → Si error: retorna 400 + lista de errores
   → Si válido: continúa

2. CÁLCULO DE COMPONENTES (13 modulares)
   
   a) ARCOS (curvas principal)
      qty_arcos = (length_m / arcs_spacing_m) + 1
      material_m_arcos = qty_arcos × (arc_formula(width, height))
      price_arcos = material_m_arcos × unit_price_arcos
      
   b) PATAS (soporte vertical)
      qty_patas = qty_arcos × 2 (una per lado)
      material_m_patas = qty_patas × height_m
      price_patas = material_m_patas × unit_price_patas
      
   c) ESTACAS (clavijas anclaje)
      qty_estacas = qty_arcos × 2 × num_rows
      material_peso_estacas = qty_estacas × peso_estaca × stakes_depth_m
      price_estacas = material_peso_estacas × unit_price_estaca
      
   d) PUNTALES (refuerzo horizontal)
      qty_puntales = qty_arcos × 2 × qty_rows + extra_puntals_qty
      material_m_puntales = qty_puntales × (width_m - offset)
      price_puntales = material_m_puntales × unit_price_puntales
      
   e) PLÁSTICO (cubierta)
      area_m2 = (2 × arc_surface(width,height,length)) + (2 × extremos)
      qty_plástico_m2 = area_m2 × (1 + waste_factor[plastic_type])
      price_plástico = qty_plástico_m2 × unit_price_plástico[plastic_type]
      
   f-m) COMPONENTES ADICIONALES
      clips, tornillería, adhesivos, etc (precios simples)
   
   SUBTOTAL = sum(all components)
   
3. AJUSTES / MÁRGENES (si aplica)
   - Descuentos por volumen (si qty > threshold)
   - Ajustes por material (escasez)
   - Márgenes empresa (si está en config)
   
   TOTAL = SUBTOTAL + margin_adjustment

4. PERSISTENCIA
   - INSERT project (si no existe)
   - INSERT project_version
   - INSERT quote_parameters (9 registros)
   - INSERT component_calculations (13 registros)
   - INSERT calculations_log (450+ registros con cada fórmula)
   - UPDATE validation_rules (si cambió config)
   - INSERT audit_log (registro de acción)

5. GENERACIÓN EXCEL
   - Crear workbook con estructura:
     * Hoja 1: "Cotización" (resumen, cliente, fecha, total)
     * Hoja 2: "Parámetros" (tabla 9 inputs)
     * Hoja 3-15: "Componentes X" (desglose cada componente)
     * Hoja 16: "Resumen Precios" (tabla 13 componentes + subtotal + total)
     * Hoja 17: "Fórmulas" (documentación, fórmulas usadas, versión)
   - Aplicar formatos (colores, borders, fonts)
   - Proteger hojas (opcional)
   - Serializar a bytes

6. ALMACENAMIENTO EXCEL
   - Guardar en filesystem (MVP local) o S3 (producción)
   - Generar URL descargable
   - INSERT excel_files record
\\\

### SALIDA (Respuesta + Generación)
\\\
Backend Response
{
  "success": true,
  "versionId": "uuid-xxx",
  "projectId": "uuid-yyy",
  "versionNumber": 1,
  "totalPrice": 15250.75,
  "summary": {
    "clientName": "AgriCorp SA",
    "createdAt": "2026-11-18T12:30:00Z",
    "createdBy": "Juan"
  },
  "components": [
    {"name": "Arcos", "quantity": 26, "unitPrice": 125.5, "totalPrice": 3263.0},
    {"name": "Patas", "quantity": 52, "unitPrice": 45.3, "totalPrice": 2355.6},
    // ... 11 más
  ],
  "excelDownloadUrl": "/api/files/download/uuid-excel-file",
  "validations": {
    "passed": true,
    "warnings": []
  }
}

↓

Frontend
- Muestra resumen visual (tabla componentes, total, cliente)
- Botón "Descargar Excel" (GET a URL)
- Botón "Guardar versión" (PUT proyecto con nueva versión)
- Botón "Nueva cotización" (formulario limpio)
\\\

---

## 2.7 Consideraciones Técnicas

### Seguridad
- **MVP:** Nombre de usuario (sin login real, en Fase 2 JWT + roles)
- **Validación:** Zod/Pydantic (server-side mandatory)
- **SQL Injection:** ORM (Prisma/SQLAlchemy) previene
- **CSRF:** CSRF tokens en formularios (Express + helmet)
- **HTTPS:** Forzado en producción (AWS ALB)
- **Secretos:** Variables de entorno (.env, no en código)
- **Auditoría:** Cada acción loggeada (usuario, timestamp, cambios)

### Escalabilidad
- **BD:** Connection pooling (pg, SQLAlchemy)
- **Caché:** Redis (Fase 2+) para parámetros inmutables
- **Async:** Node Promises / Python async-await
- **Concurrencia:** Transactions SQL ACID para cálculos paralelos
- **Storage:** S3 con lifecycle policies para Excel viejo
- **CDN:** CloudFront (Fase 2+) para descarga Excel
- **Logs:** CloudWatch / ELK centralizados

### Mantenibilidad
- **Estructura:** Services (cálculos) → Controllers (HTTP) → Models (BD)
- **Testing:** Unit tests fórmulas, Integration tests E2E
- **Documentación:** OpenAPI Swagger auto-generada
- **Versionado:** Semver (1.0.0), changesets
- **Migraciones BD:** Automáticas con ORM

### Performance
- **Cálculos:** Backend (nunca client-side, consistency)
- **Excel:** Streaming si > 100MB (Fase 2+)
- **Paginación:** 50 items por página por defecto
- **Índices BD:**
  \\\
  CREATE INDEX idx_projects_client ON projects(client_name);
  CREATE INDEX idx_versions_project ON project_versions(project_id);
  CREATE INDEX idx_audit_user ON audit_log(user_name, timestamp DESC);
  \\\

---
