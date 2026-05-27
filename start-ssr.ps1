# Start the Angular Universal SSR Server
# Run this in a separate terminal AFTER starting the proxy server

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Starting Angular Universal SSR Server" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to client folder
Set-Location client

# Check if build exists
if (-not (Test-Path "dist/client/server/main.js")) {
    Write-Host "⚠ SSR build not found. Building now..." -ForegroundColor Yellow
    Write-Host "This may take a few minutes..." -ForegroundColor Gray
    npm run build:ssr
    Write-Host ""
}

# Set environment variables
$env:API_PROXY_TARGET = "http://localhost:4001"
$env:PORT = "4000"

Write-Host "✓ Environment configured:" -ForegroundColor Green
Write-Host "  - SSR Server Port: 4000" -ForegroundColor Gray
Write-Host "  - Proxy Target: http://localhost:4001" -ForegroundColor Gray
Write-Host ""
Write-Host "Starting SSR server..." -ForegroundColor Yellow
Write-Host "Open http://localhost:4000 in your browser" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host ""

# Start the SSR server
npm run serve:ssr
