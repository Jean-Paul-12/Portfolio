/**
 * capture-projects.js  —  script de un solo uso (NO se publica).
 * Uso: node scripts/capture-projects.js
 * Requiere: npx playwright install chromium  (si no está instalado)
 */
const { chromium } = require('playwright');
const path = require('path');
const fs   = require('fs');

const PROJECTS = [
    {
        url:  'https://bia-agent-platform-web.vercel.app/',
        file: 'bia-agent-platform.webp',
    },
    {
        url:  'https://fleet-connection-advisor-view.vercel.app/',
        file: 'fleet-advisor.webp',
    },
];

const OUT_DIR = path.join(__dirname, '..', 'components', 'img', 'projects');

(async () => {
    if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
    });

    for (const { url, file } of PROJECTS) {
        console.log('Capturando:', url);
        const page = await context.newPage();
        try {
            await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
            await page.waitForTimeout(1500);
            const outPath = path.join(OUT_DIR, file);
            await page.screenshot({ path: outPath, type: 'webp', quality: 85, fullPage: false });
            console.log('  Guardado en:', outPath);
        } catch (err) {
            console.error('  Error en', url, ':', err.message);
        } finally {
            await page.close();
        }
    }

    await browser.close();
    console.log('\nCapturas listas en', OUT_DIR);
})();
