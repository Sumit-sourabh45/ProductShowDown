import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import hdConfig from './hyperdart.config';
import hDBackend from '@hyperdart/backend';

function createDartFramePlugin(hdConfig, pkg) {
  const baseURL = hdConfig?.client?.baseURL || "/";
  const updatedConfig = {
    ...hdConfig,
    client: {
      ...hdConfig.client,
      location: '/' + pkg.source,
    },
  };

  return {
    name: 'vite-plugin-dart-frame',
    configureServer(server) {
      // 1. Dart iframe renderer
      server.middlewares.use(baseURL, async (req, res, next) => {
        try {
          const rawHtml = await hDBackend.createDartFrame(updatedConfig, null);
          const html = await server.transformIndexHtml(req.originalUrl, rawHtml);
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html");
          res.end(html);
        } catch (e) {
          server.ssrFixStacktrace(e);
          next(e);
        }
      });

      // 2. Sandbox NLU Engine middleware to support live search bar queries
      server.middlewares.use('/nodeapi/search/sandboxNLUEngine', (req, res, next) => {
        try {
          const url = new URL(req.url, `http://${req.headers.host || 'localhost:5173'}`);
          const text = url.searchParams.get('text') || '';
          
          if (!text) {
            return next();
          }

          const stopWords = new Set(['compare', 'vs', 'versus', 'v/s', 'v.', 'better', 'difference', 'or', 'and', 'with', 'against', 'which is better', 'difference between']);
          const cleanItem = (s) => {
            if (!s) return '';
            let str = s.trim().replace(/^(the|a|an|compare|difference between|which is better)\s+/i, '').trim();
            str = str.replace(/\s+(better|specs|review|comparison)$/i, '').trim();
            if (stopWords.has(str.toLowerCase()) || str.length < 2) return '';
            return str;
          };

          let parsedProducts = [];
          const match = text.match(/(?:compare\s+)?(.+?)\s+(?:vs|versus|v\/s|against|or)\s+(.+)/i);
          if (match) {
            const rawLeft = cleanItem(match[1]);
            const rawRight = match[2].replace(/\s+(better|specs|review|comparison)$/i, '').trim();
            const parts = [rawLeft, ...rawRight.split(/\s+(?:vs|versus|v\/s)\s+/i).map(cleanItem)].filter(Boolean);
            if (parts.length >= 2) {
              parsedProducts = parts.slice(0, 3);
            } else if (parts.length === 1) {
              parsedProducts = parts;
            }
          }

          if (parsedProducts.length === 0) {
            const singleMatch = text.match(/^(?:compare\s+|difference\s+between\s+|which\s+is\s+better\s+)?(.+?)(?:\s+(?:vs|versus|better))?$/i);
            if (singleMatch) {
              const single = cleanItem(singleMatch[1]);
              if (single && !stopWords.has(single.toLowerCase())) {
                parsedProducts = [single];
              }
            }
          }

          const entities = parsedProducts.map((p, idx) => ({
            word: p,
            wgID: 104401 + idx,
            wgName: 'HD_COMPANY',
            templateID: 804401,
            entityType: 'HD_COMPANY',
            primaryText: p,
            description: `Product ${idx + 1}`,
            priority: 5,
            isEnabled: 1,
            relevanceScore: 95 - idx * 5,
            index: idx,
          }));

          const responseData = {
            searchData: [
              {
                component: pkg.name,
                componentPrimaryName: 'Product Showdown',
                templateID: 804401,
                entities: entities,
                query: text,
                queryObject: {
                  type: 'query',
                  intent: 'product-comparison',
                  products: parsedProducts,
                },
                componentEnabled: true,
                keyword: ['compare', 'vs'],
                disambiguationType: 1,
                time: new Date().toISOString(),
                quickView: 3,
                queryRegex: '(.+)\\s+vs\\s+(.+)',
                componentType: 'internal'
              }
            ]
          };

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(responseData));
        } catch (err) {
          next(err);
        }
      });

      // 3. Sandbox query object endpoint
      server.middlewares.use('/nodeapi/component/sandbox-query-object', (req, res) => {
        const responseData = {
          searchData: [
            {
              component: pkg.name,
              componentEnabled: true
            }
          ]
        };
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(responseData));
      });
    },
  };
}

export default defineConfig(({ command }) => {
  const isProduction = command === 'build';
  const { dir: outDir, name: fileName } = path.parse(pkg.module);

  return {
    plugins: [
      react({
        jsxRuntime: 'automatic',
      }),
      createDartFramePlugin(hdConfig, pkg),
      cssInjectedByJsPlugin(),
    ],
    define: {
      'process.env.NODE_ENV': JSON.stringify(isProduction ? 'production' : 'development'),
    },
    server: {
      cors: true,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      proxy: {
        '/nodeapi': {
          target: 'https://dev.hyperdart.com',
          changeOrigin: true,
          secure: true,
        },
        '/c': {
          target: 'https://dev.hyperdart.com',
          changeOrigin: true,
          secure: true,
        },
      },
    },
    build: {
      lib: {
        entry: pkg.source,
        name: pkg.umdName || 'HD' + pkg.name,
        fileName,
        formats: ['es'],
      },
      emptyOutDir: false,
      outDir,
    },
  };
});
