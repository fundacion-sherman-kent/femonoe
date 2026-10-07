@echo off
chcp 65001 >nul
title FEMONOE - Rellenar la historia de hechos
cd /d "%~dp0"

echo.
echo   ============================================================
echo     FEMONOE - Rellenar la historia de hechos
echo   ============================================================
echo.
echo   QUE HACE
echo     Vuelve a bajar un ano de hechos de GDELT y recalcula las
echo     dos series de protestas y violencia para los 33 Estados.
echo.
echo   PARA QUE
echo     Cuatro Estados del Caribe figuraban en CERO por un error de
echo     emparejamiento de nombres, ya corregido. Esto les devuelve
echo     la historia, que es lo que el detector usa de linea de base:
echo     Trinidad y Tobago, San Vicente, Antigua y Barbuda, y
echo     San Cristobal y Nieves.
echo.
echo   CUANTO TARDA Y QUE CUESTA
echo     Unos 23 minutos y 1,9 GB de descarga. No cuesta nada:
echo     corre en esta computadora, no en el robot.
echo     Se puede cortar cuando quiera con Ctrl+C y lo que se bajo
echo     queda guardado.
echo.
echo   AL TERMINAR
echo     Sube los dos archivos al deposito, y nada mas que esos dos.
echo.
echo   ------------------------------------------------------------
echo     Cierre esta ventana si no quiere hacerlo ahora.
echo   ------------------------------------------------------------
echo.
pause

echo.
python rellenar_historia.py 365 --subir
echo.
echo   ============================================================
echo     Termino. Puede cerrar la ventana.
echo   ============================================================
pause
