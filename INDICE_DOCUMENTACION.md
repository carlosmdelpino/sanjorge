# ÍNDICE DE DOCUMENTACIÓN - tablaMacrotunel.xlsx

**Análisis Completo Realizado**: 2026-11-18  
**Archivo Original**: c:\Users\cmari\Desktop\SanJorge\docs_folder\tablaMacrotunel.xlsx

---

## 📋 DOCUMENTOS GENERADOS

### 1. 🎯 RESUMEN_EJECUTIVO.md
**Para**: Gerencia, decisiones rápidas, visión general

**Contenido**:
- Propósito y funcionalidad del Excel
- Estructura funcional en 6 capas
- Capacidades (lo que hace bien) y limitaciones
- Puntos críticos para migración a BD
- Arquitectura recomendada con diagrama
- Procedimientos SQL recomendados
- Riesgos y próximos pasos

**Tiempo de lectura**: 15 minutos  
**Mejor para**: Directivos, arquitectos de soluciones

---

### 2. 📊 ESPECIFICACION_TECNICA_EXCEL.md
**Para**: Desarrolladores, especificación detallada

**Contenido**:
- Estructura completa de 13 hojas
- Conexiones y dependencias entre hojas
- Estructura de datos de TABLA PRECIOS (fila por fila)
- Parámetros de entrada y cálculos derivados
- Componentes modulares activables (tabla)
- Estructura de cálculo de precio (patrón general)
- 450+ Fórmulas categorizadas
- Validaciones y restricciones
- Flujo de datos: entrada → procesamiento → salida
- Matriz de componentes

**Tiempo de lectura**: 45 minutos  
**Mejor para**: Analistas, desarrolladores, arquitectos BD

---

### 3. 🔧 ESPECIFICACION_TECNICA_PARTE2.md
**Para**: Implementación técnica y base de datos

**Contenido**:
- Detalles de fórmulas complejas por componente
- Estructura de tablas de búsqueda (VLOOKUP)
- Puntos críticos y cadenas de dependencias
- Parámetros sensibles (D3, D7, D5, D2, D11)
- Cambios secundarios en cascada
- Hojas de catálogo (solo lectura)
- Hoja especial "DIFERENCIA PROTAGONIST"
- Reglas de cálculo resumidas
- Validaciones de entrada (restricciones por campo)
- **Tablas SQL recomendadas** (8 tablas propuestas)
- **Funciones/Procedimientos SQL** (5 SP principales)
- Resumen para desarrollo de BD

**Tiempo de lectura**: 40 minutos  
**Mejor para**: Desarrolladores SQL, DBA, arquitectos BD

---

### 4. 📈 ESPECIFICACION_TECNICA_DIAGRAMAS.md
**Para**: Visualización y comprensión rápida

**Contenido**:
- **Diagrama 1**: Arquitectura general del Excel (flujo de capas)
- **Diagrama 2**: Flujo de un componente (ejemplo: Estructura Base)
- **Diagrama 3**: Árbol de componentes (cómo se suman)
- **Diagrama 4**: Flujo de fórmulas VLOOKUP
- **Diagrama 5**: Matriz de datos (estructura de precio)
- **Diagrama 6**: Camino de un parámetro (Ej: cambio en D3)
- **Diagrama 7**: Índice de referencias cruzadas

**Tiempo de lectura**: 20 minutos  
**Mejor para**: Visuales, presentaciones, documentación de inicio rápido

---

## 🗂️ ESTRUCTURA LÓGICA

```
RESUMEN_EJECUTIVO.md ◄─── INICIO (Visión general)
        │
        ├─► ESPECIFICACION_TECNICA_EXCEL.md ◄─── Detalles de datos
        │   └─► ESPECIFICACION_TECNICA_PARTE2.md ◄─── Implementación BD
        │
        └─► ESPECIFICACION_TECNICA_DIAGRAMAS.md ◄─── Visualización
```

---

## 🎯 GUÍA POR PERFIL

### 👨‍💼 Gerente/Director
1. Leer: **RESUMEN_EJECUTIVO.md** (secciones 1-3)
2. Ver: **ESPECIFICACION_TECNICA_DIAGRAMAS.md** (Diagrama 1, 7)
3. Tiempo: 20 minutos

### 👨‍💻 Desarrollador Frontend/Web
1. Leer: **RESUMEN_EJECUTIVO.md** (completo)
2. Leer: **ESPECIFICACION_TECNICA_EXCEL.md** (secciones 1-6)
3. Ver: **ESPECIFICACION_TECNICA_DIAGRAMAS.md** (Diagramas 1-3, 6)
4. Tiempo: 90 minutos

### 🗄️ Desarrollador SQL/DBA
1. Leer: **ESPECIFICACION_TECNICA_EXCEL.md** (secciones 2-6)
2. Leer: **ESPECIFICACION_TECNICA_PARTE2.md** (completo)
3. Ver: **ESPECIFICACION_TECNICA_DIAGRAMAS.md** (Diagramas 4-7)
4. Tiempo: 120 minutos

### 🏗️ Arquitecto de Soluciones
1. Leer: **RESUMEN_EJECUTIVO.md** (completo)
2. Leer: **ESPECIFICACION_TECNICA_EXCEL.md** (secciones 1-6)
3. Leer: **ESPECIFICACION_TECNICA_PARTE2.md** (secciones 14-16)
4. Ver: **ESPECIFICACION_TECNICA_DIAGRAMAS.md** (todos)
5. Tiempo: 150 minutos

### 👨‍🔬 Analista de Negocio
1. Leer: **RESUMEN_EJECUTIVO.md** (secciones 1-2, 7-8)
2. Leer: **ESPECIFICACION_TECNICA_EXCEL.md** (secciones 2-5)
3. Ver: **ESPECIFICACION_TECNICA_DIAGRAMAS.md** (Diagramas 3, 5)
4. Tiempo: 75 minutos

---

## 📌 PUNTOS CLAVE RÁPIDOS

### El Excel en 30 Segundos
- **Qué es**: Cotizador automático de macrotúneles de agricultura
- **Entrada**: 9 parámetros (largo, ancho, cantidad, etc.)
- **Proceso**: Cálculo geométrico + búsqueda de precios + márgenes
- **Salida**: Presupuesto desglosado por 13 componentes modulares
- **Complejidad**: 450+ fórmulas en una hoja, 100+ VLOOKUP

### Los 5 Parámetros Críticos
1. **D3** (Largo del túnel) → Multiplica todas las cantidades
2. **D7** (Ancho del túnel) → Desarrollo de arco + plástico
3. **D2** (Margen beneficio) → Afecta TODOS los precios
4. **D5** (Nº de túneles) → Multiplicador de cantidades
5. **F8** (Ajuste por terreno) → Compensa variabilidad real

### Las 3 Cadenas de Dependencias
```
D3 → E44, E45, E57, ... → H, K, M → D35 (Total)
D7 → D12 (desarrollo) → E74 (plástico)
D2 → I[todas] → K[todas] → M[todas] → D35
```

---

## 🔍 BÚSQUEDA RÁPIDA

| Necesito encontrar... | Documento | Sección |
|------------------------|-----------|---------|
| Qué es este Excel | RESUMEN_EJECUTIVO | Sección 1 |
| Estructura de hojas | ESPECIFICACION_TECNICA_EXCEL | Sección 1 |
| Parámetros de entrada | ESPECIFICACION_TECNICA_EXCEL | Sección 2 |
| Componentes modulares | ESPECIFICACION_TECNICA_EXCEL | Sección 3 |
| Todas las fórmulas | ESPECIFICACION_TECNICA_EXCEL | Sección 5 |
| Validaciones | ESPECIFICACION_TECNICA_EXCEL | Sección 6 |
| Detalles de un componente | ESPECIFICACION_TECNICA_PARTE2 | Sección 9 |
| Tablas de búsqueda | ESPECIFICACION_TECNICA_PARTE2 | Sección 10 |
| Dependencias de parámetros | ESPECIFICACION_TECNICA_PARTE2 | Sección 11 |
| Tablas SQL recomendadas | ESPECIFICACION_TECNICA_PARTE2 | Sección 14 |
| Procedimientos SQL | ESPECIFICACION_TECNICA_PARTE2 | Sección 14 |
| Riesgos de migración | RESUMEN_EJECUTIVO | Sección 10 |
| Flujo visual | ESPECIFICACION_TECNICA_DIAGRAMAS | Todos |
| Cómo cambia un parámetro | ESPECIFICACION_TECNICA_DIAGRAMAS | Diagrama 6 |

---

## ✅ CHECKLIST DE IMPLEMENTACIÓN

### Fase 1: Preparación
- [ ] Leer RESUMEN_EJECUTIVO.md (Visión general)
- [ ] Validar supuestos con experto de negocio
- [ ] Revisar diagramas (ESPECIFICACION_TECNICA_DIAGRAMAS.md)
- [ ] Identificar riesgos (RESUMEN_EJECUTIVO, Sección 10)

### Fase 2: Diseño BD
- [ ] Crear esquema SQL (ver ESPECIFICACION_TECNICA_PARTE2, Sección 14)
- [ ] Diseñar tablas de referencia (PRECIO_MATERIAL, MATERIAL_COMPONENTE)
- [ ] Mapear VLOOKUP a Joins
- [ ] Diseñar procedimientos almacenados

### Fase 3: Implementación
- [ ] Crear tablas en BD
- [ ] Importar datos actuales (catálogos, precios)
- [ ] Implementar procedimientos SQL
- [ ] Crear funciones de cálculo geométrico

### Fase 4: Testing
- [ ] Validar cálculos vs. Excel original
- [ ] Precision decimal (DECIMAL(14,2))
- [ ] Testing de componentes activables
- [ ] Testing de variantes (Top berries Sí/No)
- [ ] Testing de ajuste por terreno

### Fase 5: Deployment
- [ ] Crear frontend web
- [ ] Implementar reportería
- [ ] Integrar con sistema de pedidos
- [ ] Capacitación de usuarios

---

## 📞 INFORMACIÓN DE CONTACTO

**Archivo analizado**: tablaMacrotunel.xlsx  
**Ubicación**: c:\Users\cmari\Desktop\SanJorge\docs_folder\  
**Fecha de análisis**: 2026-11-18  
**Versión de documentación**: 1.0

---

## 📄 NOTAS FINALES

Este paquete de documentación es **la especificación técnica completa** del Excel. Contiene toda la información necesaria para:

1. ✅ Entender el sistema completo
2. ✅ Migrar a base de datos SQL
3. ✅ Implementar en aplicación web
4. ✅ Mantener y actualizar
5. ✅ Entrenar a nuevos desarrolladores

**La documentación está actualizada al análisis del 2026-11-18** y refleja el estado actual del archivo.

---

**FIN DEL ÍNDICE**
