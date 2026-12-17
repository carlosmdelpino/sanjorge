# RESUMEN EJECUTIVO - tablaMacrotunel.xlsx

**Fecha de análisis**: 2026-11-18  
**Archivo**: c:\Users\cmari\Desktop\SanJorge\docs_folder\tablaMacrotunel.xlsx  
**Hojas**: 13 (2 principales, 11 de soporte)  
**Filas de cálculo**: 126 | **Columnas**: 22 (A:V)  
**Fórmulas**: 450+ | **Referencias VLOOKUP**: 100+

---

## PROPÓSITO PRINCIPAL

Este Excel es un **cotizador/presupuestador automático** para la fabricación e instalación de **túneles de agricultura intensiva** (macrotúneles reforzados). Recibe especificaciones técnicas del proyecto y genera automáticamente:

- Cantidad de cada material necesario
- Costo base de materiales  
- PVP con margen de beneficio
- Presupuesto total desglosado por componente
- Comparativa con pedidos realizados

---

## ESTRUCTURA FUNCIONAL (CAPAS)

### CAPA 1: ENTRADA (Filas 1-10)
**9 parámetros de entrada** que caracterizan el proyecto:

```
Largo de túnel (m)  → Cantidad de arcos, patas, elementos
Ancho de túnel (m)  → Desarrollo de arco, cobertura plástica
Distancia patas (m) → Número de patas, refuerzos
Nº de túneles       → Multiplicador de cantidades
Nº de parcelas      → Multiplicador de cantidades
Margen beneficio    → Aplicado a TODOS los costos
Top berries (Sí/No) → Variante de tipo de arco
Altura pata (m)     → Especificaciones
Especificación      → Referencia en catálogo de materiales
```

### CAPA 2: CÁLCULO DE CANTIDADES (Filas 44-99)
**50+ líneas de cálculo** que producen cantidad de cada material:

```
Fórmulas geométricas complejas:
  E44 = ((D3/D4+1)×D5×D6)×(1+F8)  ← Cantidad arcos con ajuste terreno
  E74 = VLOOKUP×(D3+7)×D5×D6×D12  ← Cantidad plástico
  E75 = (700×D8)/10000             ← Metros de cuerda
  ...
```

Cada línea recibe:
- **Entrada**: Parámetro modificable del usuario
- **Procesamiento**: Fórmula geométrica  
- **Salida**: Cantidad de material (metros, unidades, etc.)

### CAPA 3: BÚSQUEDA DE PRECIOS (Filas 44-99)
**VLOOKUP masivo** que busca precios en 4 tablas de referencia:

```
F = VLOOKUP(especificación, Tabla_Precios, 2, FALSE)
Resultado: Precio unitario de material

Tablas de búsqueda:
├─ Tabla Q:R (45:69) → Material → Precio
├─ Tabla U:V (45:62) → Material → Galga/Factor
├─ Tabla Q:S (45:69) → Material → Precio + Tercera columna
└─ Tabla desarrollo arcos → Ancho → Desarrollo
```

### CAPA 4: CÁLCULO DE COSTO (Filas 44-99)
**Tres pasos de cálculo** por línea:

```
Paso 1: Costo base
  H = (Cantidad_base × Precio_unitario) + Factor_ajuste

Paso 2: Margen de beneficio
  K = Costo_base × (1 + Margen)
  Margen típico = 30% (de D2)

Paso 3: Costo total
  M = Cantidad_ajustada × PVP_unitario
```

### CAPA 5: COMPONENTES MODULARES (Filas 22-34)
**13 componentes independientes**, cada uno puede activarse/desactivarse:

```
Si componente = "Sí" → Suma costo
Si componente = "No"  → Suma 0

Ejemplo:
├─ ESTRUCTURA ARCO + PATA + PUNTAL + ESTACA (Sí) → 450.000€
├─ REFUERZO LATERAL (Sí) → 50.000€
├─ PLÁSTICO (Sí) → 120.000€
├─ CUERDA (Sí) → 30.000€
├─ OMEGA PERIMETRAL (No) → 0€
├─ PUERTA FRONTAL (No) → 0€
└─ ACCESORIOS (Sí) → 15.000€
                      ─────────
                      665.000€ (Total)
```

### CAPA 6: RESULTADO FINAL (Filas 35-38)
**4 métricas finales** de presupuesto:

```
D35 = Costo total (suma de todos componentes activos)
D37 = Costo por m² (D35 / superficie total)
F38 = Beneficio total (suma de márgenes)
Presupuesto desglosado en columnas L y M
```

---

## CAPACIDADES DEL SISTEMA

### ✅ LO QUE HACE BIEN

1. **Automatización completa**: Cambiar D3 (largo) recalcula TODO automáticamente
2. **Flexibilidad modular**: Activar/desactivar componentes sin romper cálculos
3. **Gestión de variantes**: Top berries (Sí/No) cambia tipo de estructura automáticamente
4. **Ajuste por terreno**: Factor F8 compensa variabilidad terreno real vs. especificado
5. **Margen centralizado**: D2 controla rentabilidad de TODOS los componentes
6. **Catalogación**: 400+ referencias disponibles en 7 hojas de catálogo
7. **Comparativa**: Hoja "DIFERENCIA PROTAGONIST" muestra variación vs. pedido real
8. **Precisión**: 50+ fórmulas complejas interrelacionadas sin circular references

### ⚠️ LIMITACIONES ACTUALES

1. **Margen único**: No permite margen variable por componente o material
2. **Tablas de búsqueda dinámicas**: Si se agregan materiales, hay que actualizar manualmente rangos Q:R
3. **Validaciones mínimas**: Solo en puntos críticos, no en todas las entradas
4. **Sin versionado**: No guarda histórico de cambios
5. **Sin auditoría**: No registra quién cambió qué y cuándo
6. **Dependencia de rangos fijos**: Si tabla de precios crece, fórmulas VLOOKUP pueden romperse
7. **Complejidad oculta**: 450+ fórmulas en una sola hoja (difícil de mantener)

---

## PUNTOS CRÍTICOS PARA MIGRACIÓN A BD

### 1. LÓGICA DE CÁLCULO GEOMÉTRICA
```
Patrón: E[row] = (Fórmula geométrica) × (1 + Factor_ajuste_terreno)

Desafío: Traducir fórmulas Excel a funciones SQL
  E44 = ((D3/D4+1)×D5×D6)×(1+F8)
        ─────────────────────────
        Esta fórmula es sencilla pero son 50+ líneas

Solución: Crear función SQL:
  FUNCTION CalcularCantidad_Arco(largo, distancia, num_tuneles, parcelas, ajuste)
  RETURNS DECIMAL
  AS BEGIN
    RETURN ((largo/distancia + 1) * num_tuneles * parcelas) * (1 + ajuste)
  END
```

### 2. VLOOKUP MASIVO
```
Problema: 100+ VLOOKUP distribuidos en fórmulas

Solución en BD: Joins
  SELECT precio_unitario 
  FROM precio_material 
  WHERE especificacion = 'D44'
  
Mejora: Mantener tabla `precio_material` sincronizada
  CREATE TABLE precio_material (
    id INT PRIMARY KEY,
    especificacion VARCHAR(50),
    precio_unitario DECIMAL(10,2),
    fecha_vigencia DATE,
    activo BOOLEAN
  )
```

### 3. IF CONDICIONALES
```
Problema: Componentes activables con IF
  =IF(E22="Sí", SUM(M43), 0)

Solución: Lógica booleana
  CASE WHEN componente_activo = TRUE THEN costo_total ELSE 0 END
```

### 4. PRECISION DECIMAL
```
Excel: Doble precisión (15-16 dígitos)
SQL: Usar DECIMAL(12,2) mínimo (10 dígitos antes punto, 2 después)

Riesgo: Acumulación de redondeos en presupuestos grandes
Solución: Usar DECIMAL(14,2) para máxima precisión financiera
```

### 5. DINAMISMO DE TABLAS
```
Problema: Rangos de VLOOKUP fijos ($Q$45:$R$69)
         Si tabla crece, rangos se rompen

Solución: Usar INNER JOIN dinámico en lugar de rangos fijos
  SELECT p.precio
  FROM precio_material p
  WHERE p.especificacion = m.especificacion
  AND p.activo = TRUE
```

---

## ARQUITECTURA RECOMENDADA PARA BASE DE DATOS

```
┌─────────────────────────────────────────────────────────────┐
│                      BASE DE DATOS                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ PROYECTO                                               │ │
│  │ ├─ id_proyecto (PK)                                    │ │
│  │ ├─ nombre_cliente                                      │ │
│  │ ├─ fecha_creacion                                      │ │
│  │ ├─ tarifa_margen (D2)                                  │ │
│  │ └─ estado                                              │ │
│  └────────────────────────────────────────────────────────┘ │
│          │                                                   │
│          ├──► ┌────────────────────────────────────────┐  │
│          │    │ ESPECIFICACION_TUNEL                   │  │
│          │    │ ├─ id_proyecto (FK)                    │  │
│          │    │ ├─ largo_m (D3)                        │  │
│          │    │ ├─ ancho_m (D7)                        │  │
│          │    │ ├─ distancia_patas_m (D4)              │  │
│          │    │ ├─ num_tuneles (D5)                    │  │
│          │    │ ├─ num_parcelas (D6)                   │  │
│          │    │ ├─ altura_pata_m (D13)                 │  │
│          │    │ ├─ top_berries (D11)                   │  │
│          │    │ └─ diametro_espesor (D15)              │  │
│          │    └────────────────────────────────────────┘  │
│          │                                                   │
│          ├──► ┌────────────────────────────────────────┐  │
│          │    │ COMPONENTES_ACTIVOS                    │  │
│          │    │ ├─ id_proyecto (FK)                    │  │
│          │    │ ├─ estructura_base (E22)               │  │
│          │    │ ├─ pata_pintada (E23)                  │  │
│          │    │ ├─ refuerzo_lateral (E24)              │  │
│          │    │ ├─ refuerzo_cenital (E25)              │  │
│          │    │ ├─ plastico (E26)                      │  │
│          │    │ ├─ cuerda (E27)                        │  │
│          │    │ ├─ omega_reductor (E28)                │  │
│          │    │ ├─ omega_sin_reductor (E29)            │  │
│          │    │ ├─ omega_solo_perfil (E30)             │  │
│          │    │ ├─ puerta_frontal (E31)                │  │
│          │    │ ├─ canal_desague (E32)                 │  │
│          │    │ ├─ accesorios (E33)                    │  │
│          │    │ └─ doblado_arcos (E34)                 │  │
│          │    └────────────────────────────────────────┘  │
│          │                                                   │
│          └──► ┌────────────────────────────────────────┐  │
│               │ PRESUPUESTO_RESULTADO                 │  │
│               │ ├─ id_presupuesto (PK)                │  │
│               │ ├─ id_proyecto (FK)                   │  │
│               │ ├─ componente                         │  │
│               │ ├─ cantidad_calculada                 │  │
│               │ ├─ precio_unitario                    │  │
│               │ ├─ margen                             │  │
│               │ ├─ costo_base                         │  │
│               │ ├─ pvp_unitario                       │  │
│               │ ├─ costo_total                        │  │
│               │ ├─ fecha_calculo                      │  │
│               │ └─ estado                             │  │
│               └────────────────────────────────────────┘  │
│                                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ PRECIO_MATERIAL (Tabla de referencia)                  │ │
│  │ ├─ id_precio (PK)                                      │ │
│  │ ├─ especificacion (ej: "50X1,5MM")                     │ │
│  │ ├─ precio_unitario                                     │ │
│  │ ├─ precio_con_beneficio                                │ │
│  │ ├─ fecha_vigencia_desde                                │ │
│  │ ├─ fecha_vigencia_hasta                                │ │
│  │ └─ activo                                              │ │
│  └────────────────────────────────────────────────────────┘ │
│          △                                                  │
│          │ (VLOOKUP)                                        │
│          │                                                  │
│  ┌────────────────────────────────────────────────────────┐ │
│  │ MATERIAL_COMPONENTE                                    │ │
│  │ ├─ id_material (PK)                                    │ │
│  │ ├─ componente                                          │ │
│  │ ├─ material_descripcion                                │ │
│  │ ├─ cantidad_formula (Fórmula geométrica)               │ │
│  │ ├─ precio_id (FK a PRECIO_MATERIAL)                    │ │
│  │ ├─ factor_ajuste                                       │ │
│  │ └─ activo                                              │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## PROCEDIMIENTOS ALMACENADOS RECOMENDADOS

```sql
-- 1. Calcular presupuesto completo
PROCEDURE sp_CalcularPresupuesto(
  @id_proyecto INT,
  @id_presupuesto_salida INT OUTPUT
)

-- 2. Calcular cantidad de material
PROCEDURE sp_CalcularCantidad(
  @material_id INT,
  @largo DECIMAL,
  @ancho DECIMAL,
  @distancia_patas DECIMAL,
  @num_tuneles DECIMAL,
  @num_parcelas INT,
  @ajuste_terreno DECIMAL,
  @cantidad_salida DECIMAL OUTPUT
)

-- 3. Validar especificación
PROCEDURE sp_ValidarEspecificacion(
  @especificacion VARCHAR(50),
  @existe BIT OUTPUT
)

-- 4. Comparar presupuesto vs. pedido
PROCEDURE sp_ComparativaPresupuestoVsPedido(
  @id_proyecto INT
)

-- 5. Generar informe presupuestario
PROCEDURE sp_GenerarInformePresupuesto(
  @id_proyecto INT
)
```

---

## RIESGOS DE MIGRACIÓN

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|-------------|--------|-----------|
| Pérdida de precisión decimal | Media | Alto | Usar DECIMAL(14,2), validar redondeos |
| Circular references ocultos | Baja | Crítico | Mapeo completo de dependencias |
| Cambios en lógica IF | Media | Medio | Testing exhaustivo de casos |
| Tablas de búsqueda no sincronizadas | Alto | Medio | Versionado de precios con vigencia |
| Margen calculado incorrectamente | Media | Alto | Validación cruzada con Excel |
| Performance en SQL | Baja | Medio | Índices en especificacion, fecha_vigencia |

---

## PRÓXIMOS PASOS RECOMENDADOS

1. **Validación de supuestos**: Confirmar con experto que fórmulas son correctas
2. **Creación de base de datos**: Implementar esquema SQL propuesto
3. **Migración de datos**: Importar catálogos y precios actuales
4. **Implementación de lógica**: Crear procedimientos almacenados
5. **Testing comparativo**: Validar que SQL produce mismo resultado que Excel
6. **Frontend web**: Crear interfaz de usuario para ingreso de parámetros
7. **Reportería**: Desarrollar reportes de presupuesto
8. **Control de cambios**: Implementar versionado y auditoría

---

## DOCUMENTACIÓN GENERADA

Este análisis incluye 4 documentos complementarios:

1. **ESPECIFICACION_TECNICA_EXCEL.md** - Estructura completa de datos y fórmulas
2. **ESPECIFICACION_TECNICA_PARTE2.md** - Detalles avanzados, tablas SQL, procedimientos
3. **ESPECIFICACION_TECNICA_DIAGRAMAS.md** - Diagramas de flujo y arquitectura visual
4. **Este documento** - Resumen ejecutivo

---

**Fin del análisis** | Versión 1.0 | 2026-11-18
