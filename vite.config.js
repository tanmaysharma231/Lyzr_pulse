import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { generateRead } from './api/_lib/generateRead.js';
import fallbackRead from './src/data/fallbackRead.js';

// Local dev middleware: serves /api/generate-read so `npm run dev` works
// without Vercel CLI. Mirrors the Vercel handler exactly.
function apiMiddlewarePlugin() {
  return {
    name: 'api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/generate-read', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
          return;
        }

        // Collect body chunks
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', async () => {
          let payload;
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString());
            payload = body.payload;
          } catch {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Invalid JSON body' }));
            return;
          }

          res.setHeader('Content-Type', 'application/json');
          try {
            const read = await generateRead(payload);
            res.end(JSON.stringify({ source: 'live', read }));
          } catch (err) {
            console.warn('[api-middleware] LLM call failed, serving fallback:', err.message);
            res.end(JSON.stringify({ source: 'fallback', read: fallbackRead }));
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), apiMiddlewarePlugin()],
});
