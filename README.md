# News Dashboard PoC

> **Phase 1 Complete** ✅ - Angular SSR, PWA, Web Workers, Caching, Memory Leak Detection, Jest Testing

This is a proof-of-concept demonstrating advanced Angular patterns and browser APIs using NewsAPI as the data source.

## ✨ Features Implemented

- ✅ **Server-Side Rendering (SSR)** - Angular Universal with TransferState hydration
- ✅ **Progressive Web App (PWA)** - Service Worker with offline support
- ✅ **Web Workers** - Background thread processing demo
- ✅ **Memory Leak Detection** - Comparison of leaky vs. fixed components
- ✅ **Server-Side Caching** - In-memory cache with 30s TTL
- ✅ **Jest Testing** - 14 tests passing (components, services, routing)
- ✅ **API Key Security** - Proxy server pattern

## 🚀 Quick Start

### Prerequisites
```bash
# Install dependencies in root folder
npm install

# Install dependencies in client folder
cd client
npm install
cd ..
```

### Option 1: Using PowerShell Scripts (Recommended)

**Terminal 1 - Start Proxy Server:**
```powershell
.\start-proxy.ps1
```

**Terminal 2 - Start SSR Server:**
```powershell
.\start-ssr.ps1
```

Then open: **http://localhost:4000**

### Option 2: Manual Start

**Terminal 1 - Proxy Server:**
```powershell
$env:PORT=4001
node server/proxy.js
```

**Terminal 2 - SSR Server:**
```powershell
cd client
npm run build:ssr   # First time only
$env:API_PROXY_TARGET='http://localhost:4001'
$env:PORT=4000
npm run serve:ssr
```

Then open: **http://localhost:4000**

## 📖 Full Documentation

- **[DEMO_GUIDE.md](DEMO_GUIDE.md)** - Complete demo guide with all features and how to test them
- **Architecture overview** - Explanation of the two-server setup
- **Feature demonstrations** - Step-by-step testing instructions

## 🏗️ Architecture

```
Browser Request (http://localhost:4000)
    ↓
Angular Universal SSR Server (port 4000)
    ↓ /api/* requests
Proxy Server (port 4001)
    ↓
NewsAPI.org
```

## 🧪 Running Tests

```bash
cd client
npm test                # Run all tests
npm run test:coverage   # With coverage report
```

## 🔧 Environment Configuration

Create `.env` in root folder:
```bash
NEWSAPI_KEY=your_api_key_here
```

Or use mock data (no API key needed):
```bash
USE_MOCK_DATA=true
```

## 📁 Project Structure

- `server/proxy.js` - NewsAPI proxy server (keeps API key secret)
- `client/server.ts` - Angular Universal SSR server
- `client/src/app/pages/` - Demo pages (news, worker-demo, memory-demo)
- `client/src/app/workers/` - Web Worker implementation
- `src/mock-data/` - Sample data for local development

## 🎯 Phase 2 - AWS Deployment

Phase 2 will include:
- EC2/Elastic Beanstalk deployment
- CloudFront CDN integration
- Redis caching strategy
- CI/CD pipeline
