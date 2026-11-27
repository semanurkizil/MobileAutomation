import BasePage from './BasePage.js';
import ProductPage from './ProductPage.js';
import { id, ids } from '../utils/selectors.js';
import { parsePrice } from '../utils/format.js';

const SORT_OPTIONS = {
    priceAsc: 'priceAscCL',
    priceDesc: 'priceDesCL',
    nameDesc: 'nameDesCL',
} as const;

export type SortOption = keyof typeof SORT_OPTIONS;

class CatalogPage extends BasePage {
    get productList() { return id('productRV'); }
    get productImages() { return ids('productIV'); }
    get sortButton() { return id('sortIV'); }

    async waitForLoaded() {
        await this.productList.waitForDisplayed();
    }

    async sortBy(option: SortOption) {
        await this.sortButton.click();
        await id(SORT_OPTIONS[option]).click();
    }

    async openProduct(index = 0) {
        const products = await this.productImages;
        await products[index].click();
        await ProductPage.waitForLoaded();
    }

    /** Ekranda görünen ürün adları (yukarıdan aşağı) */
    async getVisibleTitles() {
        return this.textsOf('titleTV');
    }

    /** Ekranda görünen ürün fiyatları, sayı olarak */
    async getVisiblePrices() {
        return (await this.textsOf('priceTV')).map(parsePrice);
    }

    private async textsOf(name: string) {
        const texts: string[] = [];
        for (const el of await ids(name)) texts.push(await el.getText());
        return texts;
    }
}

export default new CatalogPage();
