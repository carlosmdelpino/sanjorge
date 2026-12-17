# ESPECIFICACIÓN TÉCNICA - PARTE 3: DIAGRAMAS Y FLUJOS

---

## DIAGRAMA 1: ARQUITECTURA GENERAL DEL EXCEL

```
┌─────────────────────────────────────────────────────────────────┐
│                    tablaMacrotunel.xlsx                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  ENTRADA DE PARÁMETROS (Filas 1-10)                        │  │
│  │  ├─ D2: Tarifa/Margen (0.3)                                │  │
│  │  ├─ D3: Largo túnel (34 m)                                 │  │
│  │  ├─ D4: Distancia patas (2 m)                              │  │
│  │  ├─ D5: Nº túneles (16.5)                                  │  │
│  │  ├─ D6: Nº parcelas (4)                                    │  │
│  │  ├─ D7: Ancho túnel (9 m)                                  │  │
│  │  ├─ D11: Top berries (Sí/No)                               │  │
│  │  ├─ D13: Altura pata (2.5 m)                               │  │
│  │  └─ D15: Especificación (50X1,5MM)                         │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  CÁLCULOS DERIVADOS (Filas 8-9)                            │  │
│  │  ├─ D8 = D3×D7×D5×D6 (Superficie total)                    │  │
│  │  ├─ E8 = D8/10000 (Hectáreas)                              │  │
│  │  └─ F8 = (E9/E8)-1 (Ajuste terreno %)                      │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  CÁLCULO DE CANTIDADES (Filas 44-99)                       │  │
│  │  ├─ C: Cantidad base (números)                             │  │
│  │  ├─ E: Cantidad ajustada (Fórmula × (1 + F8))              │  │
│  │  └─ Aplica factor de corrección por terreno                │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  BÚSQUEDA DE PRECIOS (Filas 44-99)                         │  │
│  │  ├─ F = VLOOKUP(D[row], $Q$45:$R$69, 2, FALSE)             │  │
│  │  └─ Busca en tablas de referencia (Q:R, U:V)               │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  CÁLCULO DE COSTO BASE (Filas 44-99)                       │  │
│  │  ├─ H = C×F + G (Costo base)                               │  │
│  │  └─ G es factor adicional/bonificación                     │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  APLICACIÓN DE MARGEN (Filas 44-99)                        │  │
│  │  ├─ I = D2 (Margen, típicamente 0.3)                       │  │
│  │  ├─ K = H×(1+I) (PVP unitario)                             │  │
│  │  └─ M = E×K (Costo total con margen)                       │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  COMPONENTES ACTIVABLES (Filas 22-34)                      │  │
│  │  ├─ 13 componentes modulares                               │  │
│  │  ├─ Cada uno: IF(E[row]="Sí", SUM(M[subtotal]), 0)        │  │
│  │  └─ Si inactivo (No) → contribuye 0                        │  │
│  └────────────────────────────────────────────────────────────┘  │
│          ↓                                                         │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  RESULTADO FINAL (Filas 35-38)                             │  │
│  │  ├─ D35 = SUM(D22:D34) (Costo total)                       │  │
│  │  ├─ F38 = Beneficio total                                  │  │
│  │  ├─ D37 = D35/D8 (Costo por m²)                            │  │
│  │  └─ Presupuesto completo desglosado                        │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

---

## DIAGRAMA 2: FLUJO DE UN COMPONENTE (Ejemplo: ESTRUCTURA BASE)

```
                        COMPONENTE: ESTRUCTURA ARCO + PATA + PUNTAL + ESTACA
                        ═══════════════════════════════════════════════════════
                                                    │
                        ┌───────────────────────────┴────────────────────────┐
                        │                                                    │
                        ▼                                                    ▼
                    FILA 22 (Selector)                              COMPONENTE ACTIVO?
                    E22 = "Sí"                                      E22 = "Sí" ✓
                        │                                                    │
                        └────────────────────────┬─────────────────────────┘
                                                 │
                        ┌────────────────────────▼──────────────────────────┐
                        │  DETALLE: Filas 44-55 (Subitems)                  │
                        │  ═════════════════════════════════════════════════ │
                        │                                                    │
                        │  Fila 44: ARCO CURVADO                             │
                        │  ├─ C44 = VLOOKUP(D7) → desarrollo arco            │
                        │  ├─ E44 = ((D3/D4+1)×D5×D6)×(1+F8) → 100 unidades  │
                        │  ├─ F44 = VLOOKUP(D44, $Q$45:$R$69, 2) → 15.50 €   │
                        │  ├─ H44 = (100×15.50)+0 = 1550 €                   │
                        │  ├─ I44 = 0.3 (margen 30%)                         │
                        │  ├─ K44 = 1550×1.3 = 2015 € (PVP)                  │
                        │  └─ M44 = 100×2015 = 201.500 € (Total)             │
                        │                                                    │
                        │  Fila 45: PATA MAGNELI                             │
                        │  ├─ E45 = ((D3/D4+1)×(D5+1)×D6)×(1+F8) → 110 un.   │
                        │  ├─ F45 = VLOOKUP(...) → 8.75 €                    │
                        │  ├─ H45 = (110×8.75)+0.5 = 963 €                   │
                        │  ├─ K45 = 963×1.3 = 1251.90 €                      │
                        │  └─ M45 = 110×1251.90 = 137.709 € (Total)          │
                        │                                                    │
                        │  Filas 46-55: (similares)                          │
                        │  ...                                               │
                        │                                                    │
                        └────────────────────────┬──────────────────────────┘
                                                 │
                        ┌────────────────────────▼──────────────────────────┐
                        │  SUBTOTAL COMPONENTE (Fila 43)                     │
                        │  M43 = SUM(M44:M55)                                │
                        │      = 201.500 + 137.709 + ... = 450.000 €         │
                        │  (Costo total estructura base)                     │
                        └────────────────────────┬──────────────────────────┘
                                                 │
                        ┌────────────────────────▼──────────────────────────┐
                        │  SUMA FINAL (Fila 22, Columna D)                   │
                        │  D22 = IF(E22="Sí", SUM(M43), 0)                   │
                        │      = IF(TRUE, 450.000, 0) = 450.000 €            │
                        │  ◄─ Este valor se suma a D35                       │
                        └────────────────────────────────────────────────────┘
```

---

## DIAGRAMA 3: ÁRBOL DE COMPONENTES

```
PRESUPUESTO TOTAL (D35)
│
├─ D22: ESTRUCTURA ARCO + PATA + PUNTAL + ESTACA ........... Si → M43 (450.000€)
│   │
│   └─ Filas 44-55 (Subitems)
│       ├─ M44: Arco curvado (100 × 20.15€ = 2.015€)
│       ├─ M45: Pata MAGNELI (110 × 12.52€ = 1.377€)
│       ├─ M46: Cuerno (110 × 2.86€ = 314€)
│       └─ ... (5 items más)
│
├─ D23: PATA PINTADA MAGNELI ............................. Si → E45 × 0.5
│   └─ Referencia a E45 multiplicado por factor 0.5
│
├─ D24: REFUERZO LATERAL ................................ Si → M56
│   │
│   └─ Filas 57-61
│       ├─ M57: Cruceta base
│       ├─ M58: Cruceta adicional
│       └─ M59-M61: (items adicionales)
│
├─ D25: REFUERZO CENITAL ................................ Si → M62
│   │
│   └─ Filas 63-72
│       ├─ M63-M65: Puntales esviados
│       ├─ M66-M68: Travesaños
│       └─ M69-M72: Crucetas techo
│
├─ D26: PLÁSTICO ....................................... Si → M74
│   │
│   └─ Fila 74: Lámina plástica (metros × precio)
│
├─ D27: CUERDA .......................................... Si → M75
│   │
│   └─ Fila 75: Cuerda perimetral (metros × precio)
│
├─ D28: OMEGA PERIMETRAL CON REDUCTOR ................... NO → 0
├─ D29: OMEGA PERIMETRAL SIN REDUCTOR ................... NO → 0
├─ D30: OMEGA SOLO PERFIL ............................... NO → 0
│
├─ D31: PUERTA FRONTAL CON PLÁSTICO ..................... NO → 0
│   │
│   └─ Filas 86-103 (componentes puerta)
│
├─ D32: CANAL GALVANIZADO DESAGÜE ....................... NO → 0
│   │
│   └─ Filas 105-110 (componentes canal)
│
├─ D33: ACCESORIOS ...................................... Si → M117
│   │
│   └─ Filas 118-122
│       ├─ Tornillos
│       ├─ Tuercas
│       └─ Otros accesorios
│
└─ D34: DOBLADO DE ARCOS EN DESTINO ..................... Si → M14 (0.1×D8)
    └─ Fila 14: Bonificación 10% de superficie

════════════════════════════════════════════════════════════════════════════
TOTAL (D35 = SUM(D22:D34)) ........................... 850.000€ (ejemplo)
```

---

## DIAGRAMA 4: FLUJO DE FÓRMULAS VLOOKUP

```
                         CONSULTA VLOOKUP
                         ════════════════════════════════════════════
                         
ESPECIFICACIÓN REQUERIDA
        │
        ▼
    D15 = "50X1,5MM"  ◄─── Usuario ingresa especificación
        │
        ├─────────────────────────────┐
        │                             │
        ▼                             ▼
    F44 busca en tabla          F57 busca en tabla
    $Q$45:$R$69                  $Q$45:$Q$61
        │                             │
        │  VLOOKUP                    │  VLOOKUP
        │  (D44, $Q$45:$R$69,         │  (D57, $Q$45:$Q$61,
        │   2, FALSE)                 │   2, FALSE)
        │                             │
        ▼                             ▼
    Resultado: 15.50€          Resultado: "50X1,5MM"
    (Precio unitario)           (Especificación)
        │
        └─────────────┬─────────────┘
                      │
                      ▼
        APLICACIÓN A CÁLCULO DE COSTO
        H44 = (C44 × 15.50) + G44
        K44 = H44 × (1 + I44)
        M44 = E44 × K44
```

---

## DIAGRAMA 5: MATRIZ DE DATOS - ESTRUCTURA DE PRECIO

```
     C          D          E           F          G          H         I         K          M
     │          │          │           │          │          │         │         │          │
DESCRIPCIÓN  ESPECIF  CANTIDAD+   PRECIO_U  FACTOR_AJUSTE COSTO_BASE  MARGEN   PVP_UNITARIO  COSTO_FINAL
─────────────────────────────────────────────────────────────────────────────────────────────────────────

Fila 44:
Arco curvado  D44    E44=...×(1+F8)  VLOOKUP  G44=0    H44=C×F+G    I44=0.3   K44=H×1.3    M44=E×K
                                                                            ↓
Fila 45:                                                                 D2=0.3
Pata MAGNELI  D45    E45=...×(1+F8)  VLOOKUP  G45=0.5  H45=C×F+G    I45=0.3   K45=H×1.3    M45=E×K
                                                                            ↓
Fila 46-55:                                                              Margen
Similar                                                                 copiado
                                                                        a I[row]

   ║          ║          ║           ║         ║          ║         ║         ║          ║
   ╚══════════╩══════════╩═══════════╩═════════╩══════════╩═════════╩═════════╩══════════╝
                              SUMA POR COLUMNA
                              ═════════════════════════════════════════════════════════
                              
     C43 = SUM(C44:C55)
     E43 = SUM(E44:E55)
     (etc para otras columnas)
     M43 = SUM(M44:M55) ◄─ SUBTOTAL COMPONENTE
```

---

## DIAGRAMA 6: CAMINO DE UN PARÁMETRO DE ENTRADA

```
Ejemplo: Usuario cambia D3 (Largo) de 34 a 40 metros

                        D3 = 40
                        │
                        ▼
                    D8 = D3×D7×D5×D6
                    D8 = 40×9×16.5×4 = 23.760 m²
                        │
                        ├─────────────────────────────────────────┐
                        │                                         │
                        ▼                                         ▼
                    E8 = D8/10000 = 2.376 Ha          F8 = (E9/E8)-1 = -0.126
                    (Hectáreas reales)                (Ajuste terreno negativo)
                        │
                        └────────────────────┬────────────────────┘
                                             │
                                             ▼
        ┌────────────────────────────────────────────────────────────┐
        │  TODAS las cantidades E[row] se recalculan:                │
        │  E44 = ((D3/D4+1)×D5×D6)×(1+F8)                            │
        │  E45 = ((D3/D4+1)×(D5+1)×D6)×(1+F8)                        │
        │  E57 = ((((D3/D4)+1)×2)×D6)×(1+F8)                         │
        │  ...                                                        │
        │                                                             │
        │  Resultado: Todas E[row] aumentan proporcionalmente        │
        └────────────────────────┬─────────────────────────────────┘
                                 │
                                 ▼
        ┌────────────────────────────────────────────────────────────┐
        │  Cambio en cascada:                                         │
        │  H[row] = C[row] × F[row] + G[row] (recalcula)             │
        │  K[row] = H[row] × (1 + I[row])    (recalcula)             │
        │  M[row] = E[row] × K[row]          (recalcula)             │
        │                                                             │
        │  Resultado: Presupuesto total cambia automáticamente       │
        └────────────────────────┬─────────────────────────────────┘
                                 │
                                 ▼
        ┌────────────────────────────────────────────────────────────┐
        │  Totales finales se recalculan:                             │
        │  M43 = SUM(M44:M55)                                        │
        │  M56 = SUM(M57:M61)                                        │
        │  ...                                                        │
        │  D35 = SUM(D22:D34)                                        │
        │                                                             │
        │  RESULTADO: Presupuesto COMPLETO actualizado              │
        └────────────────────────────────────────────────────────────┘
```

---

## DIAGRAMA 7: ÍNDICE DE REFERENCIAS CRUZADAS

```
ENTRADA (D2-D7, D11, D13-D15)
│
├─► D2  (Margen) ───────────────► I[todas] ─────► K[todas] ─────► M[todas] ─────► D35
│
├─► D3  (Largo) ───────────────► E44, E45, E57, E63, E64, E74, E75, ...
│                                           │
│                                           ▼
│                                       Todas las E[row]
│                                           │
├─► D4  (Distancia) ─────────► E44, E45, E57, E63, E80, ...
│                                       (cálculo de cantidad)
│
├─► D5  (Túneles) ───────────► E44, E45, E57, E63, E74, E75, ...
│                                       (multiplicador)
│
├─► D6  (Parcelas) ──────────► E44, E45, E57, E63, E74, E75, ...
│                                       (multiplicador)
│
├─► D7  (Ancho) ─────────────► D12=VLOOKUP(D7) ────► E74 (plástico)
│                                                   ► E44 (cantidad arco)
│
├─► D11 (Top berries) ──────► D12=IF(D11="NO", VLOOKUP(...), VLOOKUP(...))
│                                 ► E12 ► E44 ► ... (cadena)
│
├─► D15 (Especificación) ───► F44, F45, ... (VLOOKUP precio)
│                                 ► H44, H45, ... ► K, M
│
└─► E22:E34 (Componentes) ──► D22:D34 = IF(E[row]="Sí", M[row], 0)
                                 ► D35 = SUM(D22:D34)

════════════════════════════════════════════════════════════════════════════
CAMBIO EN CUALQUIER ENTRADA ◄─► RECÁLCULO EN CASCADA DE PRESUPUESTO COMPLETO
════════════════════════════════════════════════════════════════════════════
```

