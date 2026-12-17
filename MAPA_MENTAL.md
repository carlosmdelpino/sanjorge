# MAPA MENTAL - tablaMacrotunel.xlsx

**Visualización estructural del Excel**

---

## ÁRBOL COMPLETO DEL SISTEMA

```
┌──────────────────────────────────────────────────────────────────────┐
│                     tablaMacrotunel.xlsx                              │
│                   COTIZADOR DE MACROTÚNELES                           │
│                                                                        │
│  13 HOJAS │ 126 FILAS │ 22 COLUMNAS │ 450+ FÓRMULAS │ 100+ VLOOKUP  │
└──────────────────────────────────────────────────────────────────────┘
                                  ▼
        ┌─────────────────────────────────────────────────────┐
        │          HOJAS DEL LIBRO (13 total)               │
        ├─────────────────────────────────────────────────────┤
        │                                                      │
        │  ┌──────────────────────────────────────────┐       │
        │  │ PRINCIPALES (2)                          │       │
        │  │ ├─ TABLA PRECIOS (A1:V126) ◄─── Hoja 1   │       │
        │  │ │  └─ 50+ líneas de cálculo              │       │
        │  │ │  └─ 450+ fórmulas                      │       │
        │  │ └─ DIFERENCIA PROTAGONIST (Comparativa)  │       │
        │  └──────────────────────────────────────────┘       │
        │                                                      │
        │  ┌──────────────────────────────────────────┐       │
        │  │ SOPORTE (11)                             │       │
        │  │ ├─ Desarrollo arcos (lookup)             │       │
        │  │ ├─ Cálculo plástico (lookup)             │       │
        │  │ ├─ Arcos (catálogo 71 items)             │       │
        │  │ ├─ Patas (catálogo 114 items)            │       │
        │  │ ├─ Estacas (catálogo 30 items)           │       │
        │  │ ├─ Puntales chapa (catálogo 30 items)    │       │
        │  │ ├─ Puntales Strut (catálogo 81 items)    │       │
        │  │ ├─ TARIFAS, TABLA DE CÁLCULO (vacías)    │       │
        │  │ ├─ DESGLOSE (vacía)                      │       │
        │  │ └─ Hoja1 (vacía)                         │       │
        │  └──────────────────────────────────────────┘       │
        │                                                      │
        └─────────────────────────────────────────────────────┘
                                  ▼
        ┌─────────────────────────────────────────────────────┐
        │      TABLA PRECIOS - ESTRUCTURA INTERNA             │
        ├─────────────────────────────────────────────────────┤
        │                                                      │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 1: ENTRADA (Filas 1-10)            │        │
        │  │ 9 Parámetros configurables              │        │
        │  │ ├─ D2: Margen (0.3)                     │        │
        │  │ ├─ D3: Largo túnel (34 m)               │        │
        │  │ ├─ D4: Distancia patas (2 m)            │        │
        │  │ ├─ D5: Nº túneles (16.5)                │        │
        │  │ ├─ D6: Nº parcelas (4)                  │        │
        │  │ ├─ D7: Ancho (9 m)                      │        │
        │  │ ├─ D11: Top berries (Sí/No)             │        │
        │  │ ├─ D13: Altura pata (2.5 m)             │        │
        │  │ └─ D15: Especificación (50X1,5MM)       │        │
        │  └─────────────────────────────────────────┘        │
        │          ▼                                           │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 2: DERIVADOS (Filas 8-9)           │        │
        │  │ ├─ D8 = D3×D7×D5×D6 (Superficie)        │        │
        │  │ ├─ E8 = D8/10000 (Hectáreas)            │        │
        │  │ ├─ D9 = 20800 (Superficie extra)        │        │
        │  │ ├─ E9 = D9/10000 (Hectáreas extra)      │        │
        │  │ └─ F8 = (E9/E8)-1 (Ajuste terreno)      │        │
        │  └─────────────────────────────────────────┘        │
        │          ▼                                           │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 3: COMPONENTES (Filas 22-34)       │        │
        │  │ 13 Componentes modulares                │        │
        │  │ Cada uno: IF(E[row]="Sí", M[row], 0)   │        │
        │  │ ├─ Si/No: Estructura base               │        │
        │  │ ├─ Si/No: Pata pintada                  │        │
        │  │ ├─ Si/No: Refuerzo lateral              │        │
        │  │ ├─ Si/No: Refuerzo cenital              │        │
        │  │ ├─ Si/No: Plástico                      │        │
        │  │ ├─ Si/No: Cuerda                        │        │
        │  │ ├─ No: Omega c/reductor                 │        │
        │  │ ├─ No: Omega s/reductor                 │        │
        │  │ ├─ No: Omega solo perfil                │        │
        │  │ ├─ No: Puerta frontal                   │        │
        │  │ ├─ No: Canal desagüe                    │        │
        │  │ ├─ Si/No: Accesorios                    │        │
        │  │ └─ Si/No: Doblado arcos                 │        │
        │  └─────────────────────────────────────────┘        │
        │          ▼                                           │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 4: DETALLES (Filas 44-99)          │        │
        │  │ 50+ Líneas de cálculo de materiales     │        │
        │  │ Cada línea tiene estructura:            │        │
        │  │                                         │        │
        │  │ C: Cantidad base ──┐                    │        │
        │  │ D: Especificación ─┼─► F: Precio unit  │        │
        │  │ E: Cantidad adj. ──┤   G: Factor       │        │
        │  │                    └─► H: Costo base   │        │
        │  │                                         │        │
        │  │ I: Margen ─────────────► K: PVP unit   │        │
        │  │                                         │        │
        │  │ M: Costo final = E × K                  │        │
        │  │ L: Costo sin margen = E × H            │        │
        │  │ N: Galga/Factor (lookup)                │        │
        │  │ O: Desglose = E × C × N                │        │
        │  │                                         │        │
        │  └─────────────────────────────────────────┘        │
        │          ▼                                           │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 5: SUBTOTALES (Filas 43-117)       │        │
        │  │ Sumatorios de grupos de materiales      │        │
        │  │ ├─ M43 = SUM(M44:M55) [Estructura]      │        │
        │  │ ├─ M56 = SUM(M57:M61) [Lateral]         │        │
        │  │ ├─ M62 = SUM(M63:M72) [Cenital]         │        │
        │  │ ├─ M73 = SUM(M74:M75) [Plástico+cuerda] │        │
        │  │ ├─ M76 = SUM(M77:M84) [Omega]           │        │
        │  │ ├─ M85 = SUM(M86:M103) [Puerta]         │        │
        │  │ ├─ M104 = SUM(M105:M110) [Canal]        │        │
        │  │ └─ M117 = SUM(M118:M122) [Accesorios]   │        │
        │  └─────────────────────────────────────────┘        │
        │          ▼                                           │
        │  ┌─────────────────────────────────────────┐        │
        │  │ ZONA 6: RESULTADO (Filas 35-38)         │        │
        │  │ ├─ D35 = SUM(D22:D34)                   │        │
        │  │ │  PRESUPUESTO TOTAL                   │        │
        │  │ │                                      │        │
        │  │ ├─ D37 = D35/D8                         │        │
        │  │ │  Costo por m²                        │        │
        │  │ │                                      │        │
        │  │ ├─ F38 = Beneficio total                │        │
        │  │ │                                      │        │
        │  │ └─ Desglose completo en columnas L, M  │        │
        │  └─────────────────────────────────────────┘        │
        │                                                      │
        └─────────────────────────────────────────────────────┘
```

---

## FLUJO DE CÁLCULO DETALLADO

```
                    USUARIO INGRESA 9 PARÁMETROS
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Margen: 0.3 (30%)  │
                    │  Largo: 34 m        │
                    │  Ancho: 9 m         │
                    │  Nº túneles: 16.5   │
                    │  Nº parcelas: 4     │
                    │  ... (más)          │
                    └─────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
            ┌───────────────┐  ┌──────────────┐
            │  D8 = Área    │  │  F8 = Ajuste │
            │  = 19.656 m²  │  │  = 20.95%    │
            └───────────────┘  └──────────────┘
                    │               │
                    └───────┬───────┘
                            ▼
                ┌──────────────────────────┐
                │  CÁLCULO DE CANTIDADES   │
                │  E[row] = Fórmula        │
                │         × (1 + Ajuste)   │
                │                          │
                │  E44 = 100 arcos         │
                │  E45 = 110 patas         │
                │  E74 = 500 m de plástico │
                │  ... (50+ líneas)        │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  BÚSQUEDA DE PRECIOS     │
                │  F[row] = VLOOKUP        │
                │                          │
                │  F44 = 15.50 €/arco      │
                │  F45 = 8.75 €/pata       │
                │  F74 = 0.80 €/m          │
                │  ... (100+ vlookup)      │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  CÁLCULO DE COSTO BASE   │
                │  H[row] = C×F + G        │
                │                          │
                │  H44 = 100×15.50 = 1550€ │
                │  H45 = 110×8.75 = 962.5€ │
                │  ... (multiplicación)    │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  APLICACIÓN DE MARGEN    │
                │  K[row] = H × (1 + I)    │
                │                          │
                │  K44 = 1550 × 1.3        │
                │      = 2.015 €/unidad    │
                │  ... (margen 30%)        │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  COSTO TOTAL POR LÍNEA   │
                │  M[row] = E × K          │
                │                          │
                │  M44 = 100 × 2.015       │
                │      = 201.500 € TOTAL   │
                │  ... (cantidad × PVP)    │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  SUBTOTALES POR GRUPO    │
                │  M43 = SUM(M44:M55)      │
                │  M56 = SUM(M57:M61)      │
                │  ... (8 subtotales)      │
                │                          │
                │  Resultado: 650.000€     │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  COMPONENTES MODULARES   │
                │  D22 = IF(E22, M43, 0)   │
                │  D23 = IF(E23, ..., 0)   │
                │  ... (13 IF)             │
                │                          │
                │  Algunos: Sí → Suma      │
                │  Otros: No → 0           │
                └──────────────────────────┘
                            │
                            ▼
                ┌──────────────────────────┐
                │  PRESUPUESTO FINAL       │
                │  D35 = SUM(D22:D34)      │
                │                          │
                │  ☆ TOTAL: 805.000 € ☆    │
                └──────────────────────────┘
```

---

## CADENA DE DEPENDENCIAS CRÍTICAS

```
           ┌─────────────┐
           │    D2       │
           │   Margen    │
           │   (0.3)     │
           └──────┬──────┘
                  │
         ┌────────┴────────┐
         ▼                 ▼
     I[todas]  ◄─ Margen copia D2
         │
         ▼
     K[todas]  = H[todas] × (1 + I)
         │
         ▼
     M[todas]  = E[todas] × K[todas]
         │
         ▼
     ┌──────────────────┐
     │   D35 (TOTAL)    │
     └──────────────────┘


           ┌─────────────┐
           │    D3       │
           │   Largo     │
           │   (34 m)    │
           └──────┬──────┘
                  │
         ┌────────┼────────────────┐
         ▼        ▼                ▼
       D8     E44, E45, ...    D12 (IF)
   (Área)   (Cantidades)    (Desarrollo)
         │        │              │
         ▼        └──────┬───────┘
       F8              E74 (Plástico)
     (Ajuste)              │
         │                 ▼
         └────────┬────────M74 (Costo)
                  ▼
            E[todas] = Fórmula × (1 + F8)
                  │
                  ▼
            M[todas] = E × K
                  │
                  ▼
              D35 (TOTAL)
```

---

## MATRIZ DE TRANSFORMACIÓN

```
INPUT (Usuario) │ PROCESAMIENTO (Excel)      │ OUTPUT (Resultado)
════════════════════════════════════════════════════════════════════

D2: Margen      │                            │
D3: Largo       │                            │  D35: Presupuesto
D4: Distancia   │  450+ Fórmulas             │  D37: €/m²
D5: Túneles     │  100+ VLOOKUP              │  Desglose por
D6: Parcelas    │  13 Componentes            │  componente
D7: Ancho       │  50+ Líneas de cálculo     │  (L, M)
D11: Variante   │                            │
D13: Altura     │                            │  Comparativa
D15: Especif.   │                            │  vs pedido
                │                            │
E22-E34:        │                            │
Activación      │                            │
```

---

## CLASIFICACIÓN DE FÓRMULAS

```
                    450+ FÓRMULAS
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
    GEOMÉTRICAS      VLOOKUP         CONDICIONALES
    (~50 fórmulas)   (~100 búsquedas)  (~50 IF)
        │                │                │
        │                │                │
    E[row] =         F = VLOOKUP      D[row] = IF
    Cálculo de       Búsqueda de      Activación
    cantidades       precios          de componentes
        │                │                │
        ├─ Arcos         ├─ Materiales    ├─ D22-D34
        ├─ Patas         ├─ Especif.      └─ E22-E34
        ├─ Puntales      └─ Galgas
        ├─ Plástico
        └─ Cuerda
        
        │                │                │
        └────────────────┼────────────────┘
                         │
                    ┌────┴────┐
                    ▼         ▼
                CÁLCULO   SUMATORIOS
                DE COSTO  (~40 SUM)
                (~150 ×)      │
                    │         │
                    │         ├─ M43
                    │         ├─ M56
                    └─────┬───┤ M62
                          │   ├─ M73
                          ▼   │ M76
                      M[todas] ├─ M85
                          │    ├─ M104
                          │    └─ M117
                          │        │
                          └────┬───┘
                               ▼
                           D35 (TOTAL)
```

---

## SISTEMA DE VALIDACIONES

```
            ┌──────────────────────────┐
            │  VALIDACIONES DE ENTRADA │
            └──────────────┬───────────┘
                           │
            ┌──────────────┼──────────────┐
            ▼              ▼              ▼
        LISTAS        RESTRICCIONES   FÓRMULAS
        VALIDADAS     IMPLÍCITAS       GUARDADAS
            │              │              │
        D11, E22-E34   D2>0, D4>0,   Q:V (Precios)
        D15, D57       D3>0, D7>0   U:V (Galgas)
        (Si/No)        F8<100%      (Tablas ref)
        (Materiales)   (Límites)
```

---

## ARQUITECTURA RECOMENDADA PARA BD

```
           ┌────────────────────────┐
           │  PROYECTO              │
           │ (id, cliente, fecha)   │
           └────────┬───────────────┘
                    │
         ┌──────────┼──────────┬────────────┐
         ▼          ▼          ▼            ▼
    ┌─────────┐  ┌──────┐  ┌──────┐   ┌──────────┐
    │ESPECIF. │  │COMPON│  │PRECIO│   │PRESUPUES│
    │TÚNEL    │  │ACTIVO│  │MAT.  │   │TO        │
    └────┬────┘  └──┬───┘  └──┬───┘   └──────────┘
         │          │         │
    D3-D7, D11,  E22-E34   Q:R, U:V
    D13, D15                 │
         │          │         │
         └──────────┼─────────┘
                    │
                    ▼
         ┌────────────────────┐
         │ CÁLCULO            │
         │ ├─ Cantidad (E)    │
         │ ├─ Precio (F)      │
         │ ├─ Costo (H, K, M) │
         │ └─ Total (D35)     │
         └────────────────────┘
```

---

**Este mapa mental resume la complejidad de tablaMacrotunel.xlsx en visualización estructurada.**
