# News Dashboard - Demo Guide

## 🏗️ Architecture Overview

### Two Servers Explained

**1. Root Proxy Server** (`server/proxy.js`)
- **Purpose**: Fetches data from NewsAPI and keeps your API key secret
- **Port**: 4001 (configurable via `PORT` env variable)
- **Location**: `news-dashboard/server/proxy.js`
- **Why needed**: Prevents exposing your NewsAPI key to the browser

**2. Angular Universal SSR Server** (`client/server.ts` → compiled to `dist/client/server/main.js`)
- **Purpose**: Renders Angular app on the server (SSR) and serves the application
- **Port**: 4000 (configurable via `PORT` env variable)
- **Location**: `news-dashboard/client/server.ts` (TypeScript source)
- **Why needed**: Provides server-side rendering, faster initial load, SEO benefits

**Request Flow**:
```
Browser → SSR Server (4000) → Proxy Server (4001) → NewsAPI
        ← SSR renders HTML ←─────────────────────────
```

---

## 🚀 How to Run Both Servers

### Step 1: Setup Environment Variables

Create `.env` file in the root folder:
```bash
NEWSAPI_KEY=your_api_key_here
```

Or use mock data (no API key needed):
```bash
USE_MOCK_DATA=true
```

### Step 2: Start the Proxy Server (Terminal 1)

```powershell
# Navigate to root folder
cd "C:\Learning\SSR Demo app\news-dashboard"

# Start proxy on port 4001
$env:PORT=4001
node server/proxy.js
```

✅ You should see: `Proxy server listening on http://localhost:4001`

### Step 3: Build and Start SSR Server (Terminal 2)

```powershell
# Navigate to client folder
cd "C:\Learning\SSR Demo app\news-dashboard\client"

# Build the SSR bundle (first time or after code changes)
npm run build:ssr

# Start the SSR server
$env:API_PROXY_TARGET='http://localhost:4001'
$env:PORT=4000
npm run serve:ssr
```

✅ You should see: `Node Express server listening on http://localhost:4000`

### Step 4: Open the Application

Navigate to: **http://localhost:4000**

---

## 🎯 Features to Demonstrate

### 1. **Server-Side Rendering (SSR)**
- **How to test**:
  1. Open http://localhost:4000/news
  2. View page source (Ctrl+U)
  3. Notice the HTML contains actual news articles (not empty `<app-root>`)
  
- **What it shows**: Content is rendered on the server before reaching the browser

### 2. **TransferState Hydration (Avoid Duplicate API Calls)**
- **How to test**:
  1. Open browser DevTools → Network tab
  2. Navigate to http://localhost:4000/news
  3. Look for `/api/top-headlines` requests
  4. You should see ONLY ONE request (not two)
  
- **What it shows**: Data fetched during SSR is transferred to the browser, preventing duplicate API calls

### 3. **Server-Side Caching**
- **How to test**:
  1. Open http://localhost:4000/news
  2. Refresh the page multiple times within 30 seconds
  3. Check proxy server terminal logs
  4. You should see fewer API calls than page refreshes
  
- **What it shows**: Proxy caches responses for 30 seconds, reducing API load

### 4. **Progressive Web App (PWA)**
- **How to test**:
  1. Build for production: `npm run build:ssr` (in client folder)
  2. Check `dist/client/browser/` for `ngsw-worker.js` and `ngsw.json`
  3. Open DevTools → Application → Service Workers
  
- **What it shows**: App can work offline and be installed

### 5. **Web Worker (Non-Blocking UI)**
- **How to test**:
  1. Navigate to http://localhost:4000/worker-demo
  2. Watch the "UI Health Counter" ticking
  3. Click "Sort on Main Thread"
     - Counter freezes during processing (UI blocked)
  4. Click "Sort with Web Worker"
     - Counter keeps ticking (UI stays responsive)
  
- **What it shows**: Heavy computation in a worker doesn't block the main thread

### 6. **Memory Leak Detection**
- **How to test**:
  1. Navigate to http://localhost:4000/memory-demo
  2. Open DevTools → Performance → Memory
  3. Toggle "Leaky Counter" on/off multiple times
     - Observe memory growth in DevTools
  4. Toggle "Fixed Counter" on/off multiple times
     - Memory should be properly released
  
- **What it shows**: Proper cleanup of timers/subscriptions prevents memory leaks

### 7. **Jest Testing**
- **How to test**:
  ```powershell
  cd client
  npm test
  ```
  
- **What it shows**: 14 tests pass covering components, services, and routing

---

## 📋 Quick Start Checklist

- [ ] `.env` file created with `NEWSAPI_KEY` or `USE_MOCK_DATA=true`
- [ ] Proxy server running on port 4001
- [ ] SSR built: `cd client && npm run build:ssr`
- [ ] SSR server running on port 4000
- [ ] Browser opened to http://localhost:4000

---

## 🔧 Troubleshooting

**Port already in use:**
```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**API errors:**
- Check `.env` file exists and contains valid `NEWSAPI_KEY`
- Or set `USE_MOCK_DATA=true` to use local sample data

**SSR server won't start:**
- Ensure you've built first: `npm run build:ssr`
- Check `dist/client/server/main.js` exists

**Module errors:**
- Reinstall dependencies: `npm install` in both root and client folders

---

## 🎓 Technical Highlights for Discussion

1. **Angular Universal**: Using `@nguniversal/express-engine` for SSR
2. **TransferState API**: Prevents duplicate HTTP requests during hydration
3. **HTTP Interceptor**: Handles relative URLs during SSR (UniversalRelativeUrlInterceptor)
4. **Web Workers API**: Background thread processing using TypeScript workers
5. **Service Worker**: PWA support with `@angular/service-worker`
6. **Jest + Angular**: Modern testing setup with `jest-preset-angular`
7. **Proxy Pattern**: Securing API keys with server-side proxy
8. **In-Memory Caching**: 30-second TTL cache for API responses

---

## 📦 Project Structure

```
news-dashboard/
├── server/
│   └── proxy.js              # Proxy server (NewsAPI → Backend)
├── client/
│   ├── server.ts             # Angular Universal SSR server
│   ├── src/app/
│   │   ├── pages/
│   │   │   ├── news/         # Main news list page
│   │   │   ├── worker-demo/  # Web Worker demonstration
│   │   │   └── memory-demo/  # Memory leak examples
│   │   ├── services/
│   │   │   └── news.service.ts    # API calls with TransferState
│   │   ├── interceptors/
│   │   │   └── universal-relative-url.interceptor.ts
│   │   └── workers/
│   │       └── heavy.worker.ts    # Background computation worker
│   └── ngsw-config.json      # Service Worker configuration
└── src/mock-data/
    └── articles.json         # Sample data for local dev
```
