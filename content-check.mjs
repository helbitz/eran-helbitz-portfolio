/* Content verification: every CV fact must render, and no prior placeholder
 * identity may remain on the page. Run against the dev/preview server:
 *   QA_URL=http://127.0.0.1:5173/ node content-check.mjs */
import puppeteer from 'puppeteer-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.env.QA_URL ?? 'http://localhost:4173/';
const liveLinks = [
  'https://atlas.eranhelbitz.com/',
  'https://nexus.eranhelbitz.com/',
  'https://freetokenz.eranhelbitz.com/',
];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(URL, { waitUntil: 'networkidle2' });
await page.evaluate(() => new Promise((r) => setTimeout(r, 1600)));

// Scroll through the page so counters / reveals run, then settle back on About.
await page.evaluate(async () => {
  const h = document.body.scrollHeight;
  for (let y = 0; y < h; y += 500) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 60));
  }
  document.querySelector('.about__stats')?.scrollIntoView({ block: 'center' });
  await new Promise((r) => setTimeout(r, 1600));
  window.scrollTo(0, 0);
});
await page.evaluate(() => new Promise((r) => setTimeout(r, 400)));

const result = await page.evaluate(() => {
  const text = document.body.textContent.replace(/\s+/g, ' ').toLowerCase();
  const hrefs = [...document.querySelectorAll('a[href]')].map((a) => a.href);
  const has = (s) => text.includes(s.toLowerCase());

  const must = [
    'eran helbitz', 'software developer', 'ai enthusiast',
    'eran.helbitz@gmail.com', '+972 52-893-5678',
    'kiryat ono', 'hebrew', 'english',
  ];
  const experience = [
    'elbit systems', 'production operations coordinator', 'october 2023',
    'bluetech', 'cobol', 'jcl', 'cics', 'db2',    'manage your trip', 'full stack developer', 'march 2021', 'october 2022',
    'speedtech', 'software engineering technician', 'iron dome',
    'radar operator', 'platoon medic', 'ben zvi', 'scientific track',
  ];
  const skills = [
    'angular', 'javascript', 'html', 'css', 'react', 'jquery',
    'c#', '.net', 'asp.net core', 'node.js', 'java', 'sql server', 'git',
    'llama.cpp', 'gguf', 'claude code', 'qwen', 'deepseek', 'glm',
    'model quantization', 'local llm', 'ai agents', 'ai api integration', 'multi-agent',
  ];
  const banned = [
    'alex carter', 'alexcarter', 'contoso', 'northwind', 'fabrikam',
    'meridian', 'forge commerce', 'pulse grid', 'your-username',
    'firebase', 'docker', 'ci/cd', 'vs code',
    'decade of shipping', 'repositories maintained', 'lines of code',
    'years writing production software', 'projects designed and shipped',
  ];

  const mustHrefs = [
    'https://github.com/helbitz',
    'https://www.linkedin.com/in/eran-helbitz/',
    'mailto:eran.helbitz@gmail.com',
    'tel:+972528935678',
  ];

  return {
    missingMust: must.filter((m) => !has(m)),
    missingExperience: experience.filter((m) => !has(m)),
    missingSkills: skills.filter((m) => !has(m)),
    bannedFound: banned.filter((m) => has(m)),
    missingHrefs: mustHrefs.filter((h) => !hrefs.includes(h)),
    counts: {
      timeline: document.querySelectorAll('.timeline__item').length,
      projects: document.querySelectorAll('.project').length,
      skills: document.querySelectorAll('.skill-chip').length,
      smallStripHidden: document.querySelector('.projects__more-wrap')?.hasAttribute('hidden'),
      miniCards: document.querySelectorAll('.mini-card').length,
      miniLinks: [...document.querySelectorAll('.mini-card')].map((a) => a.href),
      heroSocials: document.querySelectorAll('.hero__socials a').length,
      contactLinks: document.querySelectorAll('.contact__link').length,
      statsText: [...document.querySelectorAll('.stat')].map((s) =>
        s.textContent.replace(/\s+/g, ' ').trim()),
      statsCounted: [...document.querySelectorAll('.stat [data-count]')].map((el) =>
        el.textContent?.trim()),
    },
    title: document.title,
  };
});

const problems = [];
if (result.missingMust.length) problems.push(`missing identity copy: ${result.missingMust.join(', ')}`);
if (result.missingExperience.length) problems.push(`missing CV experience: ${result.missingExperience.join(', ')}`);
if (result.missingSkills.length) problems.push(`missing CV skill: ${result.missingSkills.join(', ')}`);
if (result.bannedFound.length) problems.push(`placeholder text still present: ${result.bannedFound.join(', ')}`);
if (result.missingHrefs.length) problems.push(`missing CV links: ${result.missingHrefs.join(', ')}`);
if (result.counts.timeline !== 6) problems.push(`timeline entries: expected 6, got ${result.counts.timeline}`);
if (result.counts.projects !== 3) problems.push(`projects: expected 3, got ${result.counts.projects}`);
if (result.counts.heroSocials !== 4) problems.push(`hero socials: expected 4, got ${result.counts.heroSocials}`);
if (result.counts.contactLinks !== 4) problems.push(`contact links: expected 4, got ${result.counts.contactLinks}`);
if (result.counts.smallStripHidden) problems.push('live builds strip should be visible');
if (result.counts.miniCards !== 3) problems.push(`live build cards: expected 3, got ${result.counts.miniCards}`);
const missingLive = liveLinks.filter((h) => !result.counts.miniLinks.includes(h));
if (missingLive.length) problems.push(`missing live subdomain links: ${missingLive.join(', ')}`);
if (result.counts.skills < 25) problems.push(`skill chips: expected >=25, got ${result.counts.skills}`);
const expectedStats = ['17', '3', '2', '2'];
if (JSON.stringify(result.counts.statsCounted) !== JSON.stringify(expectedStats)) {
  problems.push(`counters: expected ${expectedStats.join('/')}, got ${result.counts.statsCounted.join('/')}`);
}

console.log(JSON.stringify(result, null, 2));
console.log('\n================ CONTENT MATCH ================');
if (problems.length) {
  problems.forEach((p) => console.log(' ✗', p));
  await browser.close();
  process.exit(1);
}
console.log(' ✓ All CV facts render; no placeholder identity remains.');
await browser.close();
