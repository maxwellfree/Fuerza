#!/bin/sh
set -eu
cd "$(dirname "$0")"
for home in "${JAVA_HOME:-/nonexistent}" /opt/android-studio/jbr "$HOME/android-studio/jbr" "$HOME/Downloads/android-studio/jbr" "$HOME/Descargas/android-studio/jbr" /usr/lib/jvm/java-17-openjdk-amd64 /usr/lib/jvm/java-21-openjdk-amd64; do
 if [ -x "$home/bin/java" ] && [ -x "$home/bin/javac" ]; then JAVA_HOME="$home";export JAVA_HOME;break;fi
done
if [ -z "${JAVA_HOME:-}" ]; then echo "Indica JAVA_HOME con la ruta del JDK 17 o 21 de Android Studio.";exit 1;fi
export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}}"
if [ ! -f local.properties ] && [ ! -f "$ANDROID_HOME/platforms/android-36/android.jar" ]; then echo "Instala Android SDK Platform 36 desde SDK Manager o indica ANDROID_HOME.";exit 1;fi
"$JAVA_HOME/bin/java" Preparar.java
exec "$JAVA_HOME/bin/java" -classpath gradle/wrapper/gradle-wrapper.jar org.gradle.wrapper.GradleWrapperMain "$@"
