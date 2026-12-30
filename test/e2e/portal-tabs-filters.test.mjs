import fs from 'node:fs/promises';
import path from 'node:path';
import { Builder, By, Key, until, logging } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

const APP_URL = process.env.APP_URL || 'http://localhost:5173';
const TIMEOUT_MS = Number(process.env.E2E_TIMEOUT_MS || 12000);
const ARTIFACTS_DIR = process.env.E2E_ARTIFACTS_DIR || 'test-results/e2e-artifacts';
const CAPTURE_PASS_ARTIFACTS = process.env.E2E_CAPTURE_PASS !== 'false';

function createChromeOptions() {
  const options = new chrome.Options();
  options.addArguments(
    '--headless=new',
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--disable-gpu',
    '--disable-features=VizDisplayCompositor',
    '--window-size=1280,800'
  );
  return options;
}

async function captureEvidence(driver, stepName, { includeHtml = false } = {}) {
  if (!driver) return;

  try {
    await fs.mkdir(ARTIFACTS_DIR, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const safeStep = String(stepName || 'failure')
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-');
    const baseName = `${stamp}-${safeStep}`;

    const pngBase64 = await driver.takeScreenshot();
    const screenshotPath = path.join(ARTIFACTS_DIR, `${baseName}.png`);
    await fs.writeFile(screenshotPath, Buffer.from(pngBase64, 'base64'));

    if (includeHtml) {
      const html = await driver.getPageSource();
      const htmlPath = path.join(ARTIFACTS_DIR, `${baseName}.html`);
      await fs.writeFile(htmlPath, html, 'utf8');
      console.error(`Evidencia guardada en: ${screenshotPath} y ${htmlPath}`);
    } else {
      console.log(`Evidencia guardada en: ${screenshotPath}`);
    }
  } catch (artifactErr) {
    console.error('No se pudo guardar evidencia:', artifactErr);
  }
}

async function attachConsoleCollectors(driver, state) {
  const browserErrors = [];
  const consoleErrors = [];

  return {
    async assertClean(stepName) {
      state.currentStep = stepName;
      try {
        const entries = await driver.manage().logs().get(logging.Type.BROWSER);
        for (const entry of entries) {
          const levelName = entry.level?.name || '';
          const msg = entry.message || '';
          if (levelName === 'SEVERE') {
            if (/direct_composition_support|VideoProcessorGetOutputExtension/i.test(msg)) {
              continue;
            }
            if (/\/favicon\.ico.*404/i.test(msg)) {
              continue;
            }
            consoleErrors.push(msg);
          }
        }
      } catch {
        // Algunos drivers o configuraciones headless no exponen el endpoint de logs del navegador
      }

      if (browserErrors.length > 0 || consoleErrors.length > 0) {
        throw new Error(
          `Errores detectados en "${stepName}": ` +
            `exceptions=${JSON.stringify(browserErrors)} | ` +
            `console.error=${JSON.stringify(consoleErrors)}`
        );
      }
    },
  };
}

async function waitForPortalReady(driver) {
  const root = await driver.wait(until.elementLocated(By.css('#root')), TIMEOUT_MS);
  await driver.wait(until.elementIsVisible(root), TIMEOUT_MS);
  await driver.wait(async () => {
    const text = await driver.findElement(By.css('body')).getText();
    return text.includes('Portal de Ocupación y Capacidad');
  }, TIMEOUT_MS);
}

async function clickTabByLabel(driver, label, expectedHeading = '') {
  const tab = await driver.wait(
    until.elementLocated(
      By.xpath(
        `//nav//button[contains(normalize-space(.), "${label}")]`
      )
    ),
    TIMEOUT_MS
  );
  await driver.wait(until.elementIsVisible(tab), TIMEOUT_MS);
  await tab.click();

  await driver.wait(async () => {
    const className = (await tab.getAttribute('class')) || '';
    const hasActiveBorder =
      className.includes('border-[#C8102E]') && className.includes('text-[#C8102E]');

    if (!hasActiveBorder) {
      return false;
    }

    if (!expectedHeading) {
      return true;
    }

    const mainText = await driver.findElement(By.css('main')).getText();
    return mainText.includes(expectedHeading);
  }, TIMEOUT_MS);
}

async function selectNonDefaultOption(driver, selectElement) {
  const options = await selectElement.findElements(By.css('option'));
  for (const opt of options) {
    const value = (await opt.getAttribute('value')) || '';
    const text = (await opt.getText()).trim();
    if (value && !/^all$|^todos/i.test(value) && !/^todos/i.test(text)) {
      await driver.executeScript(
        `arguments[0].value = arguments[1];
         arguments[0].dispatchEvent(new Event('change', { bubbles: true }));`,
        selectElement,
        value
      );
      return text;
    }
  }
  return null;
}

async function testTabsAndFilters() {
  const state = { currentStep: 'inicializacion' };
  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(createChromeOptions())
    .build();

  try {
    const collectors = await attachConsoleCollectors(driver, state);

    state.currentStep = 'carga-inicial';
    await driver.get(APP_URL);
    await waitForPortalReady(driver);
    await collectors.assertClean('carga-inicial');

    const tabs = [
      { label: 'Recursos', heading: 'Catálogo de Recursos' },
      { label: 'Bitácora de Actividades', heading: '' },
      { label: 'Tablero y Resumen Ejecutivo', heading: '' },
    ];

    for (const { label, heading } of tabs) {
      const stepName = `pestana-${label.toLowerCase().replace(/\s+/g, '-')}`;
      state.currentStep = stepName;
      await clickTabByLabel(driver, label, heading);
      await collectors.assertClean(stepName);
      if (CAPTURE_PASS_ARTIFACTS) {
        await captureEvidence(driver, `${stepName}-pass`);
      }
    }

    state.currentStep = 'filtros-select';
    const selects = await driver.findElements(By.css('select'));
    let appliedFilters = 0;

    for (const selectEl of selects) {
      if (!(await selectEl.isDisplayed())) continue;
      const chosen = await selectNonDefaultOption(driver, selectEl);
      if (chosen) {
        appliedFilters += 1;
      }
    }

    state.currentStep = 'filtros-busqueda';
    const searchInputs = await driver.findElements(
      By.css(
        'input[type="search"], input[placeholder*="Buscar"], input[placeholder*="buscar"]'
      )
    );
    for (const inputEl of searchInputs) {
      if (await inputEl.isDisplayed()) {
        await inputEl.clear();
        await inputEl.sendKeys('Octubre', Key.ENTER);
        appliedFilters += 1;
      }
    }
    await collectors.assertClean('aplicacion-filtros');

    state.currentStep = 'limpiar-filtros';
    const clearButtons = await driver.findElements(
      By.xpath(
        '//button[contains(normalize-space(.), "Limpiar filtros") or contains(normalize-space(.), "Restablecer")]'
      )
    );
    for (const btn of clearButtons) {
      if (await btn.isDisplayed()) {
        await btn.click();
      }
    }
    await collectors.assertClean('limpieza-filtros');

    if (CAPTURE_PASS_ARTIFACTS) {
      await captureEvidence(driver, 'filtros-pass');
    }

    console.log(
      `OK - E2E pestanas y filtros en ${APP_URL} | filtros_probados=${appliedFilters}`
    );
  } catch (err) {
    await captureEvidence(driver, state.currentStep, { includeHtml: true });
    throw err;
  } finally {
    await driver.quit();
  }
}

testTabsAndFilters().catch((err) => {
  console.error('FALLO en prueba E2E de pestanas y filtros:', err);
  process.exitCode = 1;
});