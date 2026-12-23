# Instaladores para Android

Los instaladores disponibles son los archivos con extensión `.apk` de esta carpeta. Si solo ves este documento, aún no hay un instalador publicado. También puedes [compilar la aplicación](../docs/COMPILAR.md).

## Instalar o actualizar

1. Desde el teléfono, abre el APK de la versión elegida y pulsa el botón de descarga del archivo.
2. Si ya tienes la aplicación, exporta antes tu historial desde **Historial**. Conserva la copia en un lugar privado.
3. Abre el APK descargado. Comprueba su procedencia antes de aceptar la instalación. Si Android solicita permiso para esta fuente, puedes revocarlo al terminar.
4. Si falla una actualización, conserva la instalación anterior y comprueba la firma y el código de versión. Desinstalar puede borrar los datos locales.

## Añadir una compilación desde GitHub

Esta carpeta es pública. Desde un ordenador con permiso de escritura, abre [Subir archivos a APK](https://github.com/maxwellfree/Fuerza/upload/main/APK).

1. Elige únicamente el APK compilado. Para identificar una prueba puedes usar el nombre `Fuerza-Personal-1.4-debug.apk`.
2. Indica versión y tipo de compilación en el mensaje y confirma con **Commit changes**.
3. Descarga el archivo desde GitHub y compara su suma SHA-256 con la del original. En Ubuntu puedes usar `sha256sum Fuerza-Personal-1.4-debug.apk`.

El script incluido genera un APK de depuración. Para distribución estable prepara una compilación de lanzamiento con una firma propia y conserva la clave en privado. Nunca subas el almacén de claves, contraseñas ni historiales.
