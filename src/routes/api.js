const fs = require('fs/promises');
const path = require('path');
const express = require('express');
const { projects, categories } = require('../data/content');

const router = express.Router();
const INBOX = path.join(__dirname, '..', '..', 'data', 'messages.json');

router.get('/projects', (req, res) => {
  const { category } = req.query;
  const list = category && category !== 'all' ? projects.filter((p) => p.category === category) : projects;
  res.json({ categories, projects: list });
});

// ── Contact ────────────────────────────────────────────────────
const hits = new Map(); // ip → [timestamps] — simple in-memory rate limit
const WINDOW = 10 * 60 * 1000;
const MAX = 5;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX;
}

router.post('/contact', async (req, res) => {
  const body = req.body || {};
  const clean = (v, max) => String(v || '').trim().slice(0, max);

  // Honeypot: bots fill hidden fields, people don't.
  if (clean(body.website, 200)) return res.json({ ok: true });

  const msg = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    topic: clean(body.topic, 60),
    message: clean(body.message, 4000)
  };

  const errors = {};
  if (msg.name.length < 2) errors.name = 'Please tell me your name.';
  if (!EMAIL_RE.test(msg.email)) errors.email = 'That email doesn’t look right.';
  if (msg.message.length < 10) errors.message = 'A few more words, please (10+ characters).';
  if (Object.keys(errors).length) return res.status(422).json({ ok: false, errors });

  if (rateLimited(req.ip)) {
    return res.status(429).json({ ok: false, message: 'Too many messages. Please try again in a few minutes.' });
  }

  try {
    await fs.mkdir(path.dirname(INBOX), { recursive: true });
    let inbox = [];
    try {
      inbox = JSON.parse(await fs.readFile(INBOX, 'utf8'));
    } catch { /* first message */ }
    inbox.push({ ...msg, receivedAt: new Date().toISOString() });
    await fs.writeFile(INBOX, JSON.stringify(inbox, null, 2));
    console.log(`✉  New message from ${msg.name} <${msg.email}>`);
    res.json({ ok: true, message: `Thank you, ${msg.name.split(' ')[0]}! I’ll reply within two days.` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: 'Something went wrong on my side. Please email me directly.' });
  }
});

module.exports = router;
