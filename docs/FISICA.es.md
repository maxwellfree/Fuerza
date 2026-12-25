# Modelo geométrico y pares externos · Español

## Qué representa

El atlas reconstruye 120 poses por ciclo a partir de las trayectorias del maniquí. Calcula seis magnitudes angulares geométricas: flexión del codo, flexión de la rodilla, ángulo de cadera, orientación del brazo respecto a la vertical, ángulo del tobillo y orientación del tronco respecto a la vertical. Solo muestra una magnitud si su recorrido en ese ciclo supera 3°. Son coordenadas del modelo animado; no son mediciones clínicas ni describen por sí solas todo el movimiento tridimensional de una articulación.

Para cada pose estima por separado el momento externo de gravedad alrededor de siete ejes: muñeca, codo, hombro, tobillo, rodilla, cadera y tronco respecto a la cadera. No suma esos momentos entre articulaciones. La relación básica de cada contribución es:

```text
τ = r × (m g)
```

`r` va desde la articulación hasta el centro de masa del segmento; `m g` es su peso. El valor mostrado es la magnitud absoluta de la proyección del momento sobre un eje local aproximado. Se expresa en N·m y cambia con la postura, la masa segmentaria asumida y la carga configurada.

## Supuestos

- Gravedad: 9,8066 m/s², vertical hacia abajo.
- Las posiciones de los centros de masa se aproximan mediante fracciones fijas de cada segmento.
- Masas de referencia: brazo 1,864572 kg; antebrazo 1,534315 kg; mano 0,44 kg; muslo 7 kg; pierna inferior 3,3 kg; pie 1 kg; tronco 30 kg.
- Los ejes locales se forman con productos vectoriales entre segmentos consecutivos. Si una pose está casi alineada y no define bien un eje, se usa un eje global de reserva.
- El punto de aplicación de la carga cambia según el ejercicio: mano/antebrazo, pierna, rodilla o zona del tronco. La masa y distancia se pueden modificar cuando el ejercicio lo permite.

## Límites

Es una estimación estática externa de gravedad. No calcula pares musculares internos, fuerzas de tendones o articulaciones, aceleración, inercia, técnica real, reacción del suelo ni fuerzas de poleas, cables, máquinas o apoyos. Por eso no equivale a fuerza muscular y no predice lesión, esfuerzo percibido ni una carga segura.

En ejercicios con máquinas o apoyos, omitir sus fuerzas puede cambiar mucho el resultado real. Las cifras sirven para explorar cómo la geometría y la gravedad afectan al maniquí bajo estos supuestos; no son una prescripción de entrenamiento.

## Implementación

`transferir.js` construye ángulos y poses; `biomecanica.js` calcula los pares externos (`momentosArticulares15`); `atlas.js` presenta tarjetas y curvas sincronizadas con la animación.
