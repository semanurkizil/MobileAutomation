import BasePage from '../BasePage.js';
import { id } from '../../utils/selectors.js';

class ReviewOrderPage extends BasePage {
    get header() { return id('enterShippingAddressTV'); }
    get itemTitle() { return id('titleTV'); }
    get fullName() { return id('fullNameTV'); }
    get address() { return id('addressTV'); }
    get cardNumber() { return id('cardNumberTV'); }
    get itemCount() { return id('itemNumberTV'); }
    get totalAmount() { return id('totalAmountTV'); }
    get placeOrderButton() { return id('paymentBtn'); }

    async placeOrder() {
        await this.placeOrderButton.click();
    }
}

export default new ReviewOrderPage();
