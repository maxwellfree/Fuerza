# Fuerza Personal · PC y Android

Aplicación experimental en español para organizar entrenamientos de fuerza y cardio. Incluye una biblioteca de 132 ejercicios, demostraciones anatómicas 3D, perfiles locales e historial exportable. La planificación está dirigida a adultos y no ofrece diagnóstico ni predice lesiones.

## Versiones fuente

- **PC 1.6**: abre [`PC/index.html`](PC/index.html) después de descargar y extraer el repositorio completo. Requiere WebGL 2.
- **Android 1.6.1**: el proyecto Gradle está en la raíz y usa `versionCode 9`. Requiere Android 8 o posterior, Android SDK Platform 36 y JDK 17 o 21. Consulta [`docs/COMPILAR.md`](docs/COMPILAR.md). Este repositorio publica el código fuente, no un APK.
- **Descargas**: el sitio de Enrique ofrece ZIP preparados para PC y Android en su sección Descargas.

## Ángulos y momentos del atlas

PC 1.6 obtiene 120 poses por ciclo. Presenta hasta seis magnitudes angulares geométricas cuando cambian más de 3°: codo, rodilla, cadera, orientación del brazo, tobillo y tronco. También estima por separado el momento externo de gravedad en muñeca, codo, hombro, tobillo, rodilla, cadera y tronco respecto a la cadera.

Cada contribución sigue `τ = r × (m·g)` y se proyecta sobre un eje articular aproximado. Las masas segmentarias son valores de referencia; el usuario puede configurar la carga donde el tipo de ejercicio lo permite. Las tarjetas y curvas muestran estimaciones estáticas externas, no pares musculares internos. Se omiten fuerzas de cables, poleas, máquinas, apoyos y reacciones del suelo, además de aceleraciones e inercias. Lee el método completo en [`docs/FISICA.md`](docs/FISICA.md).

## Uso y datos

El historial permanece en el dispositivo. Las exportaciones JSON contienen datos personales y no están cifradas; consérvalas en privado. Las reglas de progresión y el modelo mecánico son experimentales.

## Créditos

Programado por **Enrique Manuel Moreno Perez**. Los modelos Human Muscle Rig de Robin Neubauer se distribuyen bajo CC BY 4.0 y se adaptan desde BodyParts3D. Three.js está bajo MIT. Los detalles y licencias están en `PC/vendor/` y en la sección Acerca del programa.
