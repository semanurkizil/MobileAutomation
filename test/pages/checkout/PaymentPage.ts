import BasePage from '../BasePage.js';
import { id } from '../../utils/selectors.js';
import { testCard, type Card } from '../../data/testData.js';

class PaymentPage extends BasePage {
    get header() { return id('enterPaymentMethodTV'); }
    get nameInput() { return id('nameET'); }
    get cardNumberInput() { return id('cardNumberET'); }
    get expirationDateInput() { return id('expirationDateET'); }
    get securityCodeInput() { return id('securityCodeET'); }
    get reviewOrderButton() { return id('paymentBtn'); }

    async fillPayment(card: Card = testCard) {
        await this.nameInput.setValue(card.name);
        await this.cardNumberInput.setValue(card.number);
        await this.expirationDateInput.setValue(card.expiration);
        await this.securityCodeInput.setValue(card.securityCode);
    }

    async reviewOrder() {
        await this.reviewOrderButton.click();
    }
}

export default new PaymentPage();
