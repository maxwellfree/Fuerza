# Compilar Android · Español

Requisitos: JDK 17 o 21, Android SDK Platform 36 y acceso a Internet durante la primera preparación. No hace falta incluir el SDK ni el JDK en el proyecto.

## Linux

Desde la carpeta del proyecto Android ejecuta:

```sh
sh generar.sh
```

Si el SDK está en otra ruta, define `ANDROID_HOME`. Si no se detecta Java, define `JAVA_HOME` apuntando al JDK.

## Windows

Abre Android Studio una vez y asegúrate de tener instalado Android SDK Platform 36. Desde la carpeta del proyecto ejecuta `GENERAR.bat`. Si hace falta, define `JAVA_HOME` y `ANDROID_HOME`.

El script verifica el SHA-256 del iniciador de Gradle 8.11.1, compila `app` en modo debug y copia el APK a `Fuerza-Personal.apk`. Android Studio también lo deja en `app/build/outputs/apk/debug/app-debug.apk`. No se incluye una clave de firma release.
