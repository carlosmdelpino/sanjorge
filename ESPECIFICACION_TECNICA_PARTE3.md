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
