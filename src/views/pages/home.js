const hero = require('../sections/hero');
const about = require('../sections/about');
const expertise = require('../sections/expertise');
const works = require('../sections/works');
const experience = require('../sections/experience');
const journal = require('../sections/journal');
const contact = require('../sections/contact');

module.exports = function home(content) {
  // Journal is hidden for now: put `journal` back between experience and contact to show it again.
  return [hero, about, expertise, works, experience, contact].map((section) => section(content)).join('\n');
};
