# Build Android · English

Requirements: JDK 17 or 21, Android SDK Platform 36, and Internet access for the first setup. The project does not bundle the SDK or JDK.

## Linux

From the Android project directory, run:

```sh
sh generar.sh
```

If the SDK is installed elsewhere, set `ANDROID_HOME`. If Java is not detected, set `JAVA_HOME` to the JDK directory.

## Windows

Open Android Studio once and install Android SDK Platform 36. Run `GENERAR.bat` from the project directory. Set `JAVA_HOME` and `ANDROID_HOME` if needed.

The script verifies the SHA-256 of the Gradle 8.11.1 wrapper, builds the `app` module in debug mode, and copies the APK to `Fuerza-Personal.apk`. Android Studio also writes it to `app/build/outputs/apk/debug/app-debug.apk`. No release signing key is included.
