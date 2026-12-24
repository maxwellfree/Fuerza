# Fuerza Personal · PC y Android

Entrenador personal gratuito en español para el navegador del PC y Android 8 o posterior. Incluye una biblioteca de 132 ejercicios con demostraciones 3D, rutinas adaptadas al material disponible y seguimiento semanal.

[![Fuerza Personal · Vista previa animada de la aplicación](video/Presentacion.gif)](https://github.com/maxwellfree/Fuerza/raw/refs/heads/main/video/Fuerza.mp4)

**[Ver presentación con locución de Runway · MP4 · 1 min 28 s](https://github.com/maxwellfree/Fuerza/raw/refs/heads/main/Fuerza.mp4)** · [Subtítulos](video/Fuerza.srt)

Si el navegador descarga el vídeo, abre `Fuerza.mp4` con tu reproductor. La vista previa animada es silenciosa. [Subtítulos SRT](video/Fuerza.srt).

**Android 1.5.1 · PC 1.5 · En pruebas** · [Instaladores APK](APK/) · [Guía de uso](docs/USO.md) · [Compilar en Ubuntu o Windows](docs/COMPILAR.md)

## Android 1.5.1 · Código fuente

**[Descargar el proyecto Android 1.5.1](Versiones/1.5.1/Fuerza_Android_151.zip)** · [Compilación y actualización](LEEME.txt)

Incluye el entrenador integrado con el atlas, cuatro movimientos de cardio, medidas corporales opcionales, gestión de perfiles y referencias conservadoras de carga. El perfil de carga es experimental y no predice lesiones.

La raíz del repositorio contiene el proyecto Android 1.5.1. El APK de esta versión aún no se ha compilado ni probado en un teléfono. Antes de actualizar, exporta cada perfil desde Historial y conserva la firma de la aplicación instalada.

## Descargas de la versión 1.5

- [PC · ZIP](Versiones/1.5/Fuerza_PC15.zip) · Extrae y abre Fuerza_PC15/index.html.
- [Android · código para compilar](Versiones/1.5/Fuerza_Android_15.zip) · [Instrucciones](LEEME.txt). El APK anterior se conserva en APK. Comprueba la versión antes de instalarlo.

El atlas muestra dos modelos anatómicos y el maniquí de referencia en una esquina. Necesita WebGL 2. Durante el descanso puedes ver la serie siguiente. El historial añade una estimación experimental de cumplimiento por grupo. Consulta los créditos, las licencias y las referencias en Acerca del programa.

En Android, pulsa Configurar avisos del reloj durante una etapa. Revisa los permisos de notificación y alarmas. Verifica los avisos con la pantalla bloqueada en tu teléfono. El temporizador recupera la etapa actual. 

## Elige tu plataforma

- [PC · Abrir en el navegador](docs/PC.md)
- [Android · Instalar o actualizar](docs/ANDROID.md)

## Primeros pasos

1. En PC, extrae el proyecto y abre `PC/index.html`. En Android, abre [APK](APK/) y comprueba si hay un archivo con extensión `.apk`. Si solo aparece la guía, puedes [compilar desde el código fuente](docs/COMPILAR.md).
2. Crea un perfil, elige el material y completa **Evaluación**.
3. En **Hoy**, revisa el plan y las series por grupo muscular. En **Cardio**, elige una modalidad. El programa de carrera comienza con marcha.
4. Registra las sesiones y completa el test semanal para revisar la progresión.

## Datos y alcance

La aplicación guarda el historial en el dispositivo. Las copias JSON incluyen datos personales y de salud en texto sin cifrar. Guárdalas en privado. Evita publicar capturas o informes que identifiquen a usuarios.

La planificación está orientada a adultos. Las reglas de ajuste son experimentales. La aplicación no realiza diagnósticos ni sustituye una valoración profesional.

## Créditos

Programado por **Enrique Manuel Moreno Perez**.

Las láminas de *Strength Training Anatomy* de Frédéric Delavier sirvieron de referencia para 111 fichas. Otras 21 propuestas están adaptadas al hogar. La aplicación genera las demostraciones en 3D. En **Acerca del programa** se incluyen también el libro de Brad Schoenfeld sobre hipertrofia y once artículos científicos con sus DOI.

El repositorio contiene el código de la aplicación. Los libros, las láminas originales y las claves de firma quedan fuera del proyecto.
