# Comparación de articulaciones móviles y momentos · PC16

Se compararon rangos angulares automáticos de 120 fases por ciclo contra los dos ejes que `modeloBase15()` asigna a cada ejercicio. La comparación solo indica cobertura de los ejes modelados. No representa fuerzas reales ni demuestra que una articulación sin momento mostrado no reciba carga.

## Hallazgo principal

**37 de 132 ejercicios** tienen una o más medidas angulares móviles fuera de los ejes seleccionados para sus momentos. El modelo calcula momentos solo en dos referencias por ejercicio, con masa y carga simplificadas. No calcula momentos articulares para todos los segmentos móviles.

| Código | Ejercicio | Ejes de momento | Medidas móviles fuera del modelo |
|---|---|---|---|
| D027 | Patada de tríceps | hombro y codo | rodilla, cadera |
| D028 | Fondos de tríceps | hombro y codo | rodilla, cadera, tobillo |
| D038 | Elevación lateral tumbado | hombro y codo | tobillo |
| D053 | Flexiones | hombro y codo | tobillo, tronco |
| D054 | Fondos en paralelas | hombro y codo | cadera, tobillo, tronco |
| D064 | Dominadas | hombro y codo | cadera, tobillo, tronco |
| D066 | Dominadas supinas | hombro y codo | cadera, tobillo, tronco |
| D071 | Remo sentado | hombro y codo | cadera, tronco |
| D072 | Remo unilateral con mancuerna | hombro y codo | rodilla, cadera |
| D075 | Peso muerto con piernas rígidas | cadera y rodilla | tobillo |
| D076 | Peso muerto | cadera y rodilla | tobillo |
| D078 | Peso muerto sumo | cadera y rodilla | tobillo |
| D085 | Sentadilla con mancuernas | cadera y rodilla | tobillo |
| D086 | Sentadilla | cadera y rodilla | tobillo |
| D088 | Sentadilla frontal | cadera y rodilla | tobillo |
| D089 | Sentadilla de potencia | cadera y rodilla | tobillo |
| D090 | Prensa inclinada | cadera y rodilla | tobillo |
| D091 | Sentadilla hack | cadera y rodilla | tobillo |
| D096 | Buenos días | cadera y rodilla | tobillo |
| D100 | Elevación de talones unilateral | tobillo y antepié | codo, cadera, brazo |
| D101 | Elevación de talones con tronco inclinado | tobillo y antepié | codo, brazo |
| D102 | Elevación de talones sentado | tobillo y antepié | cadera |
| D103 | Elevación de talones sentado con barra | tobillo y antepié | codo, cadera |
| D105 | Zancadas | cadera y rodilla | tobillo |
| D109 | Puente de glúteos | cadera y rodilla | tobillo |
| D112 | Abducción en suelo | cadera y rodilla | codo, brazo |
| D128 | Inclinación lateral con mancuerna | caderas y hombros | codo |
| C003 | Extensión de tríceps contra la pared | hombro y codo | tobillo, tronco |
| C008 | Flexiones contra la pared | hombro y codo | tobillo, tronco |
| C009 | Flexiones con rodillas apoyadas | hombro y codo | rodilla, tronco |
| C010 | Retracción escapular de pie | hombro y codo | cadera, tronco |
| C013 | Sentadilla sin carga | cadera y rodilla | tobillo |
| C014 | Sentarse y levantarse de una silla | cadera y rodilla | tobillo |
| C015 | Subida al primer escalón | cadera y rodilla | codo, tobillo |
| C016 | Zancada atrás sin carga | cadera y rodilla | codo, tobillo |
| C018 | Puente con marcha alterna | cadera y rodilla | tobillo |
| C020 | Extensión alterna de brazo y pierna boca arriba | cadera y rodilla | brazo |

## Ejemplos visibles en las capturas

- **D116 · Flexión abdominal corta**. El ciclo mueve cadera, brazo y tronco. El modelo de tronco calcula momentos en caderas y hombros, pero describe que la gravedad no representa la resistencia al giro axial. El gráfico no calcula un momento de flexión del tronco como tal.
- **D125 · Elevación de piernas**. La cadera cambia 58,8°. El modelo asigna cadera y rodilla, por lo que incluye el eje de cadera, aunque falta mostrar ese ángulo en la captura anterior.
- **D102 · Elevación de talones sentado**. Se detecta movimiento de tobillo 17,8° y un cambio menor de cadera 6,6°. El modelo sí calcula momentos respecto a tobillo y antepié. El cambio de cadera queda fuera de esos dos ejes y debe presentarse como movimiento sin momento calculado por el modelo.
- **D086 · Sentadilla**. Hay recorrido de rodilla (80,2°), cadera (91,3°), tobillo (16,3°) y tronco (28,6°). El modelo actual muestra momentos de cadera y rodilla. No cubre el tobillo ni separa el movimiento de tronco.

## Conclusión operativa

La sección de ángulos y la sección de momentos contestan preguntas distintas. Deben vincularse por ejercicio, pero no presentar los dos momentos existentes como si resumieran la mecánica de todas las articulaciones móviles. Conviene mostrar por separado articulaciones móviles, ejes con momento calculado y articulaciones sin cálculo de momento disponible. Para convertir esto en una revisión anatómica final hay que inspeccionar las trayectorias y los supuestos de los 37 casos, además de los 11 ejercicios sin cambio >3° detectados en el primer informe.
