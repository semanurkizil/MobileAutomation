import BasePage from '../BasePage.js';
import { id } from '../../utils/selectors.js';
import { testAddress, type Address } from '../../data/testData.js';

class ShippingAddressPage extends BasePage {
    get fullNameInput() { return id('fullNameET'); }
    get address1Input() { return id('address1ET'); }
    get cityInput() { return id('cityET'); }
    get zipInput() { return id('zipET'); }
    get countryInput() { return id('countryET'); }

    get fullNameError() { return id('fullNameErrorTV'); }
    get address1Error() { return id('address1ErrorTV'); }
    get cityError() { return id('cityErrorTV'); }
    get zipError() { return id('zipErrorTV'); }
    get countryError() { return id('countryErrorTV'); }

    get toPaymentButton() { return id('paymentBtn'); }

    async fillAddress(address: Address = testAddress) {
        await this.fullNameInput.setValue(address.fullName);
        await this.address1Input.setValue(address.address1);
        await this.cityInput.setValue(address.city);
        await this.zipInput.setValue(address.zip);
        await this.countryInput.setValue(address.country);
    }

    async goToPayment() {
        await this.toPaymentButton.click();
    }
}

export default new ShippingAddressPage();
