# POC local: estado real

La aplicación permite crear proyectos, introducir datos y componentes de la
plantilla, calcular el total y guardar versiones con su Excel en PostgreSQL.
El archivo subido de nuevo es idéntico a `docs/tablaMacrotunel.xlsx`.

**Es una POC, no una herramienta validada para presupuestos comerciales.**
Usa las fórmulas, los precios y las demás configuraciones de la plantilla. Por
ahora solo permite la configuración original sin Top Berries; no gestiona
precios, todos los parámetros técnicos, estados, auditoría ni usuarios. D9
representa la superficie utilizada por el Excel para el ajuste de material y
se introduce explícitamente. D2 no controla los beneficios independientes
de plástico, cuerda y mallas. La plantilla contiene datos históricos: revisar
todo el libro antes de compartirlo.

El cálculo en pantalla utiliza LibreOffice. Se contrastaron dos escenarios con
Microsoft Excel, pero no se ha validado exhaustivamente toda la lógica.
LibreOffice y Excel difieren en las celdas J57 y J58, que usan BUSCARV
aproximado sobre una tabla sin ordenar; en las pruebas no afectaron al total.
El archivo descargado conserva la plantilla y sus fórmulas y necesita abrirse
en Excel para recalcularse. Los documentos previos de arquitectura y análisis
contienen afirmaciones aún no verificadas y no son especificaciones validadas.

Cada versión calculada permite descargar una propuesta Word basada en la
plantilla de macrotúnel. El borrador incluye los datos guardados, los
componentes seleccionados y el importe calculado de esa versión. La plantilla
conserva textos, imágenes, medidas y marcadores no personalizados, por lo que
requiere revisión técnica y comercial antes de enviarse. No es un contrato y
no determina impuestos, transporte, montaje ni condiciones comerciales.
Para versiones calculadas antes de esta función se genera al descargarla por
primera vez; las versiones sin cálculo no tienen propuesta.

## Ejecutar

Con Docker Desktop iniciado, desde esta carpeta:

```powershell
docker compose up -d --build
```

Abrir http://localhost:5173. Los datos se guardan en un volumen de PostgreSQL.
Para detener los contenedores sin borrar los datos: `docker compose stop`.
La POC no tiene autenticación y está destinada únicamente al uso local.

Pruebas: `cd server; npm install; npm test`. Para compilar la interfaz:
`cd web; npm install; npm run build`.

---

# 📚 DOCUMENTACIÓN TÉCNICA PREVIA (NO VALIDADA)
## Sistema de Cotización + ERP para Macrotúneles Agrícolas

**Versión:** 1.0 | **Fecha:** 2026-11-18 | **Estado:** Listo para Desarrollo

---

## 🗂️ ÍNDICE DE DOCUMENTOS

### 1. 🎯 **SUMARIO_EJECUTIVO.md** (LEER PRIMERO)
**Para:** Stakeholders, PO, Decisores  
**Duración lectura:** 10 minutos  
**Contenido:**
- Visión del proyecto en 1 página
- Datos clave (users, fórmulas, componentes)
- Arquitectura resumida (diagrama ASCII)
- MVP scope (qué incluye/excluye)
- 3 Fases del proyecto
- ROI esperado (métricas de mejora)
- Riesgos principales
- Stack tecnológico recomendado
- Timeline realista (10 semanas MVP)
- Equipo recomendado (3.3 FTE)
- Criterios de éxito

**👉 USAR ESTE para:** Presentar a ejecutivos, obtener aprobación, alinear expectations

---

### 2. 📋 **ESPECIFICACION_TECNICA_COMPLETA.md** (DOCUMENTO PRINCIPAL)
**Para:** Equipo de desarrollo, arquitectos, tech leads  
**Duración lectura:** 2-3 horas  
**Contenido:** TODO (ver secciones abajo)

**👉 USAR ESTE para:** Referencia técnica completa, implementación, decisiones arquitectónicas

---

## 🔍 DESGLOSE POR SECCIONES

### **SECCIÓN 1: PRD (ESPECIFICACIÓN DE REQUISITOS)**
**Ubicado en:** Ambos documentos completos  
**Duración lectura:** 20 minutos  

**Incluye:**
1. **Objetivo de Negocio** (3-4 líneas claras)
   - Automatizar cotizaciones
   - Centralizar gestión proyectos
   - Target: 15-20 minutos vs 2-4 horas manual

2. **Features MVP vs Futuro** (Tabla comparativa)
   - Qué está en MVP: Formulario, cálculos, Excel, proyectos, validaciones ✅
   - Qué NO está: Login, reportes avanzados, 3D, CRM ❌
   - Fase 2 & 3: Roadmap futuro

3. **Casos de Uso Principales** (6 CU detallados)
   - CU-001: Generar cotización automática
   - CU-002: Crear nueva versión de proyecto
   - CU-003: Consultar proyectos y versiones
   - CU-004: Validar cotización antes de enviar
   - CU-005: Reporte de cotizaciones (Fase 2)
   - CU-006: Auditoría de cambios

4. **Criterios de Éxito** (Tabla de métricas)
   - Tiempo cotización < 20 min
   - Precisión 100% vs Excel
   - Uptime 99.5%
   - NPS > 8/10
   - Performance < 2s respuesta

5. **Restricciones y Supuestos**
   - 3 usuarios activos (escalable después)
   - PostgreSQL suficiente
   - Excel 100% funcional (no cambios MVP)
   - 8-10 semanas disponibles

---

### **SECCIÓN 2: ARQUITECTURA TÉCNICA**
**Ubicado en:** Ambos documentos completos  
**Duración lectura:** 45 minutos  

**Incluye:**

1. **Diagrama de Componentes** (ASCII art)
   `
   React SPA (Frontend)
        ↓
   Express/FastAPI (Backend)
        ├─ CalcEngine (450+ fórmulas)
        ├─ ProjectManager (CRUD)
        ├─ ExcelGenerator
        └─ ValidationEngine
        ↓
   PostgreSQL (8 tablas)
   `

2. **Stack Tecnológico** (Tabla detallada)
   - Frontend: React 18 + TypeScript + Tailwind
   - Backend: Node.js 20 + Express OR Python 3.11 + FastAPI
   - BD: PostgreSQL 14+
   - ORM: Prisma (Node) O SQLAlchemy (Python)
   - Excel: exceljs (Node) O openpyxl (Python)
   - Testing: Jest + Cypress
   - CI/CD: GitHub Actions
   - Infra: Docker → AWS Fargate

3. **Esquema de Base de Datos** (8 Tablas)
   
   | Tabla | Propósito |
   |-------|----------|
   | **projects** | Proyectos/cotizaciones principales |
   | **project_versions** | Histórico de versiones |
   | **quote_parameters** | 9 parámetros de entrada (normalizados) |
   | **component_calculations** | Desglose 13 componentes |
   | **calculations_log** | Auditoría de cada fórmula (450+) |
   | **excel_files** | Metadatos Excel generados |
   | **audit_log** | Registro completo acciones (compliance) |
   | **validation_rules** | Reglas negocio (mantenible desde BD) |
   
   - **Relaciones:** projects (1) ← (N) versions ← (N) parameters, components, etc

4. **API Endpoints Principales** (10+ endpoints)
   - POST /api/quotes/calculate (cálculo)
   - GET /api/quotes/:versionId (detalles)
   - GET /api/projects (listado)
   - POST /api/projects (crear)
   - POST /api/projects/:id/versions (nueva versión)
   - DELETE /api/projects/:id (eliminar)
   - GET /api/audit/logs (auditoría - Fase 2)

5. **Flujo de Datos Detallado**
   - **ENTRADA:** 9 parámetros desde form
   - **VALIDACIÓN:** Rango + reglas combinadas
   - **CÁLCULO:** 450+ fórmulas en backend
   - **PERSISTENCIA:** Transacción ACID a BD (8 tablas)
   - **EXCEL:** Generación 17 hojas
   - **SALIDA:** Response JSON + URL descarga

6. **Consideraciones Técnicas**
   - Seguridad (validación, SQL injection, CSRF, secrets)
   - Escalabilidad (connection pooling, caché Redis, índices)
   - Mantenibilidad (estructura Services/Controllers/Models)
   - Performance (targets: < 100ms validación, < 2s cálculos, < 5s Excel)
   - Índices BD (project_id, user_name, timestamp)

---

### **SECCIÓN 3: PLAN DE IMPLEMENTACIÓN**
**Ubicado en:** Ambos documentos completos  
**Duración lectura:** 30 minutos  

**Incluye:**

1. **Timeline MVP (8-10 Semanas)**
   - 5 Sprints de 2 semanas cada uno
   - Semana 1-4: Infraestructura + CalcEngine
   - Semana 5-8: Excel + Frontend completo
   - Semana 9-10: ERP + Testing + QA

2. **Desglose por Sprint**

   **Sprint 1-2 (Semanas 1-4):** Setup Infra + Backend Base
   - Setup Docker + BD schema
   - Scaffolding API
   - Extracción + implementación CalcEngine (450+ fórmulas)
   - Unit tests (20+ cases)
   - → Criterio: Fórmulas validadas 100%, API < 2s

   **Sprint 3-4 (Semanas 5-8):** Cálculos + Excel + Frontend
   - ExcelGenerator (17 hojas)
   - POST /quotes/calculate endpoint
   - Frontend formulario + resultados
   - E2E tests
   - → Criterio: Excel idéntico a original, UX completo

   **Sprint 5 (Semanas 9-10):** ERP + Cierre MVP
   - Proyectos + versiones
   - ProjectList component
   - QA manual + documentación
   - Capacitación vendedores
   - → Criterio: MVP funcional, 0 P1 bugs, docs completas

3. **Estimación de Esfuerzo**
   - Backend: 260 horas (6.5 semanas / 1 dev)
   - Frontend: 170 horas (4.25 semanas / 1 dev)
   - Testing: 70 horas (1.75 semanas)
   - **Total:** 430 horas = 10 semanas realista (con overlap + buffers)

4. **Dependencias Entre Tasks**
   - BD schema (bloqueador)
   - CalcEngine (bloqueador)
   - ExcelGenerator (bloqueado por CalcEngine)
   - Frontend (bloqueado por API)
   - Proyectos (bloqueado por Excel)

5. **Fases Futuras**
   - Fase 2 (Semanas 11-18): Login + Reportes + Auditoría avanzada
   - Fase 3 (Semanas 19-30): Configurador 3D + Integraciones CRM

6. **Riesgos y Mitigaciones** (5 Riesgos principales)
   
   | Riesgo | Prob | Impacto | Mitigación |
   |--------|------|--------|-----------|
   | Complejidad fórmulas (450+) | ALTA | Retrasos | Parseo automático Excel + comparación línea por línea |
   | Cambios requisitos mid-sprint | MEDIA | Scope creep | LOCK requisitos semana 2 |
   | Performance BD bajo carga | MEDIA | Lentitud | Índices desde inicio + load testing Sprint 4 |
   | Excel generation issues | MEDIA | Excel corruptos | Test múltiples versiones Office + validar XML |
   | Rotación equipo | BAJA | Pérdida contexto | Docs agresiva + pair programming |

7. **Hitos de Entrega (Gate Review)**
   - Semana 2: Infra Ready
   - Semana 4: Cálculos Ready (100% fórmulas validadas)
   - Semana 6: Excel Ready
   - Semana 8: Frontend Ready (E2E tests)
   - Semana 10: MVP Go-Live (0 P1 bugs)
   - Semana 18: Fase 2 Ready
   - Semana 30: Fase 3 Ready

---

### **SECCIÓN 4: ESPECIFICACIÓN DEL EXCEL → CÓDIGO**
**Ubicado en:** Ambos documentos completos  
**Duración lectura:** 60 minutos  

**Incluye:**

1. **Parámetros de Entrada** (Tabla 9 parámetros)
   
   | # | Nombre | Tipo | Rango | Validación | Crítico |
   |----|--------|------|-------|-----------|---------|
   | 1 | Ancho | Decimal | 2.0-15.0 m | Range check | ✅ |
   | 2 | Largo | Decimal | 10.0-200.0 m | Range check | ✅ |
   | 3 | Altura | Decimal | 2.0-5.0 m | Range check | ✅ |
   | 4 | Tipo Plástico | Enum | 200/400/600 μ | List | ✅ |
   | 5 | Tipo Estructura | Enum | Galv/Pintado | List | ✅ |
   | 6 | Espaciado Arcos | Decimal | 1.5-2.5 m | Range check | ✅ |
   | 7 | Puntales Extra | Int | 0-5 | Range check | ❌ |
   | 8 | Profundidad Estacas | Decimal | 0.5-1.5 m | Range check | ✅ |
   | 9 | Extras | Enum | Ninguno/Vent/Puertas | Conditional | ❌ |
   
   **Validaciones adicionales:**
   - Altura > 4 → espaciado ≤ 2 (geometría)
   - Pintado + Puertas → ERROR (incompatible)
   - Ancho > 12 → Plástico ≥ 400μ (espesor mínimo)

2. **Componentes Modulares** (Tabla 13 componentes)
   
   | # | Componente | Código | Fórmula Cantidad | Unit Price | Ajustes |
   |----|-----------|--------|-----------------|-----------|---------|
   | 1 | Arcos | ARC | qty = ⌈length/spacing⌉+1 | /m | Vol.desc |
   | 2 | Patas | LEG | qty = arcos × 2 | /m | - |
   | 3 | Estacas | STK | qty = arcos × 2 × 3 |  c/u | Profund. |
   | 4 | Puntales Long | PUN-L | qty = (arcos-1)×2+extra | /m | - |
   | 5 | Puntales Trans | PUN-T | qty = arcos × 2 | /m | - |
   | 6 | Plástico | PLA | qty = 2×arc_surf + 2×ext | -15 | Tipo/waste |
   | 7 | Clips | CLIP | qty = perimeter÷0.2 | .50 | - |
   | 8 | Tornillería | BOLT | qty = joints×4 |  kit | - |
   | 9 | Adhesivos | ADH | qty = area÷50 |  tubo | - |
   | 10 | Ventilación | VENT | qty = 1 (yes/no) |  | Cond. |
   | 11 | Puertas | DOOR | qty = 1 (yes/no) |  | Cond. |
   | 12 | Mano Obra | MOL | qty = area÷100 | /h | - |
   | 13 | Transporte | TRN | qty = 1 | -800 | Vol.desc |

3. **Lógica de Cálculo** (7 Grupos de Fórmulas)
   
   - **Grupo 1:** Cálculos Geométricos (num_arcos, arc_length, area, perimeter)
   - **Grupo 2:** Componente ARCOS (7 fórmulas)
   - **Grupo 3:** Componente ESTACAS (6 fórmulas)
   - **Grupo 4:** Componente PLÁSTICO (7 fórmulas)
   - **Grupo 5:** Componentes PUNTALES (5 fórmulas)
   - **Grupo 6:** Componentes EXTRAS (condicionales: ventilación, puertas)
   - **Grupo 7:** TOTALES Y AJUSTES (descuentos, margen, PRECIO FINAL)
   
   **Total fórmulas:** 450+ (cada uno codificado y testeado)

4. **Output Esperado**
   - Vista resumida en pantalla (cliente, parámetros, desglose componentes, TOTAL)
   - Generación Excel automática (17 hojas)
   - Almacenamiento en BD (transacción ACID)
   - URL descargable

5. **Mapeo Excel → Base de Datos** (Flujo completo)
   `
   Input (Form)
      ↓
   Validación (client + server)
      ↓
   CalcEngine (450+ fórmulas)
      ↓
   BD: INSERT projects, versions, parameters, components, calcs_log, audit_log
      ↓
   ExcelGenerator (17 hojas desde BD)
      ↓
   Storage + URL
      ↓
   Response JSON (totales, componentes, URL descarga)
   `

6. **Validaciones de Negocio** (Business Rules Engine)
   - Implementadas en BD (tabla validation_rules)
   - Evaluadas en backend (Service ValidationEngine)
   - Parámetros de entrada (rango, lista)
   - Combinaciones no permitidas (height/arcs, frame/extras)
   - Límites totales (volumen, cantidad componentes)

7. **Consideraciones Edge Cases**
   - Parámetro fuera de rango → Error
   - Combinación no permitida → Warn + errores
   - Precision decimal (2 para precios, 4 cálculos internos)
   - División por cero → Detectar, retornar 0
   - Versión duplicada → Incremento automático (v1 → v2)

8. **Performance Expectations**
   - Validar entrada: < 100ms
   - Ejecutar 450+ fórmulas: < 2s
   - Generar Excel (17 hojas): < 5s
   - Guardar en BD: < 1s
   - Listar 1000 proyectos: < 2s

9. **Checklist Validación**
   - [ ] 450+ fórmulas extraídas de Excel → código (100% fidelidad)
   - [ ] 13 componentes modulares implementados
   - [ ] 9 inputs validados (rango + reglas)
   - [ ] Excel generado idéntico a template
   - [ ] 8 tablas BD con estructura correcta + índices
   - [ ] Endpoints devuelven JSON correcto
   - [ ] Precision decimales correcta
   - [ ] Performance targets cumplidos
   - [ ] Unit tests fórmulas + E2E tests
   - [ ] Auditoría completa (quién, qué, cuándo)

10. **Hoja de Ruta: Pasos Siguientes**
    - Semana 1-2: Extracción 450+ fórmulas (parseo automático)
    - Semana 2-3: Implementación CalcEngine + unit tests
    - Semana 3-4: Integración BD + API
    - Semana 4-5: ExcelGenerator + validación Office
    - Semana 5-8: Frontend + ERP
    - Semana 8-10: Testing + QA + Deployment

---

## 💡 CÓMO USAR ESTA DOCUMENTACIÓN

### Para **Product Owners / Stakeholders:**
1. Lee → SUMARIO_EJECUTIVO.md (10 min)
2. Valida → Scope, timeline, ROI
3. Aprueba → Go/No-go MVP

### Para **Backend Developers:**
1. Lee → ESPECIFICACION_TECNICA_COMPLETA.md SECCIÓN 2 + 4 (90 min)
2. Focus → CalcEngine, BD schema, API
3. Comienza → Sprint 1 (Setup infra)
4. Referencia constante → SECCIÓN 4 (parámetros, fórmulas, mapeo)

### Para **Frontend Developers:**
1. Lee → ESPECIFICACION_TECNICA_COMPLETA.md SECCIÓN 1 + 2 (60 min)
2. Focus → Casos de uso, API endpoints, UI/UX
3. Comienza → Sprint 2 (Scaffolding componentes)
4. Referencia → SECCIÓN 1 (CU, criterios éxito)

### Para **QA / Testing:**
1. Lee → ESPECIFICACION_TECNICA_COMPLETA.md SECCIÓN 1 + 3 (60 min)
2. Focus → Criterios aceptación, casos prueba, riesgos
3. Comienza → Sprint 3 (Plan testing)
4. Referencia → SECCIÓN 4 (edge cases, validaciones)

### Para **Tech Lead / Architect:**
1. Lee → ESPECIFICACION_TECNICA_COMPLETA.md COMPLETO (180 min)
2. Review → Stack, arquitectura, dependencias
3. Valida → Realismo estimaciones, riesgos
4. Decide → Confirmaciones stack, asignación equipo
5. Monitorea → Hitos semanales (Sección 3)

---

## 📞 INFORMACIÓN DE CONTACTO

| Rol | Responsabilidad | Contacto |
|-----|-----------------|----------|
| **Product Owner** | Requisitos, scope, decisions | [PO contact] |
| **Tech Lead** | Arquitectura, stack, planning | [Tech Lead contact] |
| **Backend Lead** | CalcEngine, BD, API | [Backend contact] |
| **Frontend Lead** | UI/UX, components, E2E | [Frontend contact] |

---

## 📅 VERSIÓN E HISTORIAL

| Versión | Fecha | Cambios |
|---------|-------|---------|
| 1.0 | 2026-11-18 | Documento inicial completo |
| (futuro) | - | Actualizaciones post-MVP |

---

## ✅ CHECKLIST DE PRE-KICK-OFF

Antes de iniciar desarrollo:

- [ ] SUMARIO_EJECUTIVO aprobado por stakeholders
- [ ] Stack (Node vs Python) confirmado
- [ ] Equipo asignado (Backend + Frontend + QA)
- [ ] Acceso a BD, repos, herramientas aprovisionado
- [ ] Excel original obtenido y analizado
- [ ] Plan de extracción de fórmulas definido
- [ ] Calendario Sprint 0-5 agendado
- [ ] Kick-off meeting completado
- [ ] Documentación compartida con equipo
- [ ] Acceso a este índice garantizado (todos)

---

**Documento Base:** Sistema de Cotización + ERP Macrotúneles  
**Preparado por:** Architect  
**Fecha:** 2026-11-18  
**Estado:** ✅ Listo para Desarrollo  
**Aprobación pendiente de:** [PO/Stakeholder]

#   s a n j o r g e  
 