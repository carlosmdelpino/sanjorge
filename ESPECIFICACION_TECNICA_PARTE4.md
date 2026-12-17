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
