// Pre-renders the one-page site into static HTML, so search engines see the real text without running JavaScript:
//   dist/index.html     Bangla  (https://drrafidental.com/)
//   dist/en/index.html  English (https://drrafidental.com/en/)
// The page's own script fills both in; it runs again in the browser, so nothing changes for visitors.
// Usage: cd tools && npm install && npm run build   then deploy ../dist (see README).
import { JSDOM } from 'jsdom';
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://drrafidental.com/';
const src = readFileSync(join(ROOT, 'index.html'), 'utf8');

const EN = {
  description: 'Dr. Mosiur Alam Rafi (Dr. Rafi), dentist and oral & dental surgeon in Rangpur, Bangladesh. Wisdom teeth, dental implants, braces, jaw fractures and oral surgery, with a free digital X-ray. Saturday to Thursday, 4 to 8 PM. Serial: 01601-004888.',
  ogTitle: 'Dr. Mosiur Alam Rafi, Oral & Dental Surgeon in Rangpur',
  ogDescription: 'Wisdom teeth, dental implants, braces and jaw surgery in Rangpur. Book a serial on WhatsApp: 01601-004888.',
};

function render(lang) {
  const url = lang === 'en' ? SITE + 'en/' : SITE;
  // The source says lang="bn"; the English page starts as English so the script renders English.
  const html = lang === 'en' ? src.replace('<html lang="bn">', '<html lang="en">') : src;
  const dom = new JSDOM(html, {
    url, runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {}; w.Element.prototype.scrollTo = () => {};
    },
  });
  const d = dom.window.document;
  const set = (sel, attr, v) => { const el = d.querySelector(sel); if (!el) throw new Error('missing ' + sel); el.setAttribute(attr, v); };

  // the browser rebuilds these; keep the shipped HTML clean
  d.querySelectorAll('[data-en]').forEach(el => el.removeAttribute('data-en'));
  d.querySelectorAll('script:not([src])').forEach(s => { if (/location\.hostname\.endsWith\("github\.io"\)/.test(s.textContent)) s.remove(); });
  d.getElementById('sent')?.classList.remove('on');
  d.querySelectorAll('.stx').forEach(el => { el.textContent = ''; }); // live open/closed status: time-dependent, the browser fills it

  if (lang === 'en') {
    set('link[rel=canonical]', 'href', url);
    set('meta[name=description]', 'content', EN.description);
    set('meta[property="og:title"]', 'content', EN.ogTitle);
    set('meta[property="og:description"]', 'content', EN.ogDescription);
    set('meta[property="og:url"]', 'content', url);
    set('meta[property="og:locale"]', 'content', 'en_US');
    set('meta[property="og:locale:alternate"]', 'content', 'bn_BD');
  }

  // FAQ structured data, in this page's language, from the rendered questions
  const qa = [...d.querySelectorAll('#faqList details')].map(x => ({
    '@type': 'Question', name: x.querySelector('summary').textContent.trim(),
    acceptedAnswer: { '@type': 'Answer', text: x.querySelector('p').textContent.trim() },
  }));
  if (qa.length < 3) throw new Error('FAQ did not render');
  const ld = d.createElement('script'); ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': url + '#faq', inLanguage: lang, mainEntity: qa });
  d.head.appendChild(ld);

  for (const id of ['cards', 'faqList', 'caseList']) if (!d.getElementById(id)?.children.length) throw new Error(id + ' did not render');
  const out = dom.serialize();
  dom.window.close();
  return out;
}

rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'en'), { recursive: true });
for (const f of ['assets', 'robots.txt', 'sitemap.xml']) cpSync(join(ROOT, f), join(DIST, f), { recursive: true });
writeFileSync(join(DIST, 'index.html'), render('bn'));
writeFileSync(join(DIST, 'en', 'index.html'), render('en'));
console.log('built dist/index.html (bn) and dist/en/index.html (en)');
