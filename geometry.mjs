/* Responsive geometry audit — verifies the layout at 5 viewports using
 * computed layout, not screenshots. Run: node geometry.mjs */
import puppeteer from 'puppeteer-core';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.env.QA_URL ?? 'http://localhost:4173/';

const VIEWPORTS = [
  { name: 'desktop-xl', width: 1680, height: 950 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'tablet', width: 820, height: 1100 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'mobile-sm', width: 360, height: 740 },
];

const problems = [];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new' });

for (const vp of VIEWPORTS) {
  const page = await browser.newPage();
  await page.setViewport({ width: vp.width, height: vp.height, isMobile: vp.width < 760, hasTouch: vp.width < 760 });
  await page.goto(URL, { waitUntil: 'networkidle2' });
  await page.evaluate(
    () => new Promise((r) => setTimeout(r, 1400)),
  );
  // Scroll everything into view to settle reveals.
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, 0);
  });
  await page.evaluate(() => new Promise((r) => setTimeout(r, 500)));

  const r = await page.evaluate(() => {
    const W = window.innerWidth;
    const overflowing = [];
    const sel = [
      '.hero__inner', '.hero__title', '.about__body', '.about__stats', '.projects__list',
      '.project__visual', '.project__text', '.timeline', '.approach__list', '.skills__layout',
      '.skills__detail', '.showcase__layout', '.terminal', '.contact__form', '.contact__links',
      '.footer__grid', '.footer__bottom', '.projects__more',
    ];
    for (const s of sel) {
      document.querySelectorAll(s).forEach((el) => {
        const b = el.getBoundingClientRect();
        if (b.width > 0 && (b.right > W + 2 || b.left < -2)) overflowing.push(`${s} right=${Math.round(b.right)}`);
      });
    }
    const cs = (s, p) => {
      const el = document.querySelector(s);
      return el ? getComputedStyle(el)[p] : null;
    };
    return {
      hOverflow: document.documentElement.scrollWidth - W,
      overflowing,
      burger: getComputedStyle(document.querySelector('.nav__burger')).display,
      links: getComputedStyle(document.querySelector('.nav__links')).display,
      statCols: cs('.about__stats', 'gridTemplateColumns').split(' ').length,
      projectCols: cs('.project', 'gridTemplateColumns').split(' ').length,
      skillsCols: cs('.skills__grid', 'gridTemplateColumns').split(' ').length,
      contactCols: cs('.contact__layout', 'gridTemplateColumns').split(' ').length,
      miniCols: cs('.projects__more', 'gridTemplateColumns').split(' ').length,
      heroFont: cs('.hero__title', 'fontSize'),
      heroTitleLines: document.querySelectorAll('.hero__line').length,
      footerStatus: !!document.querySelector('.footer__status'),
      canvasRunning: document.getElementById('hero-canvas')?.dataset.running,
      docHeight: document.body.scrollHeight,
    };
  });

  console.log(`\n── ${vp.name} (${vp.width}×${vp.height}) ──`);
  console.log(JSON.stringify(r, null, 1).replace(/\n\s+/g, '\n'));

  if (r.hOverflow > 1) problems.push(`${vp.name}: horizontal overflow ${r.hOverflow}px`);
  if (r.overflowing.length) problems.push(`${vp.name}: elements overflow viewport: ${r.overflowing.join('; ')}`);
  if (vp.width < 880 && r.burger !== 'block') problems.push(`${vp.name}: burger not shown`);
  if (vp.width < 880 && r.links !== 'none') problems.push(`${vp.name}: desktop links visible`);
  if (vp.width >= 881 && r.links === 'none') problems.push(`${vp.name}: links hidden at wide viewport`);
  if (vp.width >= 1060 && r.projectCols < 2) problems.push(`${vp.name}: projects should be 2-col`);
  if (vp.width < 760 && r.heroFont && parseFloat(r.heroFont) < 34) problems.push(`${vp.name}: hero title too small (${r.heroFont})`);

  // Canvas must idle when hero is off-screen.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.evaluate(() => new Promise((r) => setTimeout(r, 700)));
  const idle = await page.evaluate(() => document.getElementById('hero-canvas')?.dataset.running);
  if (idle !== '0') problems.push(`${vp.name}: canvas rAF loop still running off-screen`);

  await page.close();
}

await browser.close();
console.log('\n================ GEOMETRY RESULT ================');
if (problems.length) {
  problems.forEach((p) => console.log(' -', p));
  process.exit(1);
}
console.log('All viewports pass: no overflow, correct responsive grids, canvas idles off-screen.');
