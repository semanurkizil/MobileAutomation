import BasePage from './BasePage.js';
import { id } from '../utils/selectors.js';

/** Ürün detay ekranı. Ürün adı üst bardaki screenTitle'da görünür. */
class ProductPage extends BasePage {
    get price() { return id('priceTV'); }
    get quantity() { return id('noTV'); }
    get plusButton() { return id('plusIV'); }
    get minusButton() { return id('minusIV'); }
    get addToCartButton() { return id('cartBt'); }

    async waitForLoaded() {
        await this.addToCartButton.waitForDisplayed();
    }

    async increaseQuantity(times = 1) {
        for (let i = 0; i < times; i++) await this.plusButton.click();
    }

    async decreaseQuantity(times = 1) {
        for (let i = 0; i < times; i++) await this.minusButton.click();
    }

    /** Adedi ayarlayıp sepete ekler (adet 1'den başlar) */
    async addToCart(quantity = 1) {
        await this.increaseQuantity(quantity - 1);
        await this.addToCartButton.click();
    }
}

export default new ProductPage();
