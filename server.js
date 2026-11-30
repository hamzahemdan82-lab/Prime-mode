const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const app = express();
app.use(cors());
app.get('/', (req, res) => {
  res.send('<h1>Prime-mode Proxy is Running 🔥</h1><p>Use /proxy?url=YOUR_URL</p>');
});
app.use('/proxy', (req, res, next) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.send('Add ?url=https://example.com');
  try {
    const url = new URL(targetUrl);
    return createProxyMiddleware({
      target: url.origin,
      changeOrigin: true,
      pathRewrite: { '^/proxy': '' },
      onProxyReq: (proxyReq) => {
        proxyReq.setHeader('Referer', url.origin);
      }
    })(req, res, next);
  } catch(e) { res.send('Invalid URL'); }
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Running on ' + PORT));