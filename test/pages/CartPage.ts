import BasePage from './BasePage.js';
import { id } from '../utils/selectors.js';

class CartPage extends BasePage {
    get itemTitle() { return id('titleTV'); }
    get itemQuantity() { return id('noTV'); }
    get itemCount() { return id('itemsTV'); }
    get totalPrice() { return id('totalPriceTV'); }
    get plusButton() { return id('plusIV'); }
    get removeButton() { return id('removeBt'); }
    get checkoutButton() { return id('cartBt'); }

    async open() {
        await this.openCart();
    }

    async increaseQuantity() {
        await this.plusButton.click();
    }

    async removeItem() {
        await this.removeButton.click();
    }

    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
}

export default new CartPage();
