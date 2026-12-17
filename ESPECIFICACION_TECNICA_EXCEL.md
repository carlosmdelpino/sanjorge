# ESPECIFICACIÓN TÉCNICA - tablaMacrotunel.xlsx

**Documento de análisis exhaustivo del Excel para diseño de base de datos y aplicación**

---

## 1. ESTRUCTURA DE HOJAS

### Resumen Ejecutivo
El libro contiene **13 hojas**, de las cuales **2 son principales** (cálculo y referencia) y **11 son de soporte** (catálogos y tablas de búsqueda).

### Hojas Principales

#### 1. **TABLA PRECIOS** (A1:V126 - 126 filas × 22 columnas)
- **Propósito**: Hoja de cálculo principal. Realiza el cotizador/presupuestador de túneles.
- **Función**: 
  - Recibe parámetros de entrada (dimensiones del túnel)
  - Calcula cantidades de materiales necesarios
  - Consulta precios unitarios en tablas de búsqueda
  - Aplica márgenes de beneficio
  - Genera presupuesto final con desglose por componente
- **Conexiones**: Importa datos de todas las hojas de soporte mediante VLOOKUP e IF condicionales

#### 2. **DIFERENCIA PROTAGONIST** (A1:H30 - 30 filas × 8 columnas)
- **Propósito**: Comparativa de cantidades calculadas vs. cantidades del pedido real.
- **Función**: Muestra diferencias y calcula impacto económico
- **Conexiones**: Referencia a TABLA PRECIOS para valores calculados

### Hojas de Soporte (Catálogos y Tablas de Búsqueda)

#### 3. **Desarrollo arcos** (A1:C27)
- Tabla de referencia: Ancho de túnel → Desarrollo de arco
- Usado por: VLOOKUP en TABLA PRECIOS (fila 12)
- Datos: Pares ancho-desarrollo para arcos normales y ovalados

#### 4. **Cálculo plástico** (A1:B5)
- Tabla de referencia: Galgas → Factor de conversión
- Usado por: VLOOKUP en TABLA PRECIOS (fila 74)
- Datos: 400, 600, 720, 800 galgas con factores 0.1-0.2

#### 5-11. **Catálogos de Componentes**
- **Arcos** (71 filas): Listado de tipos de arcos disponibles
- **Patas** (114 filas): Listado de tipos de patas disponibles
- **Estacas** (30 filas): Listado de estacas disponibles
- **Puntales chapa** (30 filas): Puntales con refuerzo de chapa
- **Puntales Strut** (81 filas): Puntales tipo Strut
- Función: Catálogos para referencias, búsquedas de precios
- Estructura: Una columna con descripciones de componentes

#### 12. **TARIFAS, TABLA DE CÁLCULO, DESGLOSE DE MATERIAL** (vacías)
- Hojas reservadas/no utilizadas actualmente

#### 13. **Hoja1** (vacía)
- Hoja de trabajo temporal sin datos

---

## 2. ESTRUCTURA DE DATOS - TABLA PRECIOS

### ZONA 1: ENCABEZADO Y CONFIGURACIÓN (Filas 1-10)

| Celda | Concepto | Valor Ejemplo | Tipo | Descripción |
|-------|----------|---------------|------|-------------|
| **B1-V1** | Encabezado de cliente | NOMBRE CLIENTE: PROTAGONIS T13 | Texto | Identificación del proyecto |
| **D2** | TARIFA (Margen) | 0.3 | Número | 30% = margen beneficio por defecto |
| **D3** | Largo del túnel | 34 | Número (m) | Longitud total en metros |
| **D4** | Distancia entre patas | 2 | Número (m) | Espaciado de patas |
| **D5** | Número de túneles | 16.5 | Número | Cantidad de túneles a construir |
| **D6** | Número de parcelas | 4 | Número | Cantidad de parcelas |
| **D7** | Ancho de túnel | 9 | Número (m) | Ancho interior |
| **D8** | MT² REAL CUBIERTO | Fórmula: =D3×D7×D5×D6 | Fórmula | Superficie total (m²) |
| **D10** | Tipo de túnel | Reforzado | Texto | Selector: "Reforzado" o similar |
| **D11** | Top berries | Sí/No | Lista validación | Variante de estructura |
| **D13** | Altura de la pata | 2.5 | Número (m) | - |
| **D14** | Longitud que se clava | 1 | Número (m) | - |
| **D15** | Diámetro y espesor pata | 50X1,5MM | Texto/Lista | Especificación técnica |

**Fórmulas clave de esta zona:**
- D8 = D3 × D7 × D5 × D6 (superficie cubierta)
- E8 = D8 / 10000 (conversión a hectáreas)
- F8 = ((E9 / E8)) - 1 (porcentaje de diferencia de terreno)

---

## 3. ESTRUCTURA DE DATOS - COMPONENTES PRINCIPALES (Filas 22-34)

### Componentes Modulares con Activación Condicional

La hoja tiene 13 componentes principales. Cada uno:
- Se **activa/desactiva** mediante Sí/No en columna E
- Si está activo (Sí), se suma su costo a D35 (COSTE TOTAL)
- Si está inactivo (No), contribuye 0

| Fila | Componente | Parámetro Activación | Fórmula de Costo | Estado Actual |
|------|------------|----------------------|------------------|---------------|
| 22 | ESTRUCTURA ARCO + PATA + PUNTAL + ESTACA | E22 | =IF(E22="Sí",SUM(M43),0) | Sí |
| 23 | PATA PINTADA MAGNELI | E23 | =IF(E23="Sí",E45×0.5,0) | Sí |
| 24 | REFUERZO LATERAL | E24 | =IF(E24="Sí",M56,0) | Sí |
| 25 | REFUERZO CENITAL | E25 | =IF(E25="Sí",M62,0) | Sí |
| 26 | PLÁSTICO | E26 | =IF(E26="Sí",M74,0) | Sí |
| 27 | CUERDA | E27 | =IF(E27="Sí",M75,0) | Sí |
| 28 | OMEGA PERIMETRAL CON REDUCTOR | E28 | =IF(E28="Sí",M76,0) | No |
| 29 | OMEGA PERIMETRAL SIN REDUCTOR | E29 | =IF(E29="Sí",SUM(M77:M83),0) | No |
| 30 | OMEGA SOLO PERFIL | E30 | =IF(E30="Sí",SUM(M77:M80,M83),0) | No |
| 31 | PUERTA FRONTAL CON PLÁSTICO | E31 | =IF(E31="Sí",SUM(M86:M103),0) | No |
| 32 | CANAL GALVANIZADO DESAGÜE | E32 | =IF(E32="Sí",M104,0) | No |
| 33 | ACCESORIOS | E33 | =IF(E33="Sí",M117,0) | Sí |
| 34 | DOBLADO DE ARCOS EN DESTINO | E34 | =IF(E34="Sí",M14,0) | Sí |

**Totalizadores:**
- **D35** = SUM(D22:D34) → Costo total de componentes
- **F38** = SUM(F22:F33) → Beneficio total sin componentes

---

## 4. ESTRUCTURA DE CÁLCULO DE PRECIO

### Patrón General (Filas 44-99)

Cada componente/material sigue este patrón de cálculo en COLUMNAS C→E→F→H→I→K→L→M:

```
COLUMNA    CONCEPTO              FÓRMULA/CÁLCULO
-----------------------------------------------------------
C          Cantidad Base         Número o Fórmula de cálculo geométrico
D          Selector/Especif.     Referencia a D15, D13, etc.
E          Cantidad Ajustada     Fórmula con factor de corrección
F          Precio Unitario       VLOOKUP a tabla Q:R (lookup por D)
G          Factor Adicional      Ajuste específico (0.5, factor de etc.)
H          Costo Base            = C × F + G (costo material base)
I          Margen Beneficio      Referencia a D2 o constante (0.3)
K          PVP Unit.             = H × (1 + I)
L          Costo Total Unit.     = E × H
M          COSTO FINAL           = E × K (cantidad × PVP)
```

### Resumen de Columnas

| Col | Nombre | Contenido | Validación |
|-----|--------|-----------|-----------|
| A | | Descripciones de cliente | Texto |
| B | CLIENTE | Cliente/proyecto | Texto |
| C | DESCRIPCIÓN | Nombre del componente | Texto |
| D | ESPECIFICACIÓN | Valor específico (material, diámetro) | VLOOKUP |
| E | CANTIDAD AJUSTADA | Cantidad a usar con correcciones | Fórmula |
| F | PRECIO UNITARIO | Costo por unidad | VLOOKUP a Q:R |
| G | FACTOR/AJUSTE | Bonificación o descuento | Número |
| H | COSTO | E × F + G | Fórmula |
| I | BENEFICIO % | Margen a aplicar | Número |
| K | PVP UNITARIO | Precio de venta unitario | Fórmula |
| L | COSTO TOTAL | Costo material (cantidad × precio) | Fórmula |
| M | COSTO FINAL | Cantidad × PVP (costo + beneficio) | Fórmula |
| N | GALGA/FACTOR | Galgas u otro factor | VLOOKUP a U:V |
| O | DESGLOSE | Cantidad × precio × galga | Fórmula |

---

## 5. FÓRMULAS Y LÓGICA DE NEGOCIO

### Categorías de Fórmulas

#### A) Fórmulas Geométricas (Calculan cantidades)

| Fila | Concepto | Fórmula |
|------|----------|---------|
| 44 | Arco desarrollo | =IF(D11="NO", VLOOKUP(D7,'Desarrollo arcos'!A2:B14,2,FALSE), VLOOKUP(D7,'Desarrollo arcos'!A18:B27,2,FALSE)) |
| 45 | Pata altura | =((D3/D4+1)×(D5+1)×D6)×(1+F8) |
| 57 | Cruceta | =((((D3/D4)+1)×2)×D6)×(1+F8) |
| 63 | Puntales laterales | =E44 - E66 (derivada) |
| 74 | Plástico | =(VLOOKUP(J11,'Cálculo plástico'!A2:B5,2,FALSE))×(D3+7)×D5×D6×D12 |
| 75 | Cuerda | =(700×D8)/10000 |

#### B) Fórmulas de Consulta (VLOOKUP)

Buscan precios en tablas de referencia:

```
=VLOOKUP(D[row], $Q$45:$R$69, 2, FALSE)  → Precio unitario
=VLOOKUP(D[row], $U$45:$V$62, 2, FALSE)  → Galga/factor
=VLOOKUP(D[row], $Q$45:$S$69, 3, FALSE)  → Tercera columna
```

**Tablas de referencia:**
- Q:R (45:69) → Material → Precio
- U:V (45:62) → Especificación → Galga
- Q:S (45:69) → Material → Precio + Factor

#### C) Fórmulas de Costo (H)

```
H[row] = (C[row] × F[row]) + G[row]
```

Ejemplo: H44 = (C44×F44)+G44

#### D) Fórmulas de PVP (K)

```
K[row] = H[row] × (1 + I[row])
```

Aplica margen de beneficio (30% por defecto)

#### E) Fórmulas de Costo Final (M)

```
M[row] = E[row] × K[row]
O[row] = E[row] × C[row] × N[row]  (costo con galga)
```

#### F) Fórmulas Condicionales (IF)

Activación de componentes:

```excel
=IF(E22="Sí", SUM(M43), 0)
=IF(D11="NO", VLOOKUP(...), VLOOKUP(...))
```

### Lógica de Sumatorios

```
Fila 43: M43 = SUM(M44:M55)   (Suma estructura base)
Fila 56: M56 = SUM(M57:M61)   (Suma refuerzo lateral)
Fila 62: M62 = SUM(M63:M72)   (Suma refuerzo cenital)
Fila 73: M73 = SUM(M74:M75)   (Suma plástico+cuerda)
Fila 76: M76 = SUM(M77:M84)   (Suma omega)
Fila 85: M85 = SUM(M86:M103)  (Suma puerta)
Fila 104: M104 = SUM(M105:M110) (Suma canal)
Fila 117: M117 = SUM(M118:M122) (Suma accesorios)

Fila 35: D35 = SUM(D22:D34)   (Total componentes)
```

---

## 6. VALIDACIONES Y RESTRICCIONES

### Validaciones de Datos Configuradas

| Rango | Tipo | Fuente/Opciones | Propósito |
|-------|------|-----------------|----------|
| D11 | Lista | "Sí, NO" | Activar variante Top berries |
| E22:E34 | Lista | "Sí, NO" | Activar/desactivar componentes |
| D15, D17, D20 | Lista | $Q$45:$Q$61 | Especificaciones de patas |
| D19 | Lista | $Q$45:$Q$62 | Especificaciones extendidas |
| D56, D63, D66:D68, D86, D90:D91, D100:D101 | Lista | $Q$35:$Q$40 | Referencias de componentes |
| D53:D55, D59:D62, D64:D65, D69:D72, D74:D75, D88:D89, D93:D94 | Validación (restricción) | Rango personalizado | Restricción de valores |

### Reglas de Negocio Implícitas

1. **Margen de beneficio fijo**: 30% (D2) - aplicado a todos los materiales
2. **Ajuste por terreno**: Porcentaje de diferencia F8 se suma a cantidades para compensar variabilidad del terreno real vs. especificado
3. **Variantes de estructura**: IF(D11="NO",...) permite dos estructuras diferentes según Top berries
4. **Componentes modulares**: Cada componente se suma solo si está activado en columna E
5. **Factores de corrección**: Columna N (Galgas/Factor) ajusta cantidades finales

---

## 7. FLUJO DE DATOS

### Entrada de Datos

```
Usuario ingresa:
├── D2: Margen de beneficio (%)
├── D3: Largo del túnel (m)
├── D4: Distancia entre patas (m)
├── D5: Número de túneles
├── D6: Número de parcelas
├── D7: Ancho de túnel (m)
├── D10: Tipo de túnel
├── D11: Top berries (Sí/No)
├── D13: Altura de pata (m)
├── D15: Diámetro y espesor
└── E22:E34: Activación de componentes
```

### Procesamiento

```
Entrada → Cálculo geométrico → Buscar precios → Aplicar margen → Totales
   ↓            ↓                   ↓                  ↓            ↓
Parámetros   C, E, N cols    F, G cols          I, K cols       D35, M43:M117
              (cantidades)   (lookup precio)    (beneficio)     (totales)
```

### Salida de Datos

```
Componente 1: Fila 22-34 mostrar Si está activo
  → Desglose en filas 44-99 (cantidad, precio, costo)
  → Subtotal en M43, M56, M62, M73, M76, M85, M104, M117
  
RESULTADO FINAL:
├── D35: Costo total (suma todos componentes)
├── F38: Beneficio total
├── D37: Costo por m²
└── Presupuesto desglosado por material en columnas L y M
```

---

## 8. MATRIZ DE COMPONENTES

### Desglose Completo de Componentes

| ID | Componente | Fila Cálc. | Fila Totales | Cantidad (C) | Precio Unit. (F) | Costo Total (M) | Notas |
|-----|-----------|-----------|-------------|-----------|----------------|----------------|-------|
| 1 | Arcos | 44 | 43 | Fórmula (desarrollo) | VLOOKUP | E44×K44 | Base estructura |
| 2 | Patas | 45 | 43 | Fórmula ((L/D+1)×...) | VLOOKUP | E45×K45 | Columnas verticales |
| 3 | Cruceta | 57 | 56 | Fórmula (distancia) | VLOOKUP | E57×K57 | Refuerzo lateral |
| 4 | Puntales | 63-72 | 62 | Fórmula (derivada) | VLOOKUP | Suma M63:M72 | Varias variantas |
| 5 | Estacas | 77-83 | 76 | Fórmula (cantidad) | VLOOKUP | Suma M77:M83 | Fijación omega |
| 6 | Plástico | 74 | 73 | Fórmula (metros²) | VLOOKUP | E74×K74 | Cobertura |
| 7 | Cuerda | 75 | 73 | Fórmula (perímetro) | VLOOKUP | E75×K75 | Refuerzo perimetral |
| 8 | Puerta | 86-103 | 85 | Varias | VLOOKUP | Suma M86:M103 | Acceso frontal |
| 9 | Canal | 105-110 | 104 | Varias | VLOOKUP | Suma M105:M110 | Desagüe |
| 10 | Accesorios | 118-122 | 117 | Varias | Constantes | Suma M118:M122 | Tornillos, tuercas, etc. |

