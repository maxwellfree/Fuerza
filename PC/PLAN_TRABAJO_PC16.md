# Plan de trabajo · Fuerza PC16

## Objetivo
Corregir la relación entre cada ejercicio, su animación, las articulaciones que se mueven y los datos mecánicos presentados. PC15 queda intacta. El trabajo se hace localmente en PC16 con scripts deterministas, sin servicios de IA.

## Fases y criterios de cierre

1. **Inventario técnico.** Mapear los 132 ejercicios, sus animaciones, instrucciones, asociaciones musculares y cálculos. Documentar fuentes, identificadores y supuestos. Cierre: inventario reproducible y campos ausentes identificados.
2. **Definición de movimiento.** Definir articulación móvil, umbral angular, estabilización, fases y lateralidad. Separar movimiento de articulación de carga/par calculado. Cierre: reglas aplicables a toda ficha.
3. **Auditoría de 132 ejercicios.** Muestrear de forma determinista los ciclos de animación, calcular ángulos articulares y rangos, cotejar instrucciones, y marcar anomalías. Cierre: matriz por ejercicio con movilidad, rangos, fases, lateralidad y observaciones.
4. **Corrección de movimiento.** Reparar datos o animaciones incongruentes y ocultar del resumen articulaciones sin cambio apreciable, dejando contexto de estabilización accesible cuando proceda. Cierre: etiquetas y animación concordantes.
5. **Vinculación mecánica.** Crear datos estructurados por ID con articulaciones/ejes, segmentos, apoyos, carga y aplicación, fases, grupos musculares como asociaciones, procedencia, supuestos, confianza y limitaciones. Cierre: cobertura de las 132 fichas y campos faltantes explícitos.
6. **Validación de cálculos.** Revisar unidades, ejes, signos, palancas, distribución bilateral, postura y correspondencia temporal de gráficas. Separar par externo estimado de par muscular interno. Cierre: cifras reproducibles y descritas correctamente.
7. **Interfaz.** Presentar articulaciones móviles y sus rangos; separar observaciones de animación, estimaciones y datos no calculados; corregir rótulos, gráficas y explicaciones. Cierre: cada resultado entendible y trazable.
8. **Verificación integral.** Comprobar enlaces entre 132 IDs, catálogo, animación y mecánica; revisar casos isométricos, unilaterales, alternados y de tronco; verificar controles y pantallas. Cierre: sin fichas huérfanas, excepciones documentadas y PC15 sin cambios.

## Hallazgo inicial
La herramienta `fisica.js` permite elegir hombro o codo de manera genérica y barre 0–180° sin conectar ese barrido con la animación del ejercicio. La rutina de flexión abdominal corta se describe en `app.js`, mientras las cifras de ángulos mostradas en la captura requieren rastreo adicional. Por tanto, no deben interpretarse como mediciones validadas del ciclo hasta completar el mapeo.

## Orden de ejecución
Inventario → regla de movimiento → auditoría → corrección de datos → validación de física → interfaz → verificación.
