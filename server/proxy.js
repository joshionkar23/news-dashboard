const express = require('express');
const fetch = require('node-fetch');
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

const app = express();
const PORT = process.env.PORT || 4000;
const NEWSAPI_KEY = process.env.NEWSAPI_KEY || '';
const USE_MOCK = (process.env.USE_MOCK_DATA || 'true').toLowerCase() === 'true';

// Simple in-memory cache
const cache = new Map();
const CACHE_TTL_MS = 30 * 1000; // 30 seconds for demo

function setCache(key, value) {
  cache.set(key, { value, ts: Date.now() });
}

function getCache(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.value;
}

app.get('/api/top-headlines', async (req, res) => {
  if (USE_MOCK) {
    return res.sendFile(path.resolve(__dirname, '..', 'src', 'mock-data', 'articles.json'));
  }

  const q = req.query.q || '';
  const cacheKey = `top:${q}`;
  const cached = getCache(cacheKey);
  if (cached) return res.json(cached);

  if (!NEWSAPI_KEY) return res.status(500).json({ error: 'NEWSAPI_KEY not set in env' });

  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWSAPI_KEY}${q ? `&q=${encodeURIComponent(q)}` : ''}`;
    const r = await fetch(url);
    if (!r.ok) return res.status(r.status).send(await r.text());
    const json = await r.json();
    setCache(cacheKey, json);
    res.json(json);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: String(err) });
  }
});

app.get('/api/article', (req, res) => {
  // newsapi.org doesn't have a single-article endpoint, so client should use article url from results.
  res.status(400).json({ error: 'Use /api/top-headlines and select an article from results' });
});

app.listen(PORT, () => {
  console.log(`Proxy server listening on http://localhost:${PORT}`);
  console.log(`USE_MOCK_DATA=${USE_MOCK}`);
});
