import fs from 'node:fs/promises';
import path from 'node:path';
import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

const APP_URL = process.env.APP_URL || 'http://localhost:5173';
const TIMEOUT_MS = Number(process.env.E2E_TIMEOUT_MS || 10000);
const ARTIFACTS_DIR = process.env.E2E_ARTIFACTS_DIR || 'test-results/e2e-artifacts';
const CAPTURE_PASS_ARTIFACTS = process.env.E2E_CAPTURE_PASS !== 'false';

async function captureEvidence(driver, label, { includeHtml = false } = {}) {
  if (!driver) return;

  try {
    await fs.mkdir(ARTIFACTS_DIR, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const safeLabel = String(label || 'evidence')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-');
    const baseName = `${stamp}-${safeLabel}`;

    const pngBase64 = await driver.takeScreenshot();
    const screenshotPath = path.join(ARTIFACTS_DIR, `${baseName}.png`);
    await fs.writeFile(screenshotPath, Buffer.from(pngBase64, 'base64'));

    if (includeHtml) {
      const html = await driver.getPageSource();
      const htmlPath = path.join(ARTIFACTS_DIR, `${baseName}.html`);
      await fs.writeFile(htmlPath, html, 'utf8');
      console.log(`Evidencia guardada en: ${screenshotPath} y ${htmlPath}`);
    } else {
      console.log(`Evidencia guardada en: ${screenshotPath}`);
    }
  } catch (artifactErr) {
    console.error('No se pudo guardar evidencia:', artifactErr);
  }
}

async function runSmokeTest() {
  const options = new chrome.Options();
  options.addArguments(
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--window-size=1280,800'
  );

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  try {
    await driver.get(APP_URL);

    const root = await driver.wait(
      until.elementLocated(By.css('#root')),
      TIMEOUT_MS
    );
    await driver.wait(until.elementIsVisible(root), TIMEOUT_MS);

    const title = await driver.getTitle();
    if (!title || title.trim().length === 0) {
      throw new Error('La pagina cargo sin titulo (<title> vacio).');
    }

    const bodyText = await driver.findElement(By.css('body')).getText();
    if (!bodyText || bodyText.trim().length === 0) {
      throw new Error('El cuerpo de la pagina no renderizo texto visible.');
    }

    if (CAPTURE_PASS_ARTIFACTS) {
      await captureEvidence(driver, 'smoke-pass');
    }

    console.log(`OK - Smoke test exitoso en ${APP_URL} | Titulo: "${title}"`);
  } catch (err) {
    await captureEvidence(driver, 'smoke-fail', { includeHtml: true });
    throw err;
  } finally {
    await driver.quit();
  }
}

runSmokeTest().catch((err) => {
  console.error('FALLO en prueba Selenium:', err);
  process.exitCode = 1;
});