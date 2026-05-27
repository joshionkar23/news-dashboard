# 🚀 Start News Dashboard Servers

## Quick Start (2 Terminals Required)

### Terminal 1 - Start Proxy Server
```powershell
cd "C:\Learning\SSR Demo app\news-dashboard"
$env:PORT=4001
$env:USE_MOCK_DATA="true"
node server/proxy.js
```

✅ You should see: `Proxy server listening on http://localhost:4001`

---

### Terminal 2 - Start SSR Server
```powershell
cd "C:\Learning\SSR Demo app\news-dashboard\client"
$env:API_PROXY_TARGET='http://localhost:4001'
$env:PORT=4000
npm run serve:ssr
```

✅ You should see: `Node Express server listening on http://localhost:4000`

---

## Access the Application

Open your browser to: **http://localhost:4000**

### Demo Pages:
- **Main News**: http://localhost:4000/news
- **Web Worker Demo** ⭐: http://localhost:4000/worker-demo
- **Memory Leak Demo** ⭐: http://localhost:4000/memory-demo

---

## Alternative: Using PowerShell Scripts

### Terminal 1:
```powershell
.\start-proxy.ps1
```

### Terminal 2:
```powershell
.\start-ssr.ps1
```

---

## If SSR Build is Missing

If you get "Cannot find module" error, rebuild first:
```powershell
cd "C:\Learning\SSR Demo app\news-dashboard\client"
npm run build:ssr
```

Then run the SSR server command above.

---

## Stop Servers

Press `Ctrl+C` in each terminal window to stop the servers.

Or run this command to kill both:
```powershell
Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object { $_.Path -like "*news-dashboard*" } | Stop-Process -Force
```

---

## Troubleshooting

**Port already in use:**
```powershell
# Check what's using the ports
netstat -ano | findstr ":4000"
netstat -ano | findstr ":4001"

# Kill specific process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Module not found:**
```powershell
# Reinstall dependencies
cd "C:\Learning\SSR Demo app\news-dashboard"
npm install

cd client
npm install
```

---

## What Each Server Does

**Proxy Server (Port 4001)**
- Fetches data from NewsAPI
- Keeps your API key secure
- Serves mock data when `USE_MOCK_DATA=true`

**SSR Server (Port 4000)**
- Runs Angular Universal
- Server-side renders pages
- Proxies API requests to port 4001
- Serves the complete application
