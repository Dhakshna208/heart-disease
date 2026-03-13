@echo off
echo ========================================
echo   CardioAI - Clear MongoDB Database
echo ========================================
echo.
echo This will delete ALL patients and predictions from the database.
echo.
set /p confirm="Are you sure? Type YES to confirm: "
if /i not "%confirm%"=="YES" (
    echo Cancelled.
    pause
    exit /b
)

echo.
echo Clearing database...

cd /d "%~dp0backend"
node -e "import('mongoose').then(m => m.default.connect(process.env.MONGODB_URI || 'mongodb+srv://sandhiyaa151_db_user:Santhya@cluster0.9hxudxb.mongodb.net/?appName=Cluster0').then(async () => { await m.default.connection.db.dropDatabase(); console.log('Database cleared!'); process.exit(0); }))"

echo.
echo Done! All data has been cleared.
echo.
pause
