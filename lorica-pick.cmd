@echo off
setlocal EnableDelayedExpansion
set "RECENT=C:\workspace\lorica-home\recent.txt"
cd /d C:\workspace
set i=0
if exist "%RECENT%" (
  for /f "usebackq delims=" %%D in ("%RECENT%") do (
    if exist "%%D\" (
      set /a i+=1
      set "P!i!=%%D"
      set "SEEN_%%D=1"
      echo   !i!. %%D
    )
  )
)
for /d %%D in (*) do (
  if not "!SEEN_%%D!"=="1" (
    set /a i+=1
    set "P!i!=%%D"
    echo   !i!. %%D
  )
)
echo.
set /p "N=Project number: "
set "PROJ=!P%N%!"
if "%PROJ%"=="" (echo Invalid choice & exit /b 1)
set "SBX=%PROJ: =-%"
set "SBX=%SBX:.=-%"
for %%L in (a b c d e f g h i j k l m n o p q r s t u v w x y z) do set "SBX=!SBX:%%L=%%L!"
> "%RECENT%.tmp" echo %PROJ%
if exist "%RECENT%" findstr /v /x /i /c:"%PROJ%" "%RECENT%" >> "%RECENT%.tmp"
move /y "%RECENT%.tmp" "%RECENT%" >nul
call C:\workspace\lorica-home\lorica-sandbox.cmd "%PROJ%" "%SBX%" || exit /b 1
lor run "%SBX%"
