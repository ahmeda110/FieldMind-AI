// ─────────────────────────────────────────────────────────────
// src/setupProxy.js
// CRA dev-server proxy — forwards /api/anthropic → api.anthropic.com
// This avoids CORS issues when calling the Anthropic API from the browser.
// In production you would replace this with your own backend endpoint.
// ─────────────────────────────────────────────────────────────

const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/api/anthropic',
    createProxyMiddleware({
      target: 'https://api.anthropic.com',
      changeOrigin: true,
      pathRewrite: { '^/api/anthropic': '' },
      on: {
        proxyReq: (proxyReq, req) => {
          // Forward API key and version header from the client request
          const apiKey = req.headers['x-api-key'];
          if (apiKey) proxyReq.setHeader('x-api-key', apiKey);
          proxyReq.setHeader('anthropic-version', '2023-06-01');
        },
      },
    })
  );
};
