@echo off
cd /d "%~dp0"
call gradlew.bat --no-daemon assembleDebug
if errorlevel 1 goto error
copy /Y "app\build\outputs\apk\debug\app-debug.apk" "Fuerza-Personal.apk"
if errorlevel 1 goto error
echo Listo. Copia Fuerza-Personal.apk al telefono.
pause
exit /b 0
:error
echo No se pudo compilar. Consulta LEEME.txt.
pause
exit /b 1
