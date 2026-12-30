import { Builder, By, until } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

const APP_URL = process.env.APP_URL || 'http://localhost:5173';
const TIMEOUT_MS = 10000;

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

    console.log(`OK - Smoke test exitoso en ${APP_URL} | Titulo: "${title}"`);
  } finally {
    await driver.quit();
  }
}

runSmokeTest().catch((err) => {
  console.error('FALLO en prueba Selenium:', err);
  process.exitCode = 1;
});