# ESPECIFICACIÓN TÉCNICA COMPLETA
## Sistema de Cotización + ERP para Macrotúneles Agrícolas

**Versión:** 1.0  
**Fecha:** 2026-11-18  
**Estado:** Documento Base - MVP  

---

# SECCIÓN 1: PRD (ESPECIFICACIÓN DE REQUISITOS)

## 1.1 Objetivo de Negocio

Desarrollar una solución web integrada que automatice el proceso de cotización de macrotúneles agrícolas y proporcione gestión centralizada de proyectos (ERP).

La solución permitirá a vendedores generar cotizaciones complejas mediante un formulario simple (9 parámetros), calcular automáticamente 450+ fórmulas de ingeniería, generar reportes en Excel y almacenar versiones de proyectos en base de datos para auditoría y seguimiento.

**Objetivo específico:** Reducir tiempo de cotización de 2-4 horas (manual en Excel) a 15-20 minutos (automatizado), minimizar errores de cálculo y centralizar trazabilidad de proyectos.

---

## 1.2 Features MVP vs Futuro

| Feature | MVP | Fase 2 | Fase 3 |
|---------|-----|--------|--------|
| **Formulario cotización (9 parámetros)** | ✅ | - | - |
| **Cálculos automáticos (450+ fórmulas)** | ✅ | - | - |
| **Generación Excel automático** | ✅ | ✅ | ✅ |
| **Almacenamiento proyectos/versiones** | ✅ | ✅ | ✅ |
| **Visualización lista de cotizaciones** | ✅ | ✅ | ✅ |
| **Validaciones de negocio** | ✅ | ✅ | ✅ |
| **Sistema de Login/Usuarios** | ❌ | ✅ | ✅ |
| **Reportes avanzados (filtros, gráficos)** | ❌ | ✅ | ✅ |
| **Auditoría granular por usuario** | ❌ | ✅ | ✅ |
| **Configurador 3D interactivo** | ❌ | ❌ | ✅ |
| **Integración CRM (Salesforce)** | ❌ | ❌ | ✅ |
| **Gestión de precios/costos dinámicos** | ❌ | ✅ | ✅ |

---

## 1.3 Casos de Uso Principales

### CU-001: Generar Cotización Automática
**Actor:** Vendedor  
**Precondición:** Vendedor autenticado  
**Flujo:**
1. Vendedor accede a formulario de cotización
2. Rellena 9 parámetros (ancho, largo, altura, tipo plástico, etc)
3. Sistema valida parámetros
4. Sistema ejecuta 450+ fórmulas en backend
5. Sistema calcula 13 componentes modulares
6. Sistema muestra resultado (precio total, desglose, especificaciones)
7. Vendedor descarga Excel con cotización
8. Sistema almacena proyecto en BD (histórico)

**Resultado:** Cotización en Excel lista para enviar al cliente

---

### CU-002: Crear Nueva Versión de Proyecto
**Actor:** Vendedor  
**Precondición:** Proyecto existente  
**Flujo:**
1. Vendedor abre proyecto anterior
2. Selecciona "Nueva versión"
3. Modifica parámetros
4. Sistema recalcula
5. Sistema guarda como versión nueva (mantiene anterior)
6. Vendedor compara versiones (lado a lado)

**Resultado:** Histórico de versiones conservado, trazabilidad completa

---

### CU-003: Consultar Proyectos y Versiones
**Actor:** Vendedor / Admin  
**Precondición:** Proyectos existentes  
**Flujo:**
1. Usuario abre sección "Proyectos"
2. Ve tabla con todos los proyectos (cliente, fecha, estado, versión)
3. Filtra por cliente (opcional)
4. Expande proyecto → ve todas sus versiones
5. Descarga Excel de cualquier versión
6. Ve datos adjuntos (cliente, contacto, notas)

**Resultado:** Acceso rápido al histórico, trazabilidad de cambios

---

### CU-004: Validar Cotización Antes de Enviar
**Actor:** Vendedor  
**Precondición:** Cotización generada  
**Flujo:**
1. Sistema valida automáticamente:
   - Rango de parámetros válidos
   - Combinaciones permitidas
   - Límites de cantidad de componentes
2. Si hay error → muestra advertencia específica
3. Si es válido → permite descargar/guardar
4. Sistema registra validación en BD (auditoría)

**Resultado:** Solo cotizaciones válidas se envían, reducción de errores

---

### CU-005: Generar Reporte de Cotizaciones (Fase 2)
**Actor:** Admin  
**Precondición:** Cotizaciones guardadas  
**Flujo:**
1. Admin abre sección "Reportes"
2. Selecciona filtros (rango fechas, cliente, estado, vendedor)
3. Sistema genera tabla con:
   - Cliente, fecha, vendedor, versiones, estado
   - Valor total, margen, estado (enviada/aceptada/rechazada)
4. Admin exporta a CSV/PDF
5. Sistema registra exportación (auditoría)

**Resultado:** Visibilidad de pipeline de ventas

---

### CU-006: Auditoría de Cambios
**Actor:** Admin  
**Precondición:** Proyectos existentes  
**Flujo:**
1. Admin abre "Log de auditoría"
2. Ve registro de:
   - Qué usuario modificó qué cotización
   - Cuándo
   - Qué parámetros cambiaron
   - Comparativa antes/después
3. Filtra por usuario, proyecto, fecha

**Resultado:** Trazabilidad completa para compliance

---

## 1.4 Criterios de Éxito

| Criterio | Métrica | MVP |
|----------|---------|-----|
| **Tiempo de cotización** | < 20 min (vs 2-4 horas manual) | ✅ |
| **Precisión de cálculos** | 100% vs Excel estándar | ✅ |
| **Disponibilidad** | 99.5% uptime | ✅ |
| **Usabilidad** | NPS > 8/10, vendedores sin capacitación | ✅ |
| **Performance** | Respuesta formulario < 2s, generación Excel < 5s | ✅ |
| **Confiabilidad datos** | Backups automáticos, 0 pérdida datos | ✅ |
| **Escalabilidad** | Soportar 10 usuarios sin degradación | ✅ |

---

## 1.5 Restricciones y Supuestos

### Restricciones
- **Usuarios activos:** 3 vendedores + 1 admin (max 10 usuarios total)
- **Concurrencia:** Máx 5 cotizaciones simultáneas en MVP
- **Almacenamiento:** 50GB suficiente para MVP (histórico indefinido)
- **Navegador:** Chrome/Firefox/Edge, versiones últimas 2 años
- **Infraestructura MVP:** Docker local + AWS después
- **Presupuesto:** Optimizar para startup
- **Tiempo:** 8-10 semanas MVP

### Supuestos
- Excel actual es 100% funcional y correctos todos cálculos
- Parámetros de entrada (9) NO cambiarán en MVP
- Componentes modulares (13) NO cambiarán en MVP
- Validaciones de negocio están documentadas en Excel
- Base de datos PostgreSQL suficiente para escala
- Equipo disponible: 1 Fullstack + 1 Frontend (8h cada uno)

---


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


# SECCIÓN 3: PLAN DE IMPLEMENTACIÓN

## 3.1 Resumen Ejecutivo - Timeline MVP

| Fase | Duración | Inicio | Fin | Deliverables |
|------|----------|--------|-----|---------------|
| **MVP (Fase 1)** | 8-10 semanas | Semana 1 | Semana 10 | Cotización automática + ERP básico |
| **Fase 2** | 6-8 semanas | Semana 11 | Semana 18 | Reportes + Login + Auditoría granular |
| **Fase 3** | 10-12 semanas | Semana 19 | Semana 30 | Configurador 3D + Integraciones |

---

## 3.2 Fase 1: MVP (8-10 Semanas)

### 3.2.1 Desglose por Sprint (2 semanas c/u = 5 sprints)

#### **Sprint 1-2: Setup Infraestructura + Backend Base (Semanas 1-4)**

**Objetivo:** Base de datos, cálculos, API funcionando

**Equipo:** 1 Backend + 1 Frontend (paralelo)

**Tareas Backend:**
- [ ] Setup Docker + Docker Compose (PostgreSQL 14)
- [ ] Inicializar proyecto Node/Python
- [ ] Crear esquema BD (8 tablas)
- [ ] Setup ORM (Prisma/SQLAlchemy)
- [ ] Scaffolding API base (Express/FastAPI)
- [ ] Implementar Service: CalcEngine (parsear 450+ fórmulas de Excel)
- [ ] Implementar Service: ProjectManager (CRUD)
- [ ] Implementar Service: Validation (reglas negocio)
- [ ] Unit tests para CalcEngine (mínimo 20 test cases)
- [ ] Integration tests (calcular + guardar + recuperar)
- [ ] Documentación API (Swagger)

**Tareas Frontend:**
- [ ] Setup React + TypeScript
- [ ] Scaffolding componentes base
- [ ] Formulario cotización (inputs, validaciones básicas)
- [ ] Layout responsive (Tailwind)
- [ ] Integración API (fetch/axios)

**Criterios de Aceptación:**
- Fórmulas extraídas de Excel validadas 100% vs original
- API responde en < 2s para cálculos
- 15 test cases pasando (backend)
- Formulario renderiza sin errores

**Riesgo:** Extracción de 450+ fórmulas puede ser tedioso → **Mitigación:** Usar parseo automático Excel (xlwings/openpyxl) si es posible

---

#### **Sprint 3-4: Cálculos + Excel + Frontend Completo (Semanas 5-8)**

**Objetivo:** Cotización end-to-end: form → cálculos → Excel → BD

**Equipo:** 1 Backend + 1 Frontend (paralelo)

**Tareas Backend:**
- [ ] Implementar Service: ExcelGenerator (crear Excel desde cálculos)
- [ ] Implementar endpoint POST /quotes/calculate completo
- [ ] Implementar almacenamiento Excel (filesystem MVP, S3 ready)
- [ ] AuditLogger: registrar cada acción
- [ ] Validaciones de negocio (validation_rules table)
- [ ] Error handling + mensajes específicos
- [ ] Rate limiting / throttling
- [ ] Tests de carga (100 cotizaciones simultáneas)

**Tareas Frontend:**
- [ ] Componente Results (mostrar resumen, desglose componentes)
- [ ] Botón descargar Excel
- [ ] Flujo completo: form → submit → results → download
- [ ] Manejo errores (mostrar validaciones)
- [ ] UX/UI polish (colores, responsive, accesibilidad A11y)
- [ ] E2E tests (Cypress/Playwright): flow completo

**Criterios de Aceptación:**
- Cotización generada en < 20 min (manual → 15-20s automático)
- Excel idéntico a versión manual (100% fidelidad)
- Precisión cálculos: ±0.01 vs original
- Usabilidad: NPS > 7/10 (1 testeo con vendedor real)

**Riesgo:** Excel complexity puede llevar errores → **Mitigación:** Comparar línea por línea Excel original vs generado

---

#### **Sprint 5: ERP Base + Cierre MVP (Semanas 9-10)**

**Objetivo:** Proyectos, versiones, lista, descargas

**Equipo:** 1 Backend + 1 Frontend

**Tareas Backend:**
- [ ] Endpoints GET /projects, POST /projects, GET /projects/:id
- [ ] Versioning logic (project_versions table)
- [ ] Endpoint para crear nueva versión
- [ ] Soft delete (status = cancelled vs hard delete)
- [ ] Migraciones BD finales

**Tareas Frontend:**
- [ ] Componente ProjectList (tabla con filtros básicos)
- [ ] Componente ProjectDetail (expandir para ver versiones)
- [ ] Botón "Nueva versión" (abre form con parámetros anteriores pre-filled)
- [ ] Botón "Descargar Excel" de cualquier versión
- [ ] UX: navegación entre cotizaciones previas ↔ nueva

**Tareas Generales:**
- [ ] Documentación README (cómo correr local)
- [ ] Checklist de QA manual (10 test cases)
- [ ] Capacitación vendedores (30 min webinar)

**Criterios de Aceptación:**
- MVP funcional end-to-end
- 0 bugs críticos (severity 1)
- Documentación completa
- Equipo puede mantener sin ARCHITECT

---

### 3.2.2 Estimación de Esfuerzo MVP

| Componente | Backend (h) | Frontend (h) | Total (h) | Semanas |
|-----------|-------------|-------------|----------|---------|
| Infraestructura | 40 | 20 | 60 | 1.5 |
| Cálculos (CalcEngine) | 60 | - | 60 | 1.5 |
| Excel Generator | 40 | - | 40 | 1 |
| Proyectos/Versiones | 50 | 40 | 90 | 2.25 |
| Frontend Completo | - | 60 | 60 | 1.5 |
| Testing (unit + E2E) | 40 | 30 | 70 | 1.75 |
| Documentación + Deploy | 30 | 20 | 50 | 1.25 |
| **TOTAL** | **260** | **170** | **430** | **10 semanas** |

**Asignación:** 1 Backend Dev (260h ÷ 40h/semana = 6.5 semanas) + 1 Frontend Dev (170h = 4.25 semanas) + overlap = **8-10 semanas realistas** con reuniones + buffers

---

### 3.2.3 Dependencias Entre Tasks

\\\
Sprint 1-2: Setup
  ├─→ BD schema (bloqueador)
  └─→ CalcEngine (bloqueador)
        └─→ Sprint 3: ExcelGenerator (bloqueador)
              └─→ Sprint 3-4: Frontend Results
                    └─→ Sprint 5: Proyectos/Versiones
                          └─→ Sprint 5: MVP LISTO
\\\

---

## 3.3 Fase 2: Reportes + Login + Auditoría (Semanas 11-18, 6-8 semanas)

**Objetivo:** Funcionalidades empresariales, control de acceso, visibilidad ejecutiva

**Scope:**

| Feature | Detalle | Prioridad |
|---------|---------|-----------|
| **Login + JWT** | Usuarios con roles (Vendedor, Admin) | P0 |
| **Auditoría granular** | Log de cada cambio (antes/después) | P0 |
| **Reportes** | Tabla filtrable (cliente, fecha, vendedor, estado) | P1 |
| **Exportación CSV/PDF** | Reporte a Excel/PDF | P1 |
| **Dashboard** | KPIs: cotizaciones/mes, valor pipeline, conversión | P2 |
| **Gestión de precios** | Tabla de unit_prices editable | P2 |

**Estimación:** 150h Backend + 120h Frontend = 270h ≈ 6-8 semanas

**Dependencias:** MVP MVP LISTO

---

## 3.4 Fase 3: Configurador 3D + Integraciones (Semanas 19-30, 10-12 semanas)

**Objetivo:** Diferenciación, automatización vendedor

**Scope:**

| Feature | Detalle | Tech | Prioridad |
|---------|---------|------|-----------|
| **Configurador 3D** | Visualizar macrotúnel en 3D con parámetros | Three.js / Babylon.js | P0 |
| **CRM Sync** | Enviar cotización → Salesforce lead | Salesforce API | P1 |
| **Email** | Genera cotización + envía por email a cliente | SendGrid/AWS SES | P2 |
| **Móvil** | App React Native (MVP web first) | React Native | P3 |

**Estimación:** 300h (especialista 3D) + 150h (integraciones) = 450h ≈ 10-12 semanas

**Dependencias:** Fase 2 completa

---

## 3.5 Riesgos y Mitigaciones

### Riesgo 1: Complejidad de Fórmulas (450+)
**Probabilidad:** ALTA  
**Impacto:** Retrasos Sprint 1-2, bugs en cálculos  
**Mitigación:**
- Usar parseo automático Excel (xlwings para Node/Python)
- Dividir por grupos: arcos (10 fórmulas) → patas (8) → etc
- Comparar salidas diarias vs Excel original
- Unit test por grupo de fórmula

**Dueño:** Backend Lead

---

### Riesgo 2: Cambios en Requisitos Mid-Sprint
**Probabilidad:** MEDIA  
**Impacto:** Retrasos,Scope creep  
**Mitigación:**
- Requisitos LOCKED hasta fin Sprint 2
- Fase 2 es "wish list" (no bloqueador MVP)
- Reunión semanal con stakeholders (15 min)

**Dueño:** Product Owner

---

### Riesgo 3: Performance BD bajo carga (100+ usuarios fase 2+)
**Probabilidad:** MEDIA  
**Impacto:** Lentitud queries, timeouts  
**Mitigación:**
- Índices desde Sprint 1 (no afterthought)
- Load testing en Sprint 4 (100 cálculos paralelos)
- Connection pooling + query optimization
- Caché Redis (Fase 2+)

**Dueño:** Backend Lead

---

### Riesgo 4: Excel generation reliability (edge cases)
**Probabilidad:** MEDIA  
**Impacto:** Excel corruptos, incompatibilidad Office  
**Mitigación:**
- Usar librería estable (exceljs/openpyxl)
- Test con Excel 2016, 2019, 365, LibreOffice
- Validar XML generado
- Rollback a template si falla generation

**Dueño:** Backend Lead

---

### Riesgo 5: Rotación equipo (startup)
**Probabilidad:** BAJA  
**Impacto:** Retrasos, pérdida contexto  
**Mitigación:**
- Documentación agresiva (README, API docs, decisiones arquitectónicas)
- Pair programming Sprint 1-2
- Capacitación a "backup" Backend + Frontend

**Dueño:** Tech Lead

---

## 3.6 Hitos de Entrega (Gate Review)

| Semana | Hito | Criterio de Aceptación |
|--------|------|------------------------|
| 2 | Infra Ready | Docker, BD, API base, Swagger docs |
| 4 | Cálculos Ready | 100% fórmulas, 20 unit tests, < 2s response |
| 6 | Excel Ready | Generación + almacenamiento funcionando |
| 8 | Frontend Ready | UI completa, E2E tests pasando |
| 10 | MVP Go-Live | 0 P1 bugs, documentación, capacitación |
| 18 | Fase 2 Ready | Login, reportes, auditoría |
| 30 | Fase 3 Ready | 3D + CRM |

---


# SECCIÓN 4: ESPECIFICACIÓN DEL EXCEL → CÓDIGO

## 4.1 Parámetros de Entrada (9 Parámetros)

### Tabla: Entrada Usuario

| # | Nombre Parámetro | Tipo | Rango/Valores | Validación | Unidad | Crítico |
|---|------------------|------|----------------|-----------|--------|---------|
| 1 | **Ancho** | Decimal | 2.0 - 15.0 | Mín: 2, Máx: 15 | metros | ✅ |
| 2 | **Largo** | Decimal | 10.0 - 200.0 | Mín: 10, Máx: 200 | metros | ✅ |
| 3 | **Altura** | Decimal | 2.0 - 5.0 | Mín: 2, Máx: 5 | metros | ✅ |
| 4 | **Tipo Plástico** | Enum | 200 / 400 / 600 | Lista cerrada | - | ✅ |
| 5 | **Tipo Estructura** | Enum | Galvanizado / Pintado | Lista cerrada | - | ✅ |
| 6 | **Espaciado Arcos** | Decimal | 1.5 - 2.5 | Mín: 1.5, Máx: 2.5 | metros | ✅ |
| 7 | **Puntales Extra** | Int | 0 - 5 | Mín: 0, Máx: 5 | cantidad | ❌ |
| 8 | **Profundidad Estacas** | Decimal | 0.5 - 1.5 | Mín: 0.5, Máx: 1.5 | metros | ✅ |
| 9 | **Extras** | Enum | Ninguno / Ventilación / Puertas / Combo | Lista cerrada | - | ❌ |

### Validaciones Adicionales

```json
{
  "rules": [
    {
      "name": "altura_vs_espaciado",
      "condition": "if height > 4.0 then arcs_spacing must be <= 2.0",
      "error": "Altura muy grande requiere espaciado menor"
    },
    {
      "name": "combo_disallowed",
      "condition": "frame_type == 'Pintado' AND extras == 'Puertas' → NOT ALLOWED",
      "error": "Estructura pintada no compatible con puertas (usar galvanizado)"
    },
    {
      "name": "plastic_thickness_vs_width",
      "condition": "if width > 12 then plastic_type must be >= 400micron",
      "error": "Ancho grande requiere plástico más grueso"
    }
  ]
}
```

---

## 4.2 Componentes Modulares (13 Componentes)

### Tabla: Desglose de Componentes

| # | Componente | Código | Descripción | Fórmula Cantidad | Unidad | Unit Price | Ajustes |
|----|-----------|--------|-----------|-------------|--------|-------------|---------|
| **1** | **Arcos** | ARC | Estructura curva principal | qty = ⌈length ÷ spacing⌉ + 1 | metros lineales | $125/m | Vol.desc |
| **2** | **Patas** | LEG | Soportes verticales | qty = arcos × 2 | metros lineales | $45/m | - |
| **3** | **Estacas** | STK | Anclaje al suelo | qty = arcos × 2 × 3 (rows) | unidades | $12 c/u | Profund. |
| **4** | **Puntales Longitudinales** | PUN-L | Refuerzo horizontal (largo) | qty = (arcos - 1) × 2 + extra | metros lineales | $35/m | - |
| **5** | **Puntales Transversales** | PUN-T | Refuerzo horizontal (ancho) | qty = arcos × 2 | metros lineales | $35/m | - |
| **6** | **Plástico** | PLA | Cubierta principal | qty = 2×(arc_surface) + 2×(extremos) | m² | $8-15 (tipo) | Tipo/waste |
| **7** | **Clips Plástico** | CLIP | Fijación plástico a estructura | qty = perimeter ÷ 0.2 | unidades | $0.50 c/u | - |
| **8** | **Tornillería** | BOLT | Tornillos, tuercas, arandelas | qty = qty_joints × 4 | kits | $25 c/kit | - |
| **9** | **Adhesivos** | ADH | Sellantes, adhesivos | qty = area_m2 ÷ 50 | tubos | $8 c/tubo | - |
| **10** | **Ventilación** | VENT | Kit ventilación (si aplica) | qty = 1 (yes/no) | unidades | $400 | Conditional |
| **11** | **Puertas** | DOOR | Puertas acceso (si aplica) | qty = 1 (yes/no) | unidades | $600 | Conditional |
| **12** | **Mano de Obra (Instalación)** | MOL | Horas instalación | qty = area_m2 ÷ 100 | horas | $50/h | - |
| **13** | **Transporte** | TRN | Envío/logística | qty = 1 | flete | $300-800 | Vol.desc |

Precios indicativos, mantener en table unit_prices (BD)

---

## 4.3 Lógica de Cálculo Detallada

### 4.3.1 Grupo 1: Cálculos Geométricos

```javascript
// Basados en parámetros de entrada
const inputs = {
  width_m,      // 1
  length_m,     // 2
  height_m,     // 3
  plastic_type, // 4
  frame_type,   // 5
  arcs_spacing_m, // 6
  puntals_extra_qty, // 7
  stakes_depth_m, // 8
  extras        // 9
};

// CÁLCULOS GEOMÉTRICOS
const geometry = {
  // Número de arcos (estructuras)
  num_arcos: Math.ceil(length_m / arcs_spacing_m) + 1,
  
  // Longitud de cada arco (semi-círculo aproximado)
  arc_length_m: (Math.PI * width_m) / 2,
  
  // Área superficie cubierta
  area_covered_m2: (Math.PI * width_m * length_m) / 2 + (width_m * 2), // 2 extremos rectangulares
  
  // Perímetro base
  perimeter_m: (2 * height_m) + width_m,
  
  // Número de puntos de anclaje
  num_anchors: num_arcos * 2 * 3 // 3 filas de estacas por lado
};
```

---

### 4.3.2 Grupo 2: Componente ARCOS

```javascript
const arcos_calc = {
  // Fórmula 1: Cantidad de arcos
  quantity: geometry.num_arcos,
  
  // Fórmula 2: Metros lineales acero por arco
  material_m_per_arc: geometry.arc_length_m,
  
  // Fórmula 3: Total material
  total_material_m: geometry.arc_length_m * geometry.num_arcos,
  
  // Fórmula 4: Unit price (con descuento volumen)
  unit_price: calculateVolumeDiscount(
    base_price: 125, // $/m
    volume: total_material_m,
    thresholds: [
      {min: 0, max: 100, discount: 0},
      {min: 100, max: 500, discount: 0.05},
      {min: 500, max: 1000, discount: 0.10},
      {min: 1000, discount: 0.15}
    ]
  ),
  
  // Fórmula 5: Precio total
  total_price: total_material_m * unit_price,
  
  // Fórmula 6: Ajuste por tipo estructura
  frame_adjustment: frame_type === 'Galvanizado' ? 0 : 50, // $50 extra pintado
  
  // Fórmula 7: Precio final componente
  final_price: total_price + frame_adjustment
};
```

---

### 4.3.3 Grupo 3: Componente ESTACAS

```javascript
const estacas_calc = {
  // Fórmula 8: Cantidad de estacas
  quantity: geometry.num_anchors, // num_arcos × 2 × 3
  
  // Fórmula 9: Peso por estaca (aproximado)
  weight_per_stake_kg: 2.5,
  
  // Fórmula 10: Ajuste profundidad
  depth_adjustment: (stakes_depth_m - 0.5) * 1.2, // ×1.2 factor
  
  // Fórmula 11: Peso total
  total_weight_kg: quantity * weight_per_stake_kg * (1 + depth_adjustment),
  
  // Fórmula 12: Unit price
  unit_price_per_stake: 12, // $ por estaca
  
  // Fórmula 13: Precio total
  total_price: quantity * unit_price_per_stake
};
```

---

### 4.3.4 Grupo 4: Componente PLÁSTICO

```javascript
const plastico_calc = {
  // Fórmula 14: Área exacta cubierta
  area_covered_m2: geometry.area_covered_m2,
  
  // Fórmula 15: Factor de desperdicio por tipo
  waste_factors: {
    '200micron': 1.15, // +15% sobrante
    '400micron': 1.12, // +12%
    '600micron': 1.10  // +10% (más fácil trabajar)
  },
  
  // Fórmula 16: M2 con desperdicio
  area_with_waste_m2: area_covered_m2 * waste_factors[plastic_type],
  
  // Fórmula 17: Unit price por tipo
  unit_prices: {
    '200micron': 8.0,   // $/m2
    '400micron': 11.5,  // $/m2
    '600micron': 15.0   // $/m2
  },
  
  // Fórmula 18: Precio total
  total_price: area_with_waste_m2 * unit_prices[plastic_type],
  
  // Fórmula 19: Ajuste por volumen
  volume_discount: calculateVolumeDiscount(
    base_price: total_price,
    volume: area_with_waste_m2,
    thresholds: [
      {min: 0, max: 500, discount: 0},
      {min: 500, max: 1500, discount: 0.08},
      {min: 1500, discount: 0.12}
    ]
  ),
  
  // Fórmula 20: Precio final
  final_price: total_price * (1 - volume_discount)
};
```

---

### 4.3.5 Grupo 5: Componentes PUNTALES (Longitudinales + Transversales)

```javascript
const puntales_calc = {
  // Fórmula 21: Puntales longitudinales (a lo largo del túnel)
  puntales_long_qty: (geometry.num_arcos - 1) * 2 + puntals_extra_qty,
  puntales_long_length_m: length_m - 0.1, // -0.1 m por anclaje
  puntales_long_total_m: puntales_long_qty * puntales_long_length_m,
  
  // Fórmula 22: Puntales transversales (ancho)
  puntales_trans_qty: geometry.num_arcos * 2,
  puntales_trans_length_m: width_m - 0.1,
  puntales_trans_total_m: puntales_trans_qty * puntales_trans_length_m,
  
  // Fórmula 23: Total material puntales
  total_puntales_m: puntales_long_total_m + puntales_trans_total_m,
  
  // Fórmula 24: Unit price
  unit_price: 35, // $/m
  
  // Fórmula 25: Precio total
  total_price: total_puntales_m * unit_price
};
```

---

### 4.3.6 Grupo 6: Componentes EXTRAS (Condicionales)

```javascript
const extras_calc = {
  ventilacion: {
    enabled: extras.includes('Ventilacion') || extras === 'Combo',
    quantity: enabled ? 1 : 0,
    unit_price: 400, // $ por kit
    total_price: enabled ? 400 : 0
  },
  
  puertas: {
    enabled: extras.includes('Puertas') || extras === 'Combo',
    allowed: frame_type !== 'Pintado', // Validación
    quantity: enabled && allowed ? 1 : 0,
    unit_price: 600, // $ por puerta
    total_price: (enabled && allowed) ? 600 : 0,
    error: enabled && !allowed ? 'Puertas requieren estructura galvanizada' : null
  }
};
```

---

### 4.3.7 Grupo 7: TOTALES Y AJUSTES

```javascript
const totals = {
  // Fórmula 26-37: Suma de componentes
  subtotal_sin_mano_obra: 
    arcos_calc.final_price +
    estacas_calc.total_price +
    plastico_calc.final_price +
    puntales_calc.total_price +
    // ... 8 componentes más (clips, tornillería, adhesivos, etc)
    extras_calc.ventilacion.total_price +
    extras_calc.puertas.total_price,
  
  // Fórmula 38: Mano de obra (opcional, puede estar incluida)
  mano_obra_horas: geometry.area_covered_m2 / 100, // 1 hora cada 100 m2
  mano_obra_unit_price: 50, // $/hora
  mano_obra_total: mano_obra_horas * mano_obra_unit_price,
  
  // Fórmula 39: Transporte
  transporte_base: 300,
  transporte_descuento_volumen: calculateVolumeDiscount(
    base_price: transporte_base,
    volume: area_with_waste_m2,
    thresholds: [
      {min: 0, max: 1000, discount: 0},
      {min: 1000, max: 2000, discount: 50},
      {min: 2000, discount: 100}
    ]
  ),
  transporte_total: transporte_base - transporte_descuento_volumen,
  
  // Fórmula 40: Margen empresa (configurable)
  margen_porcentaje: 0.25, // 25%
  margen_absoluto: subtotal_sin_mano_obra * margen_porcentaje,
  
  // Fórmula 41: PRECIO FINAL
  precio_final: subtotal_sin_mano_obra + mano_obra_total + transporte_total + margen_absoluto
};
```

---

## 4.4 Output Esperado

### Vista Resumen (en Pantalla)

```
╔════════════════════════════════════════════════╗
║          COTIZACIÓN - RESUMEN EJECUTIVO       ║
╠════════════════════════════════════════════════╣
║                                                ║
║  Cliente: AgriCorp SA                          ║
║  Fecha: 2026-11-18                            ║
║  Generado por: Juan (Vendedor)                 ║
║                                                ║
║  ─────────────────────────────────────────    ║
║  PARÁMETROS:                                   ║
║  • Ancho: 10.5 m                               ║
║  • Largo: 50 m                                 ║
║  • Altura: 3.2 m                               ║
║  • Plástico: 400 micrones                      ║
║  • Estructura: Galvanizado                     ║
║  ─────────────────────────────────────────    ║
║                                                ║
║  DESGLOSE DE COMPONENTES:                      ║
║  ┌────────────────────────────────────────┐  ║
║  │ Arcos           26 × $125/m    $3,263    │  ║
║  │ Patas           52 × $45/m     $2,355    │  ║
║  │ Estacas        156 × $12 c/u   $1,872    │  ║
║  │ Puntales      95.2m × $35/m    $3,332    │  ║
║  │ Plástico      650m2 × $11.5    $7,475    │  ║
║  │ Clips, Tornill, Adh.            $580    │  ║
║  │ Ventilación (Kit)                $400    │  ║
║  │ Mano de Obra (32h × $50)       $1,600    │  ║
║  │ Transporte                       $250    │  ║
║  ├────────────────────────────────────────┤  ║
║  │ SUBTOTAL                      $21,127    │  ║
║  │ Margen (25%)                   $5,282    │  ║
║  ╠════════════════════════════════════════╣  ║
║  │ TOTAL COTIZACIÓN              $26,409    │  ║
║  └────────────────────────────────────────┘  ║
║                                                ║
║  ✓ Validaciones: TODO CORRECTO                ║
║  ⬇ [Descargar Excel] [Nueva Cotización]       ║
║                                                ║
╚════════════════════════════════════════════════╝
```

---

## 4.5 Mapeo Excel → Base de Datos

### Flujo de Persistencia

```
Excel Original (Entrada del Usuario)
   ↓
   └─→ Lee 9 parámetros de celdas específicas (D5, D6, D7, etc)
   ↓
Backend Service: parseExcelInput()
   ↓
   └─→ Valida rangos + reglas de negocio
   ↓
Backend Service: calculateQuote()
   ↓
   └─→ Ejecuta 450+ fórmulas en memoria
   ↓
BD Insertion (Transacción ACID):
   ├─→ INSERT project (si es nueva)
   ├─→ INSERT project_version
   │      └─→ Genera UUID + version_number
   │
   ├─→ INSERT quote_parameters (9 registros)
   │      └─→ (version_id, 'width_m', 10.5)
   │      └─→ (version_id, 'length_m', 50)
   │      └─→ ...
   │
   ├─→ INSERT component_calculations (13 registros)
   │      └─→ (version_id, 'Arcos', 26, 125.5, 3263.0, {...})
   │      └─→ (version_id, 'Patas', 52, 45.3, 2355.6, {...})
   │      └─→ ...
   │
   ├─→ INSERT calculations_log (450+ registros)
   │      └─→ (version_id, 'arcos_calcs', 'arc_length_m', {...}, 165.3)
   │      └─→ (version_id, 'arcos_calcs', 'total_material_m', {...}, 4294.0)
   │      └─→ ...
   │
   ├─→ COMMIT si todo OK
   └─→ ROLLBACK si error
   ↓
Backend Service: generateExcel()
   ↓
   └─→ Lee datos de BD (project_version + components)
   ├─→ Crea workbook con 17 hojas
   ├─→ Hoja 1 (Cotización): Resumen, cliente, fecha, TOTAL
   ├─→ Hoja 2 (Parámetros): Tabla 9 inputs
   ├─→ Hojas 3-15: Desglose componentes (13 hojas)
   ├─→ Hoja 16 (Resumen): Tabla 13 componentes + subtotal + margen + TOTAL
   ├─→ Hoja 17 (Fórmulas): Documentación, versión, timestamp
   └─→ Serializa a bytes XLSX
   ↓
Almacenamiento:
   ├─→ File: /data/excels/cotizacion_agricorp_v1_20261118.xlsx
   ├─→ BD: INSERT excel_files (version_id, file_name, file_size, file_path)
   └─→ URL: /api/files/download/uuid-excel-file
   ↓
Response HTTP:
   {
     "versionId": "uuid-xxx",
     "totalPrice": 26409.00,
     "components": [...],
     "excelDownloadUrl": "/api/files/download/abc123",
     "validations": { "passed": true }
   }
   ↓
Frontend:
   ├─→ Renderiza resumen visual
   ├─→ Botón "Descargar Excel" → GET /api/files/download/abc123 → guardar archivo
   ├─→ Botón "Nueva Versión" → Pre-llena form con parámetros anteriores
   └─→ Botón "Nueva Cotización" → Form limpio
```

---

## 4.6 Tabla de Referencia Rápida: Parámetro → Fórmula → Componente

```
INPUT              FÓRMULAS               COMPONENTE         OUTPUT
─────              ────────               ──────────         ──────
width_m      →  arc_length_m          →  Arcos          → qty, price
             →  area_covered_m2       →  Plástico       → qty, price
             →  perimeter             →  Clips          → qty, price

length_m     →  num_arcos             →  Arcos          → qty
             →  puntales_long         →  Puntales-L     → qty, price
             →  area_covered_m2       →  Plástico       → qty, price

height_m     →  perimeter             →  Tornillería    → qty, price
             →  arcs_spacing_valid?   →  Validación     → error?

plastic_type →  waste_factors         →  Plástico       → qty adj, price
             →  unit_price            →  Plástico       → price

... y así cada parámetro mapea a N fórmulas → M componentes
```

---

## 4.7 Validaciones de Negocio (Business Rules Engine)

### Implementación en BD

```sql
-- Tabla validation_rules
INSERT INTO validation_rules VALUES
('range-width', 'parameter_range', 
 '{"param": "width_m", "min": 2.0, "max": 15.0}',
 'El ancho debe estar entre 2 y 15 metros'),

('range-length', 'parameter_range',
 '{"param": "length_m", "min": 10.0, "max": 200.0}',
 'El largo debe estar entre 10 y 200 metros'),

('height-spacing-combo', 'combo_check',
 '{"condition": "height > 4.0 AND arcs_spacing <= 2.0"}',
 'Altura > 4m requiere espaciado <= 2m'),

('painted-no-doors', 'combo_check',
 '{"condition": "frame_type = ''Pintado'' AND extras CONTAINS ''Puertas''"}',
 'Estructura pintada no permite puertas (usar galvanizado)'),

('plastic-width-rule', 'combo_check',
 '{"condition": "width > 12 AND plastic_type < ''400micron''"}',
 'Ancho > 12m requiere plástico >= 400 micrones');
```

### Implementación en Código (Backend)

```javascript
// validationEngine.js
class ValidationEngine {
  constructor(rulesFromDB) {
    this.rules = rulesFromDB; // precarga desde BD
  }
  
  validateQuote(inputs, components) {
    const errors = [];
    const warnings = [];
    
    for (const rule of this.rules.filter(r => r.active)) {
      try {
        const result = this.evaluateRule(rule, inputs, components);
        if (!result.passed) {
          if (result.severity === 'error') errors.push(result.message);
          else warnings.push(result.message);
        }
      } catch (e) {
        console.error(`Rule ${rule.name} failed: ${e}`);
      }
    }
    
    return {
      passed: errors.length === 0,
      errors,
      warnings
    };
  }
  
  evaluateRule(rule, inputs, components) {
    // Evalúa condición JSON vs inputs
    // Ejemplo: {param: 'width', min: 2, max: 15}
    if (rule.type === 'parameter_range') {
      const val = inputs[rule.condition.param];
      const passed = val >= rule.condition.min && val <= rule.condition.max;
      return {passed, message: rule.message, severity: 'error'};
    }
    // ... más tipos de reglas
  }
}
```

---

## 4.8 Consideraciones Adicionales

### Casos Edge

| Caso | Comportamiento | Ejemplo |
|------|----------------|---------|
| **Parámetro fuera de rango** | Error, no calcula | width = 20m → "Máximo 15m" |
| **Combinación no permitida** | Warn + lista errores | Pintado + Puertas → error |
| **Precision decimal** | Redondear a 2 decimales (precio) | $26,408.999 → $26,409.00 |
| **División por cero** | Detectar, retornar 0 | Si arcs_spacing = 0 → error |
| **Componente sin precio** | Error, no guardar | Si unit_price = NULL → error |
| **Versión duplicada** | Versión nueva (incremento) | v1 → v2 (mismo proyecto) |

### Performance Expectations

| Operación | Target | Estrategia |
|-----------|--------|-----------|
| Validar entrada | < 100ms | Validación sync, BD rules precargadas |
| Ejecutar 450+ fórmulas | < 2s | In-memory, parallelizable por grupo |
| Generar Excel (17 hojas) | < 5s | Streaming, templates pre-hechos |
| Guardar en BD | < 1s | Transacción optimizada, índices |
| Listar 1000 proyectos | < 2s | Paginación, índices proyecto_id |

---

## 4.9 Checklist de Validación Excel → Código

Antes de cerrar MVP, validar:

- [ ] **Fórmulas:** 450+ fórmulas extraídas de Excel → código (100% fidelidad)
- [ ] **Componentes:** 13 componentes modulares implementados
- [ ] **Parámetros:** 9 inputs validados (rango + reglas)
- [ ] **Output:** Excel generado idéntico al template original
- [ ] **BD:** 8 tablas con estructura correcta + índices
- [ ] **API:** Endpoints devuelven JSON completo + correcto
- [ ] **Precision:** Decimales correctos (2 para precios, 4 para cálculos internos)
- [ ] **Performance:** Cálculos < 2s, Excel < 5s, BD < 1s
- [ ] **Testing:** Unit tests fórmulas + E2E cotización completa
- [ ] **Auditoría:** Cada acción loggeada en audit_log

---

## 4.10 Hoja de Ruta: Pasos Siguientes

1. **Extracción de Fórmulas** (Semana 1-2)
   - Parsear Excel automáticamente (xlwings/openpyxl)
   - Documentar 450+ fórmulas en CSV o JSON
   - Mapear a 13 componentes

2. **Implementación CalcEngine** (Semana 2-3)
   - Traducir fórmulas a JavaScript/Python
   - Validar línea por línea vs Excel
   - Crear unit tests (20+ cases)

3. **Integración BD + API** (Semana 3-4)
   - Crear tablas + indices
   - Endpoints CRUD
   - E2E test

4. **Excel Generation** (Semana 4-5)
   - Usar exceljs/openpyxl
   - 17 hojas con formatos
   - Validar con Office 365 + LibreOffice

5. **Frontend + ERP** (Semana 5-8)
   - Formulario + Results
   - Proyectos/versiones
   - UX/UI polish

6. **Testing + Deployment** (Semana 8-10)
   - QA manual (10 casos)
   - Deploy local Docker
   - Capacitación vendedores

---

