# Compilar Fuerza Personal 1.4

[Inicio](../README.md) · [Instaladores](../APK/) · [Uso](USO.md)

El proyecto usa Android SDK Platform 36, Android Gradle Plugin 8.10.1 y Gradle 8.11.1. Usa JDK 21 o 17. La primera compilación requiere conexión a Internet. El iniciador incluido descarga el archivo de arranque de Gradle y verifica su suma SHA-256.

## Ubuntu

En Android Studio, abre SDK Manager e instala Android SDK Platform 36. Los comandos siguientes suponen JDK 21 y la ubicación habitual del SDK. Si has descargado el ZIP de GitHub, descomprímelo y abre un terminal dentro de la carpeta que contiene `generar.sh`. Si prefieres Git, descarga el proyecto así:

```bash
git clone https://github.com/maxwellfree/Fuerza.git
cd Fuerza
```

Desde la raíz del proyecto ejecuta

```bash
export ANDROID_HOME="$HOME/Android/Sdk"
export JAVA_HOME="/usr/lib/jvm/java-21-openjdk-amd64"
sh generar.sh
```

Busca el mensaje **BUILD SUCCESSFUL** y el archivo `Fuerza-Personal.apk` en la raíz.

## Windows

Descomprime el proyecto. Configura JAVA_HOME para el JDK y ANDROID_HOME para el SDK de Android. Ejecuta `GENERAR.bat`. Si falla, ábrelo desde una consola para ver el mensaje completo.

## Diagnóstico

- **Falta Platform 36**. Comprueba que exista `$ANDROID_HOME/platforms/android-36/android.jar`.
- **Java incorrecto**. Comprueba `"$JAVA_HOME/bin/java" -version` y `"$JAVA_HOME/bin/javac" -version`.
- **Avisos de API obsoleta**. Revisa el resultado final. Los avisos por sí solos no implican que haya fallado la compilación.
- **No se instala sobre una versión anterior**. Verifica que el identificador sea `ws.moreno.fuerza.personal`, la firma coincida y el código de versión sea compatible. Esta edición utiliza versionCode 5. Para continuar una instalación de pruebas usa la misma cuenta del equipo que la firmó y conserva su clave de depuración.

## Antes de compartir

Prueba la creación de un perfil ficticio, las animaciones 3D, los cambios de intervalo, el botón Atrás y la exportación e importación de una copia de prueba. Sigue las [instrucciones de publicación](../APK/README.md).
