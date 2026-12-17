# GUÍA RÁPIDA - tablaMacrotunel.xlsx

**Para consultas rápidas y búsqueda de información**

---

## 🚀 INICIO RÁPIDO (5 MINUTOS)

### ¿Qué es este Excel?
Cotizador automático para macrotúneles agrícolas. Recibe dimensiones → calcula cantidad de materiales → genera presupuesto.

### Los 9 parámetros de entrada (Fila 2-10)
```
D2  → Margen beneficio (30%)
D3  → Largo túnel (metros)
D4  → Distancia patas (metros)
D5  → Número de túneles
D6  → Número de parcelas
D7  → Ancho de túnel (metros)
D11 → Top berries (Sí/No)
D13 → Altura pata (metros)
D15 → Especificación (Material/espesor)
```

### El flujo de datos
```
ENTRADA (D2-D7) 
    ↓
CÁLCULO CANTIDAD (E44-E99)
    ↓
BUSCAR PRECIO (F44-F99)
    ↓
APLICAR MARGEN (K44-K99)
    ↓
COMPONENTES MODULARES (D22-D34)
    ↓
RESULTADO FINAL (D35)
```

---

## 📌 TABLA DE FÓRMULAS MÁS IMPORTANTES

| Celda | Fórmula | Qué hace |
|-------|---------|----------|
| D8 | =D3×D7×D5×D6 | Superficie total (m²) |
| F8 | =((E9/E8))-1 | Ajuste por terreno |
| D12 | =IF(D11="NO", VLOOKUP(...), VLOOKUP(...)) | Desarrollo arco (lookup) |
| E44 | =((D3/D4+1)×D5×D6)×(1+F8) | Cantidad arcos |
| F44 | =VLOOKUP(D44, $Q$45:$R$69, 2, FALSE) | Precio arco |
| H44 | =(C44×F44)+G44 | Costo base |
| K44 | =H44×(1+I44) | PVP con margen |
| M44 | =E44×K44 | Costo final |
| M43 | =SUM(M44:M55) | Subtotal estructura |
| D22 | =IF(E22="Sí",SUM(M43),0) | Componente activo |
| D35 | =SUM(D22:D34) | TOTAL PRESUPUESTO |

---

## 🔧 CÓMO CAMBIAR COSAS

### Cambiar margen de beneficio
```
Ir a: D2
Cambiar de: 0.3 (30%)
Cambiar a: 0.25 (25%) ← Automáticamente recalcula TODOS los precios
```

### Cambiar especificación de pata
```
Ir a: D15
Cambiar de: "50X1,5MM"
Cambiar a: "35X1,5MM" ← Automáticamente cambia precio en F44, F45, etc.
```

### Desactivar un componente
```
Ir a: E[fila del componente] (ej: E26 para PLÁSTICO)
Cambiar de: "Sí"
Cambiar a: "No" ← Componente no se suma a presupuesto
```

### Cambiar largo del túnel
```
Ir a: D3
Cambiar de: 34
Cambiar a: 40 ← Recalcula TODAS las cantidades (E44-E99) y presupuesto total
```

---

## 🔍 DÓNDE ENCONTRAR COSAS

| Qué necesito | Dónde está | Detalles |
|--------------|-----------|---------|
| **Parámetros de entrada** | Filas 1-10, Columnas D | D2-D7, D11, D13, D15 |
| **Cálculos derivados** | Filas 8-9 | D8 (superficie), F8 (ajuste) |
| **Componentes activables** | Filas 22-34, Columnas E | 13 componentes Si/No |
| **Detalles de materiales** | Filas 44-99 | Cantidad, precio, costo |
| **Tabla de precios** | Columnas Q:R, filas 45:69 | VLOOKUP lookup |
| **Tabla desarrollo arcos** | Hoja "Desarrollo arcos" | Ancho → desarrollo |
| **Tabla galgas plástico** | Hoja "Cálculo plástico" | Galgas → factor |
| **Catálogos de componentes** | Hojas "Arcos", "Patas", etc. | Listas disponibles |
| **Comparativa vs pedido** | Hoja "DIFERENCIA PROTAGONIST" | Cantidades nueva vs pedido |
| **TOTAL PRESUPUESTO** | Celda D35 | Suma de componentes activos |

---

## ⚙️ LAS 5 FÓRMULAS GEOMÉTRICAS PRINCIPALES

```
1. ARCO (E44):
   ((Largo/Distancia + 1) × Nº_tuneles × Parcelas) × Ajuste

2. PATA (E45):
   ((Largo/Distancia + 1) × (Nº_tuneles + 1) × Parcelas) × Ajuste

3. CRUCETA LATERAL (E57):
   ((((Largo/Distancia) + 1) × 2) × Parcelas) × Ajuste

4. PLÁSTICO (E74):
   Galga_factor × (Largo + 7) × Nº_tuneles × Parcelas × Desarrollo_arco

5. CUERDA (E75):
   (700 × Superficie_total) / 10000
```

---

## 🎯 ESTRUCTURA DE COMPONENTES (ÁRBOL)

```
PRESUPUESTO TOTAL (D35)
├─ D22: ESTRUCTURA BASE (Si) → 450.000€
├─ D23: PATA PINTADA (Si) → 50.000€
├─ D24: REFUERZO LATERAL (Si) → 60.000€
├─ D25: REFUERZO CENITAL (Si) → 75.000€
├─ D26: PLÁSTICO (Si) → 120.000€
├─ D27: CUERDA (Si) → 30.000€
├─ D28-D30: OMEGA (No) → 0€
├─ D31: PUERTA FRONTAL (No) → 0€
├─ D32: CANAL DESAGÜE (No) → 0€
├─ D33: ACCESORIOS (Si) → 15.000€
└─ D34: DOBLADO ARCOS (Si) → 5.000€
                            ─────────
                       TOTAL: 805.000€
```

---

## 📊 VALIDACIONES DE ENTRADA

Estos campos tienen validaciones (listas desplegables):

| Celda | Válidos | Notas |
|-------|---------|-------|
| D11 | Sí, No | Cambia tipo de arco |
| E22-E34 | Sí, No | Activación de componentes |
| D15, D57, D63, etc. | Lista de materiales | Referencia a catálogo |

---

## 🚨 PUNTOS CRÍTICOS

### Si cambio... entonces cambia...
```
D2 (Margen)      → Todos los K[row] → Todos los M[row] → D35
D3 (Largo)       → Todos los E[row] → Todos los M[row] → D35
D7 (Ancho)       → E44, E74 → Todos los M[row] → D35
D5 (Túneles)     → Todos los E[row] → Todos los M[row] → D35
D11 (Top berries)→ D12 (IF condicional) → E44 → ...
D15 (Especif.)   → Todos los F[row] → H[row], K[row], M[row]
E22-E34          → D22-D34 → D35
```

### Dependencias peligrosas
- **D2**: Si es 0, no hay margen (PVP = Costo)
- **D4**: Si es 0, división por cero en E44
- **F8**: Si es muy grande (>100%), cantidades se duplican
- **VLOOKUP**: Si especificación no existe en tabla Q:R, devuelve #N/A

---

## 🔧 FÓRMULAS VLOOKUP (Búsqueda de precios)

**Patrón general:**
```
=VLOOKUP(especificación, tabla_referencia, columna, FALSE)

Tablas de referencia:
├─ Q:R (45:69)   → Material → Precio unitario
├─ U:V (45:62)   → Material → Galga/Factor
└─ Q:S (45:69)   → Material → Precio + Columna adicional
```

**Ejemplos en el Excel:**
```
F44 = VLOOKUP(D44, $Q$45:$R$69, 2, FALSE)  ← Busca D44 en Q:R, devuelve columna 2 (precio)
F57 = VLOOKUP(D57, $Q$45:$Q$61, 2, FALSE)  ← Busca D57, devuelve especificación
N44 = VLOOKUP(D44, $Q$45:$S$69, 3, FALSE)  ← Busca D44, devuelve columna 3
```

**Si falla VLOOKUP:**
- Resultado: #N/A o #VALUE
- Causa: Especificación no existe en tabla
- Solución: Agregar a tabla Q:R, U:V o Q:S

---

## 📈 CÓMO LEER EL PRESUPUESTO FINAL

```
Fila 35, Columna D = PRESUPUESTO TOTAL BRUTO
Fila 37, Columna D = Costo por m² (D35 / D8)

Desglose por material (Columna M):
├─ M43: Estructura base (arcos + patas + puntales)
├─ M56: Refuerzo lateral
├─ M62: Refuerzo cenital
├─ M73: Plástico + cuerda
├─ M76: Omega perimetral
├─ M85: Puerta frontal
├─ M104: Canal desagüe
└─ M117: Accesorios
```

---

## 🔄 COMPARATIVA PRESUPUESTO VS PEDIDO

**Hoja: DIFERENCIA PROTAGONIST**

```
Columna D = Cantidad NUEVA (calculada por Excel)
Columna E = Pedido (cantidad realizada)
Columna F = Diferencia (D - E)
Columna H = Impacto económico (Diferencia × PVP)

Fila 30 = Total impacto
```

**Interpretación:**
- Si F es positivo → Excel calcula MÁS que lo pedido (costo adicional)
- Si F es negativo → Excel calcula MENOS que lo pedido (ahorro)

---

## 🛠️ EDITAR TABLA DE PRECIOS

**Ubicación**: Columnas Q:V, filas 45:69

```
Columna Q: Especificación (ej: "50X1,5MM")
Columna R: Precio unitario

Si cambias un precio:
1. Ir a celda R[row]
2. Cambiar valor
3. Todos los VLOOKUP que buscan esa especificación se recalculan
4. Presupuesto se actualiza automáticamente
```

**IMPORTANTE**: Si agregas nueva especificación:
1. Agregar en tabla Q:R
2. Cambiar rangos en VLOOKUP de $Q$45:$R$69 a $Q$45:$R$[nueva_fila]
3. O mejor: usar nombre de rango (DefinedName en Excel)

---

## 💾 BACKUPS Y VERSIONES

**Recomendación**: Guardar versión con fecha
```
tablaMacrotunel_2026-11-18.xlsx
tablaMacrotunel_2026-11-20.xlsx
(etc.)
```

**Por qué**: 450+ fórmulas complejas, una mala edición rompe todo

---

## ❌ ERRORES COMUNES

| Error | Causa | Solución |
|-------|-------|----------|
| #N/A | VLOOKUP no encuentra especificación | Agregar a tabla Q:R |
| #DIV/0! | División por cero (D4 = 0) | Cambiar D4 a valor > 0 |
| #VALUE | Fórmula usa texto donde espera número | Revisar tipo de dato |
| Presupuesto muy alto | Margen D2 > 1 (ej: 1.5 = 150%) | Cambiar D2 a valor razonable |
| Margen no cambia | Fórmula no referencia D2 correctamente | Verificar I[row] |

---

## 📞 SOPORTE RÁPIDO

**Documento de referencia**: INDICE_DOCUMENTACION.md  
**Especificación técnica completa**: ESPECIFICACION_TECNICA_EXCEL.md  
**Diagramas visuales**: ESPECIFICACION_TECNICA_DIAGRAMAS.md  
**Detalles SQL/BD**: ESPECIFICACION_TECNICA_PARTE2.md  
**Resumen ejecutivo**: RESUMEN_EJECUTIVO.md

---

**Esta guía es un resumen de bolsillo. Para detalles, consulta la documentación completa.**
