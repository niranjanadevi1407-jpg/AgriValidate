@echo off
title TN-AgriValidate Application Link
echo Starting TN-AgriValidate Services...
echo.
npx concurrently "cd backend && node server.js" "cd host-app && npm run dev"
