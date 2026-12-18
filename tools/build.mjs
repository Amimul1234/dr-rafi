// Pre-renders the one-page site into static HTML, so search engines see the real text without running JavaScript:
//   dist/index.html     Bangla  (https://drrafidental.com/)
//   dist/en/index.html  English (https://drrafidental.com/en/)
// The page's own script fills both in; it runs again in the browser, so nothing changes for visitors.
// Usage: cd tools && npm install && npm run build   then deploy ../dist (see README).
import { JSDOM } from 'jsdom';
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TREATMENTS } from './treatments.mjs';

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

// ---------- treatment pages ----------
const PHONE = '01601-004888', PHONE_BN = '০১৬০১-০০৪৮৮৮', TEL = '+8801601004888', WA = '8801601004888';
const FB = 'https://www.facebook.com/Mosiuralamrafi';
const MAP = 'https://www.google.com/maps/search/?api=1&query=Dhap+Shimulbag+Bypass+Road+Medical+East+Gate+Rangpur';
const FONTS = {
  bn: 'https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;500&family=Hind+Siliguri:wght@400;500;600&display=swap',
  en: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Outfit:wght@300;400;500&display=swap',
};
const L = {
  bn: { home: 'হোম', treat: 'চিকিৎসা', kick: 'চিকিৎসা · রংপুর', book: 'সিরিয়াল দিন', wa: 'হোয়াটসঅ্যাপে সিরিয়াল', call: 'কল করুন ' + PHONE_BN,
        facts: ['ফ্রি ডিজিটাল এক্স-রে', 'শনি–বৃহস্পতি, বিকাল ৪টা–রাত ৮টা', 'সিরিয়াল: ' + PHONE_BN],
        name: 'ডা. মশিউর আলম রাফি', spec: 'ওরাল এন্ড ডেন্টাল সার্জন, রংপুর',
        doc: 'ডেন্টাল সার্জন, ৯ বছরের ক্লিনিক্যাল অভিজ্ঞতা। চিফ কনসালট্যান্ট, Dr. Rafi’s Dental; সহকারী রেজিস্ট্রার, ফেসিয়াল সার্জারি বিভাগ, রংপুর ডেন্টাল কলেজ ও হাসপাতাল। দক্ষিণ কোরিয়া ও জাপানে ইমপ্লান্ট প্রশিক্ষণ।', more: 'ডা. রাফি সম্পর্কে আরও জানুন',
        faq: 'সাধারণ প্রশ্ন', visit: 'চেম্বার ও সময়', ch: 'চেম্বার', addr: 'ধাপ, শিমুলবাগ বাইপাস রোড, মেডিকেল ইস্ট গেট, রংপুর সদর, রংপুর',
        hrs: 'সময়', hrsv: 'শনিবার থেকে বৃহস্পতিবার, বিকাল ৪টা–রাত ৮টা। শুক্রবার বন্ধ।', ph: 'ফোন ও হোয়াটসঅ্যাপ', dir: 'ম্যাপে পথ দেখুন',
        rel: 'অন্যান্য চিকিৎসা', note: 'সাধারণ তথ্যের জন্য, রোগ নির্ণয় নয়। চিকিৎসার পরিকল্পনা পরীক্ষার পর ঠিক করা হয়।',
        msg: n => `আসসালামু আলাইকুম। ${n} নিয়ে ডা. মশিউর আলম রাফির কাছে সিরিয়াল নিতে চাই।`, alt: n => `${n}: ডা. মশিউর আলম রাফির রোগীর এক্স-রে/ছবি, রংপুর`,
        nf: ['পেজটি পাওয়া যায়নি', 'এই ঠিকানায় কোনো পেজ নেই। হোম পেজে ফিরে যান বা সিরিয়ালের জন্য কল করুন।'] },
  en: { home: 'Home', treat: 'Treatments', kick: 'Treatment · Rangpur', book: 'Book a Serial', wa: 'Serial on WhatsApp', call: 'Call ' + PHONE,
        facts: ['Free digital X-ray', 'Saturday to Thursday, 4 to 8 PM', 'Serial: ' + PHONE],
        name: 'Dr. Mosiur Alam Rafi', spec: 'Oral & Dental Surgeon, Rangpur',
        doc: 'Dental surgeon with 9 years of clinical experience. Chief Consultant, Dr. Rafi’s Dental; Assistant Registrar, Department of Facial Surgery, Rangpur Dental College & Hospital. Implant training in South Korea and Japan.', more: 'More about Dr. Rafi',
        faq: 'Common questions', visit: 'Chamber & hours', ch: 'Chamber', addr: 'Dhap, Shimulbag Bypass Road, Medical East Gate, Rangpur Sadar, Rangpur',
        hrs: 'Hours', hrsv: 'Saturday to Thursday, 4 to 8 PM. Closed on Friday.', ph: 'Phone & WhatsApp', dir: 'Get directions',
        rel: 'Other treatments', note: 'General information, not a diagnosis. Treatment is planned after an examination.',
        msg: n => `Assalamu Alaikum. I would like a serial with Dr. Mosiur Alam Rafi for ${n.toLowerCase()}.`, alt: n => `${n}: X-ray / photo of a patient of Dr. Mosiur Alam Rafi, Rangpur`,
        nf: ['Page not found', 'There is no page at this address. Go back to the home page, or call for a serial.'] },
};
const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = x => x.replace(/<[^>]+>/g, '');
const home = lang => lang === 'en' ? SITE + 'en/' : SITE;
const tUrl = (lang, slug) => home(lang) + 'treatments/' + slug + '/';
const favicon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='32' fill='%232c2825'/%3E%3Ctext x='32' y='44' font-family='Georgia' font-style='italic' font-size='34' text-anchor='middle' fill='%23c9973f'%3ER%3C/text%3E%3C/svg%3E`;

function shell({ lang, title, desc, url, alt, ogImage, ld, body, robots }) {
  const l = L[lang];
  const alts = alt ? `<link rel="alternate" hreflang="bn" href="${alt.bn}">\n<link rel="alternate" hreflang="en" href="${alt.en}">\n<link rel="alternate" hreflang="x-default" href="${alt.bn}">\n` : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots ? `<meta name="robots" content="${robots}">\n` : ''}<meta name="theme-color" content="#faf7f2">
${url ? `<link rel="canonical" href="${url}">\n` : ''}${alts}<meta property="og:type" content="website">
<meta property="og:site_name" content="Dr. Rafi’s Dental">
<meta property="og:locale" content="${lang === 'bn' ? 'bn_BD' : 'en_US'}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${ogImage || SITE + 'assets/og.jpg'}">
${url ? `<meta property="og:url" content="${url}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${favicon}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${FONTS[lang]}" rel="stylesheet">
<link rel="stylesheet" href="/assets/page.css">
${(ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="${home(lang) === SITE ? '/' : '/en/'}"><b>${l.name}</b><span>${l.spec}</span></a>
  ${alt ? `<nav class="lang" aria-label="Language"><a href="${alt.en.replace(SITE, '/')}" hreflang="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a><a href="${alt.bn.replace(SITE, '/')}" hreflang="bn" lang="bn"${lang === 'bn' ? ' aria-current="true"' : ''}>বাংলা</a></nav>` : ''}
  <a class="btn gold sm" href="${lang === 'en' ? '/en/' : '/'}#book">${l.book}</a>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
  <span>${l.name} · ${l.spec}</span>
  <span><a href="tel:${TEL}">${lang === 'bn' ? PHONE_BN : PHONE}</a> · <a href="mailto:info@drrafidental.com">info@drrafidental.com</a> · <a href="${FB}" rel="me noopener" target="_blank">Facebook</a></span>
  <span>${l.note}</span>
</div></footer>
</body>
</html>
`;
}

function treatmentPage(t, lang) {
  const c = t[lang], l = L[lang], url = tUrl(lang, t.slug), name = c.name;
  const wa = `https://wa.me/${WA}?text=${encodeURIComponent(l.msg(name))}`;
  const sec = ([h, kind, items]) => `<section class="blk"><h2>${h}</h2>` + (kind === 'steps'
    ? `<ol class="steps">${items.map(([b, p]) => `<li><b>${b}</b><p>${p}</p></li>`).join('')}</ol>`
    : `<ul class="ticks">${items.map(x => `<li>${x}</li>`).join('')}</ul>`) + `</section>`;
  const others = TREATMENTS.filter(x => x.slug !== t.slug);
  const img = t.showImg && t.img ? `<figure class="shot"><img src="/assets/${t.img[0]}" width="${t.img[1]}" height="${t.img[2]}" alt="${esc(l.alt(name))}" fetchpriority="high"><figcaption>${esc(l.alt(name))}</figcaption></figure>` : '';
  const body = `<article class="narrow">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${lang === 'en' ? '/en/' : '/'}">${l.home}</a></li><li><a href="${lang === 'en' ? '/en/' : '/'}#treat">${l.treat}</a></li><li aria-current="page">${name}</li></ol></nav>
<div class="intro">
  <span class="kick">${l.kick}</span>
  <h1>${c.h1}</h1>
  <p class="lead">${c.lead}</p>
  <ul class="facts">${l.facts.map(f => `<li>${f}</li>`).join('')}</ul>
  <div class="ctas"><a class="btn wa" href="${wa}" target="_blank" rel="noopener">${l.wa}</a><a class="btn line" href="tel:${TEL}">${l.call}</a></div>
</div>
${img}
${c.sections.map(sec).join('\n')}
<aside class="doc"><img src="/assets/rafi-blazer-837.webp" width="837" height="1600" loading="lazy" alt="${esc(l.name)}"><div><h2>${l.name}</h2><p>${l.doc}</p><p style="margin-top:8px"><a href="${lang === 'en' ? '/en/' : '/'}#about">${l.more} →</a></p></div></aside>
<section class="blk qa"><h2>${l.faq}</h2>${c.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<section class="blk"><h2>${l.visit}</h2><div class="visit"><dl>
  <div><dt>${l.ch}</dt><dd>Dr. Rafi’s Dental, ${l.addr}</dd></div>
  <div><dt>${l.hrs}</dt><dd>${l.hrsv}</dd></div>
  <div><dt>${l.ph}</dt><dd><a href="tel:${TEL}">${lang === 'bn' ? PHONE_BN : PHONE}</a></dd></div>
</dl><div class="ctas" style="margin-top:4px"><a class="btn wa" href="${wa}" target="_blank" rel="noopener">${l.wa}</a><a class="btn line" href="${MAP}" target="_blank" rel="noopener">${l.dir}</a></div></div></section>
<section class="blk"><h2>${l.rel}</h2><ul class="rel">${others.map(o => `<li><a href="${tUrl(lang, o.slug).replace(SITE, '/')}">${o[lang].name}</a></li>`).join('')}</ul></section>
</article>`;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'MedicalWebPage', '@id': url + '#page', url, name: strip(c.title), description: c.desc, inLanguage: lang,
      isPartOf: { '@id': SITE + '#website' }, lastReviewed: BUILD_DATE, reviewedBy: { '@id': SITE + '#dr-rafi' },
      about: { '@type': 'MedicalProcedure', name, alternateName: t[lang === 'bn' ? 'en' : 'bn'].name, bodyLocation: lang === 'bn' ? 'মুখ ও চোয়াল' : 'Mouth and jaw' },
      mainEntity: { '@type': 'MedicalProcedure', name },
      provider: { '@id': SITE + '#clinic' },
      ...(t.showImg && t.img ? { primaryImageOfPage: SITE + 'assets/' + t.img[0] } : {}) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: l.home, item: home(lang) },
      { '@type': 'ListItem', position: 2, name: l.treat, item: home(lang) + '#treat' },
      { '@type': 'ListItem', position: 3, name, item: url }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', '@id': url + '#faq', inLanguage: lang,
      mainEntity: c.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ];
  return shell({ lang, title: c.title, desc: c.desc, url, alt: { bn: tUrl('bn', t.slug), en: tUrl('en', t.slug) },
    ogImage: t.img ? SITE + 'assets/' + t.img[0] : null, ld, body });
}

function notFound() {
  const l = L.bn, e = L.en;
  const body = `<article class="narrow"><div class="intro" style="padding-top:70px">
  <span class="kick">404</span><h1>${l.nf[0]}</h1><p class="lead">${l.nf[1]}</p>
  <p class="lead" lang="en">${e.nf[1]}</p>
  <div class="ctas"><a class="btn" href="/">${l.home}</a><a class="btn line" href="tel:${TEL}">${l.call}</a></div>
  <section class="blk"><h2>${l.treat}</h2><ul class="rel">${TREATMENTS.map(o => `<li><a href="/treatments/${o.slug}/">${o.bn.name}</a></li>`).join('')}</ul></section>
</div></article>`;
  return shell({ lang: 'bn', title: l.nf[0] + ' | Dr. Rafi’s Dental', desc: l.nf[1], url: null, alt: null, ld: [], body, robots: 'noindex' });
}

function sitemap() {
  const alt = (bn, en) => `\n    <xhtml:link rel="alternate" hreflang="bn" href="${bn}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${bn}"/>`;
  const pairs = [[SITE, SITE + 'en/'], ...TREATMENTS.map(t => [tUrl('bn', t.slug), tUrl('en', t.slug)])];
  const urls = pairs.flatMap(([bn, en]) => [bn, en].map(loc => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>${alt(bn, en)}\n  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

const BUILD_DATE = new Date().toISOString().slice(0, 10);
rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'en'), { recursive: true });
for (const f of ['assets', 'robots.txt']) cpSync(join(ROOT, f), join(DIST, f), { recursive: true });
writeFileSync(join(DIST, 'index.html'), render('bn'));
writeFileSync(join(DIST, 'en', 'index.html'), render('en'));
for (const t of TREATMENTS) for (const lang of ['bn', 'en']) {
  const dir = join(DIST, ...(lang === 'en' ? ['en'] : []), 'treatments', t.slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), treatmentPage(t, lang));
}
writeFileSync(join(DIST, '404.html'), notFound());
writeFileSync(join(DIST, 'sitemap.xml'), sitemap());
writeFileSync(join(ROOT, 'sitemap.xml'), sitemap());
console.log(`built home (bn, en), ${TREATMENTS.length * 2} treatment pages, 404 and sitemap`);
