# Modelo geométrico y pares externos de Fuerza PC16

## Qué representa

El atlas reconstruye 120 poses por ciclo a partir de las trayectorias del maniquí. Calcula seis magnitudes angulares geométricas: flexión del codo, flexión de la rodilla, ángulo de cadera, orientación del brazo respecto a la vertical, ángulo del tobillo y orientación del tronco respecto a la vertical. Solo muestra una magnitud si su recorrido en ese ciclo supera 3°. Son coordenadas del modelo animado; no son mediciones clínicas ni describen por sí solas el movimiento tridimensional completo de una articulación.

Para cada pose estima por separado el momento externo de gravedad alrededor de siete ejes: muñeca, codo, hombro, tobillo, rodilla, cadera y tronco respecto a la cadera. No suma esos momentos entre articulaciones. La relación básica de cada contribución es:

```text
τ = r × (m g)
```

`r` va desde la articulación hasta el centro de masa del segmento; `m g` es su peso. El resultado que se presenta es el valor absoluto de la proyección del momento sobre un eje local aproximado. Se expresa en N·m y cambia con la postura, la masa segmentaria asumida y la carga configurada.

## Supuestos del modelo

- Gravedad: 9,8066 m/s², vertical hacia abajo.
- Las posiciones de los centros de masa se aproximan mediante fracciones fijas de cada segmento.
- Masas de referencia: brazo 1,864572 kg; antebrazo 1,534315 kg; mano 0,44 kg; muslo 7 kg; pierna inferior 3,3 kg; pie 1 kg; tronco 30 kg.
- Los ejes locales se forman con productos vectoriales entre segmentos consecutivos. Si la pose está casi alineada y no define bien un eje, se usa un eje de reserva global.
- El punto de aplicación de la carga cambia según el tipo de ejercicio: mano/antebrazo, pierna, rodilla o zona del tronco. La masa y la distancia se pueden modificar en los controles cuando el tipo de ejercicio lo permite.

## Qué no calcula

Es una estimación estática externa de gravedad. No calcula pares musculares internos, fuerzas de tendones o articulaciones, aceleración, inercia, técnica real, reacción del suelo ni fuerzas de poleas, cables, máquinas o apoyos. Por eso no equivale a la fuerza que debe producir un músculo y no predice lesión, esfuerzo percibido ni una carga segura.

En ejercicios con máquinas o apoyos, omitir sus fuerzas puede cambiar mucho el resultado real. Las cifras sirven para explorar cómo la geometría y la gravedad afectan al maniquí bajo estos supuestos; no son prescripción de entrenamiento.

## Implementación

Los ángulos y poses se construyen en `transferir.js`; el cálculo de pares externos está en `biomecanica.js` (`momentosArticulares15`); `atlas.js` presenta las tarjetas y las curvas sincronizadas con la fase de la animación.
