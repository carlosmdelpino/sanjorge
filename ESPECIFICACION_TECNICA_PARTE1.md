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
