import { driver } from '@wdio/globals';
import { APP_ID } from './selectors.js';
import CatalogPage from '../pages/CatalogPage.js';

/** Uygulama verisini silip baştan açar: sepet boşalır, oturum kapanır. */
export async function resetApp() {
    await driver.execute('mobile: clearApp', { appId: APP_ID });
    await driver.activateApp(APP_ID);
    await CatalogPage.waitForLoaded();
}
