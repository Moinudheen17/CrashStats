@echo off
echo Running database schema update script...
node check_and_update_schema.js
echo.
echo If you see any errors above, please check that:
echo 1. MySQL server is running
echo 2. The database credentials in check_and_update_schema.js are correct
echo.
echo Press any key to exit...
pause > nul
