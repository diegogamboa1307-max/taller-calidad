# Unidad 2: Medición de la Calidad (Línea Base)

## 1. Evaluación con ISO/IEC 25010

| Característica ISO 25010 | Métrica | Meta | Valor actual | ¿Cumple? |
| :--- | :--- | :---: | :---: | :---: |
| **Mantenibilidad** | Complejidad ciclomática máx. | ≤ 5 | 3 (en `estado()`) | Sí |
| **Mantenibilidad** | Advertencias / errores de ESLint | 0 | 2 errores (`no-var`), 0 advertencias | No |
| **Fiabilidad** | Cobertura de ramas (`% Branch`) | ≥ 80 % | 25 % | No |
| **Adecuación funcional** | Defectos conocidos abiertos | 0 | 1 (`NaN` al pasar lista vacía `[]`) | No |
| **Proyecto** | Avance del tablero (GitHub Projects) | 100 % | 0 % (0/5 tareas completadas) | No |

## 2. Toma de decisiones basada en datos

1. **Priorizar pruebas de cobertura en `estado()`:** La cobertura de ramas actual es del **25 %** (muy por debajo de la meta del **80 %**), debido a que las líneas 13–16 (`Recupera` y `Reprobado`) no están ejecutadas; por lo tanto, se deben agregar casos de prueba unitaria para todos los rangos de notas antes de incorporar nuevas funcionalidades.
2. **Corregir el defecto de manejo de lista vacía (`NaN`):** En `calcularPromedio([])` la división `0 / 0` devuelve `NaN`, lo que afecta la adecuación funcional del sistema; se prioriza validar `notas.length === 0` y agregar una prueba unitaria específica para ese caso límite.
3. **Estandarizar la sintaxis moderna de JavaScript (`const`/`let`):** ESLint detectó **2 errores** por uso de `var` en `src/notas.js`; se decide reemplazar `var` por `let`/`const` y simplificar los condicionales anidados en `estado()` para mantener la mantenibilidad y dejar el análisis estático en **0 problemas**[cite: 11, 14, 16].
