const path = require('path');
const express = require('express');

const pages = require('./src/routes/pages');
const api = require('./src/routes/api');
const placeholder = require('./src/routes/placeholder');

const app = express();
const PORT = process.env.PORT || 3000;
const isProd = process.env.NODE_ENV === 'production';
const cache = { maxAge: isProd ? '7d' : 0 };

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));

// Basic security headers (no extra dependency needed)
app.use((req, res, next) => {
  res.set({
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Frame-Options': 'SAMEORIGIN'
  });
  next();
});

// Front-end libraries served straight from node_modules — no CDN, no bundler
const vendor = (pkgPath) => express.static(path.join(__dirname, 'node_modules', pkgPath), cache);
app.use('/vendor/gsap', vendor('gsap/dist'));
app.use('/vendor/lenis', vendor('lenis/dist'));
app.use('/vendor/lucide', vendor('lucide/dist/umd'));

app.use(express.static(path.join(__dirname, 'public'), cache));

app.use('/ph', placeholder);
app.use('/api', api);
app.use('/', pages);

app.listen(PORT, () => {
  console.log(`\n  ✦ Portfolio running at http://localhost:${PORT}\n`);
});
