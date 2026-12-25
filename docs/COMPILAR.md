# Compilar Fuerza Personal Android 1.6.1

El proyecto de Android está en la raíz del repositorio. Usa JDK 17 o 21, Android SDK Platform 36, Android Gradle Plugin 8.10.1 y Gradle 8.11.1. La primera preparación y compilación requieren conexión para descargar Gradle y las dependencias.

## Linux

Con el SDK en `~/Android/Sdk`:

```sh
export ANDROID_HOME="$HOME/Android/Sdk"
export JAVA_HOME="/usr/lib/jvm/java-17-openjdk-amd64"
sh generar.sh
```

También es válido JDK 21. El script comprueba y prepara el iniciador de Gradle, compila la variante debug y deja `Fuerza-Personal.apk` en la raíz del proyecto.

## Windows

Define `JAVA_HOME` para JDK 17 o 21 y `ANDROID_HOME` para el SDK con Platform 36. Ejecuta `GENERAR.bat` desde la raíz del proyecto.

## Android Studio

Ejecuta `java Preparar.java` desde la raíz con el JDK configurado. Abre esa misma carpeta, sincroniza Gradle y compila `app`.

## Publicación y actualización

El código fuente usa `applicationId ws.moreno.fuerza.personal`, `versionName 1.6.1` y `versionCode 9`. El APK debug no está firmado para distribución. Para actualizar una instalación existente, la compilación debe usar la misma firma. Exporta los perfiles antes de instalar y verifica la importación en un perfil de prueba.
