const express = require('express');
const content = require('../data/content');
const layout = require('../views/layout');
const home = require('../views/pages/home');
const project = require('../views/pages/project');
const article = require('../views/pages/article');
const notFound = require('../views/pages/notFound');
const { imgSrc } = require('../views/helpers');

const router = express.Router();

router.get('/', (req, res) => {
  res.send(layout({ page: 'home', body: home(content) }));
});

router.get('/works/:slug', (req, res, next) => {
  const i = content.projects.findIndex((p) => p.slug === req.params.slug);
  if (i === -1) return next();
  const p = content.projects[i];
  const nextP = content.projects[(i + 1) % content.projects.length];
  res.send(
    layout({
      page: 'project',
      title: p.title,
      description: p.description,
      image: imgSrc(p.image),
      body: project(p, nextP, i, content)
    })
  );
});

router.get('/journal/:slug', (req, res, next) => {
  const i = content.journal.findIndex((a) => a.slug === req.params.slug);
  if (i === -1) return next();
  const a = content.journal[i];
  const nextA = content.journal[(i + 1) % content.journal.length];
  res.send(layout({ page: 'article', title: a.title, description: a.excerpt, body: article(a, nextA) }));
});

router.use((req, res) => {
  res.status(404).send(layout({ page: 'notfound', title: 'Page not found', body: notFound() }));
});

module.exports = router;
