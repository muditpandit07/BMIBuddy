@echo off
title BMI Buddy Control Center
cls
echo ===================================================
echo            BMI BUDDY - SITE MANAGER
echo ===================================================
echo.
echo Please choose how you want to run BMI Buddy:
echo.
echo [1] Local Mode (Runs on http://127.0.0.1:3000)
echo [2] Presentation Domain Mode (Runs on http://bmibuddy.com:3000)
echo     (Requires running this bat file as Administrator)
echo [3] Shareable Network Mode (Allows other devices on your Wi-Fi to connect)
echo [4] Public Internet Mode (Generates a worldwide link for any device)
echo.
set /p opt="Enter option (1-4): "

cd /d "%~dp0"

:: Make sure node_modules are installed
if not exist node_modules (
    echo Installing dependencies...
    call npm install
)

if "%opt%"=="1" (
    cls
    echo Starting Local Server...
    start "" "http://127.0.0.1:3000/index.html"
    node server.js
)

if "%opt%"=="2" (
    cls
    echo Setting up local domain "bmibuddy.com"...
    :: Check for admin rights
    net session >nul 2>&1
    if %errorLevel% == 0 (
        findstr /C:"bmibuddy.com" %WINDIR%\System32\drivers\etc\hosts >nul
        if %errorLevel% neq 0 (
            echo Adding mapping to hosts file...
            echo 127.0.0.1 bmibuddy.com >> %WINDIR%\System32\drivers\etc\hosts
        )
        echo Local domain mapped successfully!
        start "" "http://bmibuddy.com:3000/index.html"
        node server.js
    ) else (
        echo.
        echo ERROR: You must right-click this start.bat and select "Run as Administrator" to map bmibuddy.com!
        echo.
        pause
    )
)

if "%opt%"=="3" (
    cls
    echo Checking your Local IP address...
    for /f "tokens=4 delims= " %%i in ('route print ^| findstr 0.0.0.0 ^| findstr /v "127.0.0.1" ^| findstr /v "255."') do set localip=%%i
    if "%localip%"=="" (
        for /f "tokens=2 delims=:" %%a in ('ipconfig ^| find "IPv4 Address"') do set localip=%%a
    )
    set localip=%localip: =%
    echo.
    echo Your Computer's Local IP: %localip%
    echo.
    echo -> Other devices on your Wi-Fi can open: http://%localip%:3000/index.html
    echo.
    :: Try to add firewall rule (requires admin, if fails it just proceeds)
    net session >nul 2>&1
    if %errorLevel% == 0 (
        powershell -Command "New-NetFirewallRule -DisplayName 'BMI Buddy Server' -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow -ErrorAction SilentlyContinue" >nul
        echo [Firewall rule updated for port 3000]
    )
    start "" "http://%localip%:3000/index.html"
    node server.js
)

if "%opt%"=="4" (
    cls
    echo Starting server and generating public internet link...
    echo.
    echo Opening public tunnel using localtunnel. Please wait...
    echo.
    start cmd /k "npx localtunnel --port 3000"
    node server.js
)
