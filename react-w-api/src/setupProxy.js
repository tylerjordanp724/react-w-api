// src/setupProxy.js
const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/random',
    createProxyMiddleware({
      target: 'https://coffee.alexflipnote.dev/', // Replace with your API's base URL
      changeOrigin: true,
    })
  );
};