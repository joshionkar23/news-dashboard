# Start the Proxy Server for News Dashboard
# Run this in one terminal

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "  Starting News Dashboard Proxy Server" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (Test-Path ".env") {
    Write-Host "✓ .env file found" -ForegroundColor Green
} else {
    Write-Host "⚠ Warning: .env file not found" -ForegroundColor Yellow
    Write-Host "  Using mock data mode..." -ForegroundColor Yellow
    $env:USE_MOCK_DATA = "true"
}

# Set port
$env:PORT = "4001"

Write-Host ""
Write-Host "Starting proxy server on port 4001..." -ForegroundColor Yellow
Write-Host "Press Ctrl+C to stop" -ForegroundColor Gray
Write-Host ""

# Start the proxy
node server/proxy.js
