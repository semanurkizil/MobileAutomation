import BasePage from '../BasePage.js';
import { id } from '../../utils/selectors.js';

class CheckoutCompletePage extends BasePage {
    get header() { return id('completeTV'); }
    get thankYouMessage() { return id('thankYouTV'); }
    get continueShoppingButton() { return id('shoopingBt'); }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

export default new CheckoutCompletePage();
